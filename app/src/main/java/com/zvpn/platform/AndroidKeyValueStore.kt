package com.zvpn.platform

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import com.zvpn.core.AppLog as Log
import com.zvpn.platform.KeyValueStore
import java.io.File
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.spec.GCMParameterSpec

class AndroidKeyValueStore(context: Context, prefsName: String) : KeyValueStore {
    private val app = context.applicationContext
    private val prefs = app.getSharedPreferences(prefsName, Context.MODE_PRIVATE)
    private val dir = File(app.filesDir, "kv/$prefsName")

    override fun getString(key: String): String? {
        val raw = fileOf(key).takeIf { it.isFile }?.let { file ->
            runCatching { file.readText() }
                .onFailure { Log.w(TAG, "could not read $key from its file", it) }
                .getOrNull()
        } ?: prefs.getString(key, null)
        return decryptValueIfNeeded(key, raw)
    }

    override fun putString(key: String, value: String?) {
        if (value == null) {
            remove(key)
            return
        }
        val safeValue = encryptValueIfNeeded(key, value)
        if (safeValue.length > LARGE) {
            if (writeFile(key, safeValue)) {
                if (prefs.contains(key)) prefs.edit().remove(key).apply()
                return
            }
        }
        fileOf(key).takeIf { it.exists() }?.delete()
        prefs.edit().putString(key, safeValue).apply()
    }

    override fun getInt(key: String, default: Int): Int = prefs.getInt(key, default)
    override fun putInt(key: String, value: Int) { prefs.edit().putInt(key, value).apply() }
    override fun getBoolean(key: String, default: Boolean): Boolean = prefs.getBoolean(key, default)
    override fun putBoolean(key: String, value: Boolean) { prefs.edit().putBoolean(key, value).apply() }

    override fun remove(key: String) {
        fileOf(key).takeIf { it.exists() }?.delete()
        prefs.edit().remove(key).apply()
    }

    private fun isSensitiveKey(key: String): Boolean {
        val k = key.lowercase()
        return k.contains("account") || k.contains("token") || k.contains("sub") ||
               k.contains("secret") || k.contains("license") || k.contains("password") || k.contains("key")
    }

    private fun encryptValueIfNeeded(key: String, value: String): String {
        if (!isSensitiveKey(key)) return value
        return runCatching {
            val keyStore = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
            val alias = "zvpn_kv_master_key"
            if (!keyStore.containsAlias(alias)) {
                val keyGenerator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
                val spec = KeyGenParameterSpec.Builder(
                    alias,
                    KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
                )
                    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                    .setKeySize(256)
                    .build()
                keyGenerator.init(spec)
                keyGenerator.generateKey()
            }
            val secretKey = (keyStore.getEntry(alias, null) as KeyStore.SecretKeyEntry).secretKey
            val cipher = Cipher.getInstance("AES/GCM/NoPadding")
            cipher.init(Cipher.ENCRYPT_MODE, secretKey)
            val iv = cipher.iv
            val encryptedBytes = cipher.doFinal(value.toByteArray(Charsets.UTF_8))
            val combined = ByteArray(iv.size + encryptedBytes.size)
            System.arraycopy(iv, 0, combined, 0, iv.size)
            System.arraycopy(encryptedBytes, 0, combined, iv.size, encryptedBytes.size)
            "enc:" + Base64.encodeToString(combined, Base64.NO_WRAP)
        }.getOrElse {
            Log.w(TAG, "Encryption failed for $key", it)
            value
        }
    }

    private fun decryptValueIfNeeded(key: String, rawValue: String?): String? {
        if (rawValue == null || !rawValue.startsWith("enc:")) return rawValue
        return runCatching {
            val keyStore = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
            val alias = "zvpn_kv_master_key"
            val secretKey = (keyStore.getEntry(alias, null) as? KeyStore.SecretKeyEntry)?.secretKey ?: return rawValue
            val combined = Base64.decode(rawValue.removePrefix("enc:"), Base64.NO_WRAP)
            if (combined.size <= 12) return rawValue
            val iv = ByteArray(12)
            val ciphertext = ByteArray(combined.size - 12)
            System.arraycopy(combined, 0, iv, 0, 12)
            System.arraycopy(combined, 12, ciphertext, 0, ciphertext.size)
            val cipher = Cipher.getInstance("AES/GCM/NoPadding")
            val spec = GCMParameterSpec(128, iv)
            cipher.init(Cipher.DECRYPT_MODE, secretKey, spec)
            String(cipher.doFinal(ciphertext), Charsets.UTF_8)
        }.getOrElse {
            Log.w(TAG, "Decryption failed for $key", it)
            rawValue
        }
    }

    private fun writeFile(key: String, value: String): Boolean = runCatching {
        if (!dir.isDirectory) dir.mkdirs()
        val target = fileOf(key)
        val tmp = File(dir, "${target.name}.tmp")
        tmp.writeText(value)
        if (!tmp.renameTo(target)) {
            target.delete()
            if (!tmp.renameTo(target)) {
                tmp.delete()
                return@runCatching false
            }
        }
        true
    }.getOrElse {
        Log.w(TAG, "could not write $key to a file", it)
        false
    }

    private fun fileOf(key: String) = File(dir, key.replace(Regex("[^A-Za-z0-9._-]"), "_") + ".val")

    private companion object {
        const val TAG = "AndroidKeyValueStore"

        const val LARGE = 16 * 1024
    }
}
