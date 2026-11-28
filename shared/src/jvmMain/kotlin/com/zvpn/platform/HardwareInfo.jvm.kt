package com.zvpn.platform

actual fun getDeviceHardwareId(): String {
    val raw = runCatching {
        val board = System.getProperty("os.name") ?: ""
        val version = System.getProperty("os.version") ?: ""
        val arch = System.getProperty("os.arch") ?: ""
        val user = System.getProperty("user.name") ?: ""
        val home = System.getProperty("user.home") ?: ""
        val androidBuild = runCatching {
            val buildClass = Class.forName("android.os.Build")
            val fingerprint = buildClass.getField("FINGERPRINT").get(null)?.toString() ?: ""
            val model = buildClass.getField("MODEL").get(null)?.toString() ?: ""
            "$fingerprint|$model"
        }.getOrDefault("")

        "$board|$version|$arch|$user|$home|$androidBuild"
    }.getOrDefault("zvpn_default_hw")

    val hash = raw.hashCode().toUInt().toString(16).padStart(8, '0').uppercase()
    val b1 = hash.substring(0, 2)
    val b2 = hash.substring(2, 4)
    val b3 = hash.substring(4, 6)
    val b4 = hash.substring(6, 8)
    return "02:80:$b1:$b2:$b3:$b4"
}

actual fun getDeviceNetworkId(): String {
    val raw = runCatching {
        val osName = System.getProperty("os.name") ?: "os"
        val userName = System.getProperty("user.name") ?: "user"
        "${osName}_$userName"
    }.getOrDefault("zvpn_net")

    val hash = raw.hashCode().toUInt().toString(16)
    return "net_$hash"
}
