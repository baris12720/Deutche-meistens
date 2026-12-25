package org.wsb.mescidtv

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.annotation.RequiresApi
import androidx.appcompat.app.AppCompatActivity
import androidx.webkit.WebViewAssetLoader
import java.io.File
import java.io.PrintWriter
import java.io.StringWriter

/**
 * MainActivity for WSB Hamburg Mescid TV
 * Built for 24/7 operation on Android TV and Amazon Fire TV Stick.
 * Every risky start-up step is wrapped so a problem shows a readable message instead of a silent close.
 */
class MainActivity : AppCompatActivity() {

    private lateinit var root: FrameLayout
    private lateinit var webView: WebView
    private var wakeLock: PowerManager.WakeLock? = null
    private var lastRecreateAt: Long = 0L

    // Serves the bundled web app from a secure https origin. Plain file:// URLs block the
    // ES-module script of the Vite build inside WebView (blank screen), so this is required.
    private val assetLoader: WebViewAssetLoader by lazy {
        WebViewAssetLoader.Builder()
            .setDomain("appassets.androidplatform.net")
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        root = FrameLayout(this)
        root.setBackgroundColor(Color.BLACK)
        setContentView(root)

        try {
            window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            safely { enforceKeepScreenOn() }

            webView = WebView(this)
            webView.isFocusable = true
            webView.isFocusableInTouchMode = true
            webView.keepScreenOn = true
            root.addView(
                webView,
                FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
            )
            configureWebSettings()
            safely { acquireCpuWakeLock() }
            webView.loadUrl(APP_URL)
        } catch (t: Throwable) {
            showText("Başlatma hatası", stackTraceOf(t), 120)
        }

        safely { hideSystemUI() }
        showPreviousCrashIfAny()
    }

    private inline fun safely(block: () -> Unit) {
        try {
            block()
        } catch (_: Throwable) {
            // Never let a cosmetic step stop the screen from starting
        }
    }

    private fun stackTraceOf(t: Throwable): String {
        val writer = StringWriter()
        t.printStackTrace(PrintWriter(writer))
        return writer.toString()
    }

    /** Shows a readable text page on top of everything for a while (used for errors). */
    private fun showText(title: String, text: String, seconds: Long) {
        try {
            val tv = TextView(this)
            tv.setTextColor(Color.WHITE)
            tv.textSize = 13f
            tv.setPadding(32, 32, 32, 32)
            tv.text = title + "\n\n" + text
            val sv = ScrollView(this)
            sv.setBackgroundColor(Color.BLACK)
            sv.addView(tv)
            root.addView(
                sv,
                FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
            )
            Handler(Looper.getMainLooper()).postDelayed({ root.removeView(sv) }, seconds * 1000L)
        } catch (_: Throwable) {
            // ignore
        }
    }

    /** If the app crashed last time, show the reason once (a photo of this text helps to fix it). */
    private fun showPreviousCrashIfAny() {
        try {
            val file = File(filesDir, WsbApp.CRASH_FILE)
            if (file.exists()) {
                val text = file.readText()
                file.delete()
                showText("Önceki çalışmada hata oluştu (bu ekran 60 sn sonra kapanır)", text, 60)
            }
        } catch (_: Throwable) {
            // ignore
        }
    }

    /**
     * Enforces WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON along with
     * lockscreen bypass and turn-screen-on flags across all Android API versions.
     */
    private fun enforceKeepScreenOn() {
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true)
            setTurnScreenOn(true)
        } else {
            @Suppress("DEPRECATION")
            window.addFlags(
                WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD or
                    WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or
                    WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
            )
        }
    }

    /**
     * Holds a Partial WakeLock to ensure system services, background timers,
     * and network synchronization continue 24/7 even under aggressive TV power policies.
     */
    @SuppressLint("WakelockTimeout")
    private fun acquireCpuWakeLock() {
        try {
            if (wakeLock == null) {
                val powerManager = getSystemService(Context.POWER_SERVICE) as? PowerManager
                wakeLock = powerManager?.newWakeLock(
                    PowerManager.PARTIAL_WAKE_LOCK,
                    "WSBMescidTV:24_7_DisplayKeepAwake"
                )?.apply {
                    setReferenceCounted(false)
                }
            }
            if (wakeLock?.isHeld == false) {
                wakeLock?.acquire()
            }
        } catch (e: Exception) {
            // Non-critical fallback; WindowManager FLAG_KEEP_SCREEN_ON is primary
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebSettings() {
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            cacheMode = WebSettings.LOAD_DEFAULT
            allowFileAccess = true
            allowContentAccess = true
            mediaPlaybackRequiresUserGesture = false
            useWideViewPort = true
            loadWithOverviewMode = true
        }

        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView?,
                request: WebResourceRequest
            ): WebResourceResponse? {
                // Old devices (Android < 7.1.1) lack newer root certificates: fetch the prayer-time data ourselves
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.N_MR1 &&
                    request.method == "GET" &&
                    SecureFetch.handles(request.url.host)
                ) {
                    val secure = SecureFetch.get(this@MainActivity, request.url.toString(), request.requestHeaders)
                    if (secure != null) return secure
                }
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                return false
            }

            // If the page could not be loaded (rare), retry automatically after 30 seconds
            @RequiresApi(Build.VERSION_CODES.M)
            override fun onReceivedError(view: WebView?, request: WebResourceRequest?, error: WebResourceError?) {
                val v = view ?: return
                if (request?.isForMainFrame == true) {
                    v.postDelayed({ v.loadUrl(APP_URL) }, 30_000)
                }
            }

            // If the WebView renderer process dies (memory), rebuild the screen instead of crashing
            @RequiresApi(Build.VERSION_CODES.O)
            override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                val now = System.currentTimeMillis()
                if (now - lastRecreateAt < 10_000) {
                    runOnUiThread {
                        showText("WebView çöktü", "Ekran bileşeni üst üste kapandı. Cihazı yeniden başlatmayı deneyin.", 120)
                    }
                } else {
                    lastRecreateAt = now
                    runOnUiThread { recreate() }
                }
                return true
            }
        }
    }

    private fun hideSystemUI() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.insetsController?.let { controller ->
                controller.hide(WindowInsets.Type.statusBars() or WindowInsets.Type.navigationBars())
                controller.systemBarsBehavior =
                    WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            }
        } else {
            @Suppress("DEPRECATION")
            window.decorView.systemUiVisibility = (
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    or View.SYSTEM_UI_FLAG_FULLSCREEN
                )
        }
    }

    override fun onResume() {
        super.onResume()
        AppState.visible = true
        AppState.userStopped = false
        AppState.lastVisibleAt = System.currentTimeMillis()
        safely { KeepAliveService.start(this) }
        safely { hideSystemUI() }
        safely { enforceKeepScreenOn() }
        safely { window.decorView.keepScreenOn = true }
        safely { acquireCpuWakeLock() }
    }

    override fun onPause() {
        AppState.visible = false
        AppState.lastVisibleAt = System.currentTimeMillis()
        super.onPause()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) {
            safely { hideSystemUI() }
            safely { enforceKeepScreenOn() }
            safely { window.decorView.keepScreenOn = true }
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        try {
            if (wakeLock?.isHeld == true) {
                wakeLock?.release()
            }
        } catch (_: Exception) {
        }
    }

    // Handle TV Remote D-Pad and Menu hardware keys (Amazon Fire TV & Android TV)
    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        if (event.action == KeyEvent.ACTION_DOWN) {
            when (event.keyCode) {
                KeyEvent.KEYCODE_MENU -> {
                    // Open Admin PIN dialog via JavaScript
                    if (::webView.isInitialized) {
                        webView.evaluateJavascript("window.dispatchEvent(new CustomEvent('tv-remote-menu'));", null)
                    }
                    return true
                }
                KeyEvent.KEYCODE_BACK -> {
                    // Hold BACK for 3 seconds to close the app on purpose (also stops the watchdog)
                    if (event.repeatCount > 0 && event.eventTime - event.downTime >= 3000) {
                        AppState.userStopped = true
                        stopService(Intent(this, KeepAliveService::class.java))
                        finishAndRemoveTask()
                        return true
                    }
                    // Short press: only tell the web page (closes open dialogs)
                    if (event.repeatCount == 0 && ::webView.isInitialized) {
                        webView.evaluateJavascript("window.dispatchEvent(new CustomEvent('tv-remote-back'));", null)
                    }
                    return true
                }
            }
        }
        return super.dispatchKeyEvent(event)
    }

    companion object {
        private const val APP_URL = "https://appassets.androidplatform.net/assets/www/index.html"
    }
}
