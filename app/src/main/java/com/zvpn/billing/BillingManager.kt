package com.zvpn.billing

import android.app.Activity
import android.content.Context
import android.util.Log
import com.android.billingclient.api.*
import com.zvpn.domain.billing.BillingConfig
import com.zvpn.domain.billing.UserTier
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class BillingManager(private val context: Context) : PurchasesUpdatedListener {

    private val TAG = "BillingManager"
    private val scope = CoroutineScope(Dispatchers.IO + SupervisorJob())

    private val _userTier = MutableStateFlow(UserTier.Free)
    val userTier: StateFlow<UserTier> = _userTier.asStateFlow()

    private val _products = MutableStateFlow<List<ProductDetails>>(emptyList())
    val products: StateFlow<List<ProductDetails>> = _products.asStateFlow()

    private val _isPurchasing = MutableStateFlow(false)
    val isPurchasing: StateFlow<Boolean> = _isPurchasing.asStateFlow()

    // Rewarded access expiry
    private val _rewardedUntil = MutableStateFlow(0L)
    val rewardedUntil: StateFlow<Long> = _rewardedUntil.asStateFlow()

    private lateinit var billingClient: BillingClient

    fun init() {
        instance = this

        // Check active multiplatform web license first
        if (com.zvpn.domain.billing.LicenseManager.isLicenseActive()) {
            _userTier.value = com.zvpn.domain.billing.LicenseManager.activeTier.value
        }
        scope.launch {
            com.zvpn.domain.billing.LicenseManager.activeTier.collect { tier ->
                if (tier != UserTier.Free) {
                    _userTier.value = tier
                }
            }
        }
        scope.launch {
            com.zvpn.domain.auth.UserAuthManager.session.collect { session ->
                if (session.isProActive && _userTier.value == UserTier.Free) {
                    _userTier.value = UserTier.PremiumPlus
                }
            }
        }

        billingClient = BillingClient.newBuilder(context)
            .setListener(this)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .build()
        billingClient.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(result: BillingResult) {
                if (result.responseCode == BillingClient.BillingResponseCode.OK) {
                    scope.launch { queryProducts(); queryActivePurchases() }
                }
            }
            override fun onBillingServiceDisconnected() {
                Log.w(TAG, "Billing disconnected")
            }
        })
    }

    fun setCloudTier(tier: UserTier) {
        if (_userTier.value != tier) {
            _userTier.value = tier
        }
    }

    private suspend fun queryProducts() = runCatching {
        val subsProductIds = listOf(
            BillingConfig.PRODUCT_PREMIUM_WEEKLY,
            BillingConfig.PRODUCT_PREMIUM_MONTHLY,
            BillingConfig.PRODUCT_PREMIUM_YEARLY,
            BillingConfig.PRODUCT_PREMIUM_PLUS_YEARLY,
        ).map { QueryProductDetailsParams.Product.newBuilder().setProductId(it).setProductType(BillingClient.ProductType.SUBS).build() }

        val inAppProductIds = listOf(
            BillingConfig.PRODUCT_PACK_500_PTS,
            BillingConfig.PRODUCT_PACK_1200_PTS,
            BillingConfig.PRODUCT_PACK_3000_PTS,
        ).map { QueryProductDetailsParams.Product.newBuilder().setProductId(it).setProductType(BillingClient.ProductType.INAPP).build() }

        val fetchedProducts = mutableListOf<ProductDetails>()

        val subsParams = QueryProductDetailsParams.newBuilder().setProductList(subsProductIds).build()
        val subsResult = billingClient.queryProductDetails(subsParams)
        if (subsResult.billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
            subsResult.productDetailsList?.let { fetchedProducts.addAll(it) }
        }

        val inAppParams = QueryProductDetailsParams.newBuilder().setProductList(inAppProductIds).build()
        val inAppResult = billingClient.queryProductDetails(inAppParams)
        if (inAppResult.billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
            inAppResult.productDetailsList?.let { fetchedProducts.addAll(it) }
        }

        _products.value = fetchedProducts
    }.onFailure {
        Log.w(TAG, "queryProducts failed gracefully: ${it.message}")
    }

    private suspend fun queryActivePurchases() = runCatching {
        val result = billingClient.queryPurchasesAsync(
            QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.SUBS).build()
        )
        val activePurchase = result.purchasesList.firstOrNull { it.purchaseState == Purchase.PurchaseState.PURCHASED }
        if (activePurchase != null) {
            val productId = activePurchase.products.firstOrNull() ?: ""
            _userTier.value = when {
                productId == BillingConfig.PRODUCT_PREMIUM_PLUS_YEARLY || productId.contains("plus") -> UserTier.PremiumPlus
                else -> UserTier.Premium
            }
            // Acknowledge if not already
            if (!activePurchase.isAcknowledged) {
                billingClient.acknowledgePurchase(
                    AcknowledgePurchaseParams.newBuilder().setPurchaseToken(activePurchase.purchaseToken).build()
                ) {}
            }
        } else if (com.zvpn.domain.billing.LicenseManager.isLicenseActive()) {
            _userTier.value = com.zvpn.domain.billing.LicenseManager.activeTier.value
        }

        // Reconcile pending unconsumed point packs so purchases are never lost or stuck
        val inAppResult = billingClient.queryPurchasesAsync(
            QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build()
        )
        inAppResult.purchasesList.filter { it.purchaseState == Purchase.PurchaseState.PURCHASED }.forEach { purchase ->
            val productId = purchase.products.firstOrNull() ?: ""
            val pointsToCredit = when (productId) {
                BillingConfig.PRODUCT_PACK_500_PTS -> 500
                BillingConfig.PRODUCT_PACK_1200_PTS -> 1200
                BillingConfig.PRODUCT_PACK_3000_PTS -> 3000
                else -> 0
            }
            if (pointsToCredit > 0) {
                val consumeParams = ConsumeParams.newBuilder().setPurchaseToken(purchase.purchaseToken).build()
                billingClient.consumeAsync(consumeParams) { consumeResult, _ ->
                    if (consumeResult.responseCode == BillingClient.BillingResponseCode.OK) {
                        com.zvpn.domain.ads.PointsManager.addPointsDirect(pointsToCredit)
                        Log.i(TAG, "Reconciled pending point pack: +$pointsToCredit pts")
                    }
                }
            }
        }
    }.onFailure {
        Log.w(TAG, "queryActivePurchases failed gracefully: ${it.message}")
    }

    fun launchBilling(activity: Activity, productDetails: ProductDetails) {
        val builder = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(productDetails)
        val offerToken = productDetails.subscriptionOfferDetails?.firstOrNull()?.offerToken
        if (offerToken != null) {
            builder.setOfferToken(offerToken)
        }
        val flowParams = BillingFlowParams.newBuilder()
            .setProductDetailsParamsList(listOf(builder.build()))
            .build()
        _isPurchasing.value = true
        billingClient.launchBillingFlow(activity, flowParams)
    }

    override fun onPurchasesUpdated(result: BillingResult, purchases: List<Purchase>?) {
        _isPurchasing.value = false
        if (result.responseCode == BillingClient.BillingResponseCode.OK && purchases != null) {
            scope.launch {
                purchases.forEach { purchase ->
                    if (purchase.purchaseState == Purchase.PurchaseState.PURCHASED) {
                        val productId = purchase.products.firstOrNull() ?: ""
                        verifyPurchaseServerSide(purchase)

                        // Check if consumable Point Pack purchase
                        val pointsToCredit = when (productId) {
                            BillingConfig.PRODUCT_PACK_500_PTS -> 500
                            BillingConfig.PRODUCT_PACK_1200_PTS -> 1200
                            BillingConfig.PRODUCT_PACK_3000_PTS -> 3000
                            else -> 0
                        }

                        if (pointsToCredit > 0) {
                            val consumeParams = ConsumeParams.newBuilder().setPurchaseToken(purchase.purchaseToken).build()
                            billingClient.consumeAsync(consumeParams) { consumeResult, _ ->
                                if (consumeResult.responseCode == BillingClient.BillingResponseCode.OK) {
                                    com.zvpn.domain.ads.PointsManager.addPointsDirect(pointsToCredit)
                                    Log.i(TAG, "Point pack credited: +$pointsToCredit pts")
                                }
                            }
                        } else {
                            _userTier.value = if (productId == BillingConfig.PRODUCT_PREMIUM_PLUS_YEARLY || productId.contains("plus")) UserTier.PremiumPlus else UserTier.Premium
                            if (!purchase.isAcknowledged) {
                                billingClient.acknowledgePurchase(
                                    AcknowledgePurchaseParams.newBuilder().setPurchaseToken(purchase.purchaseToken).build()
                                ) {}
                            }
                        }
                    }
                }
            }
        }
    }

    private fun verifyPurchaseServerSide(purchase: Purchase) {
        scope.launch(Dispatchers.IO) {
            runCatching {
                val token = purchase.purchaseToken
                val productId = purchase.products.firstOrNull() ?: ""
                val packageName = context.packageName
                val url = java.net.URL("https://z-vpn.site/api/v1/license/activate")
                val conn = url.openConnection() as java.net.HttpURLConnection
                conn.requestMethod = "POST"
                conn.setRequestProperty("Content-Type", "application/json")
                conn.connectTimeout = 8000
                conn.readTimeout = 8000
                conn.doOutput = true
                val payload = """{"purchase_token":"$token","product_id":"$productId","package_name":"$packageName"}"""
                conn.outputStream.use { it.write(payload.toByteArray(Charsets.UTF_8)) }
                val code = conn.responseCode
                Log.i(TAG, "Server-side purchase verification for $productId code: $code")
                conn.disconnect()
            }.onFailure {
                Log.w(TAG, "Server-side purchase verification error: ${it.message}")
            }
        }
    }

    /** Grant rewarded access for N minutes after verified ad view */
    fun grantAdReward(minutes: Int = BillingConfig.AD_REWARD_MINUTES) {
        _rewardedUntil.value = System.currentTimeMillis() + minutes * 60_000L
        if (_userTier.value == UserTier.Free) {
            _userTier.value = UserTier.AdRewarded
        }
        // Also persist in PointsManager so it survives app restart
        runCatching { com.zvpn.domain.ads.PointsManager.grantAdReward(minutes) }
    }

    /** Called every minute to check if rewarded access expired */
    fun checkRewardExpiry() {
        if (_userTier.value == UserTier.AdRewarded && System.currentTimeMillis() > _rewardedUntil.value) {
            _userTier.value = UserTier.Free
        }
    }

    fun destroy() {
        scope.cancel()
        if (::billingClient.isInitialized && billingClient.isReady) billingClient.endConnection()
        if (instance === this) instance = null
    }

    companion object {
        @Volatile
        var instance: BillingManager? = null
            private set

        val currentTier: UserTier
            get() = instance?.userTier?.value ?: UserTier.Free
    }
}
