package org.wsb.mescidtv

import android.app.Application
import android.os.Build
import java.io.File
import java.io.PrintWriter
import java.io.StringWriter
import java.util.Date

/** Saves the stack trace of any crash so the next start can show what went wrong. */
class WsbApp : Application() {
    override fun onCreate() {
        super.onCreate()
        val previous = Thread.getDefaultUncaughtExceptionHandler()
        Thread.setDefaultUncaughtExceptionHandler { thread, throwable ->
            try {
                val writer = StringWriter()
                throwable.printStackTrace(PrintWriter(writer))
                File(filesDir, CRASH_FILE).writeText(
                    "Zaman: " + Date() + "\n" +
                        "Android: " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")\n" +
                        "Cihaz: " + Build.MANUFACTURER + " " + Build.MODEL + "\n" +
                        "Thread: " + thread.name + "\n\n" + writer.toString()
                )
            } catch (_: Throwable) {
                // Nothing more we can do
            }
            previous?.uncaughtException(thread, throwable)
        }
    }

    companion object {
        const val CRASH_FILE = "last_crash.txt"
    }
}
