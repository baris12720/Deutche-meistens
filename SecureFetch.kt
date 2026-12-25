package org.wsb.mescidtv

import android.content.Context
import android.webkit.WebResourceResponse
import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import java.net.URL
import java.security.KeyStore
import java.security.cert.CertificateFactory
import javax.net.ssl.HttpsURLConnection
import javax.net.ssl.SSLContext
import javax.net.ssl.TrustManagerFactory

/**
 * Old Fire TV sticks (Fire OS 5 = Android 5.1) do not know newer root certificates (for example Let's Encrypt),
 * so the HTTPS requests of the web page to the prayer-time servers would fail there.
 * For such devices the app makes those few requests itself, using its own up-to-date list of trusted roots
 * (res/raw/ca_roots.pem) in addition to the ones the device already has.
 */
object SecureFetch {
    private val HOSTS = setOf(
        "namazvakti.mtopal.dev",
        "api.aladhan.com",
        "fonts.googleapis.com",
        "fonts.gstatic.com"
    )
    private const val MAX_BYTES = 3_000_000

    @Volatile
    private var cachedContext: SSLContext? = null

    fun handles(host: String?): Boolean = host != null && HOSTS.contains(host)

    private fun sslContext(context: Context): SSLContext {
        val cached = cachedContext
        if (cached != null) return cached
        return synchronized(this) {
            val again = cachedContext
            if (again != null) {
                again
            } else {
                val built = buildContext(context)
                cachedContext = built
                built
            }
        }
    }

    private fun buildContext(context: Context): SSLContext {
        val store = KeyStore.getInstance(KeyStore.getDefaultType())
        store.load(null, null)
        try {
            val system = KeyStore.getInstance("AndroidCAStore")
            system.load(null, null)
            val aliases = system.aliases()
            while (aliases.hasMoreElements()) {
                val alias = aliases.nextElement()
                val cert = system.getCertificate(alias)
                if (cert != null) {
                    store.setCertificateEntry("system_" + alias, cert)
                }
            }
        } catch (_: Exception) {
            // the bundled roots below are enough on their own
        }
        val certFactory = CertificateFactory.getInstance("X.509")
        val text = context.resources.openRawResource(R.raw.ca_roots).bufferedReader().use { it.readText() }
        val end = "-----END CERTIFICATE-----"
        var index = 0
        for (part in text.split(end)) {
            if (!part.contains("-----BEGIN CERTIFICATE-----")) continue
            try {
                val pem = (part + end).trim()
                val cert = certFactory.generateCertificate(ByteArrayInputStream(pem.toByteArray(Charsets.US_ASCII)))
                store.setCertificateEntry("app_" + index, cert)
                index++
            } catch (_: Exception) {
                // skip an entry this Android version cannot read
            }
        }
        val factory = TrustManagerFactory.getInstance(TrustManagerFactory.getDefaultAlgorithm())
        factory.init(store)
        val ssl = SSLContext.getInstance("TLS")
        ssl.init(null, factory.trustManagers, null)
        return ssl
    }

    /** Returns the server answer, or null so that the WebView can try on its own. */
    fun get(context: Context, url: String, requestHeaders: Map<String, String>?): WebResourceResponse? {
        return try {
            val connection = URL(url).openConnection() as HttpsURLConnection
            connection.sslSocketFactory = sslContext(context).socketFactory
            connection.connectTimeout = 10_000
            connection.readTimeout = 20_000
            connection.requestMethod = "GET"
            connection.instanceFollowRedirects = true
            if (requestHeaders != null) {
                for ((key, value) in requestHeaders) {
                    val name = key.lowercase()
                    if (name != "host" && name != "origin" && name != "referer" &&
                        name != "content-length" && name != "accept-encoding"
                    ) {
                        connection.setRequestProperty(key, value)
                    }
                }
            }
            val status = connection.responseCode
            if (status in 300..399) {
                connection.disconnect()
                return null
            }
            val stream = if (status >= 400) connection.errorStream else connection.inputStream
            val body = ByteArrayOutputStream()
            if (stream != null) {
                stream.use { input ->
                    val buffer = ByteArray(8192)
                    var total = 0
                    while (true) {
                        val read = input.read(buffer)
                        if (read < 0) break
                        total += read
                        if (total > MAX_BYTES) throw IllegalStateException("answer too large")
                        body.write(buffer, 0, read)
                    }
                }
            }
            val contentType = connection.contentType ?: "application/octet-stream"
            val mime = contentType.substringBefore(';').trim()
            val charset = Regex("charset=([\\w-]+)", RegexOption.IGNORE_CASE)
                .find(contentType)?.groupValues?.get(1)
            val headers = HashMap<String, String>()
            headers["Access-Control-Allow-Origin"] = "*"
            headers["Cache-Control"] = "no-store"
            val message = connection.responseMessage
            val reason = if (message.isNullOrBlank()) "OK" else message
            WebResourceResponse(mime, charset, status, reason, headers, ByteArrayInputStream(body.toByteArray()))
        } catch (_: Exception) {
            null
        }
    }
}
