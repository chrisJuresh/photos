package uk.chrisj.photos;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ServiceWorkerClient;
import android.webkit.ServiceWorkerController;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import java.io.ByteArrayInputStream;
import java.util.Map;

/** The gallery's own page in a window. What it asks for is answered from the phone where that is kept. */
public final class Shell extends Activity {
    /** To be started with this is to install the later version that is here. */
    static final String INSTALL = "uk.chrisj.photos.INSTALL";

    private App app;
    private WebView web;
    private View lost;
    private final OnBackInvokedCallback back = () -> run("dispatchEvent(new Event('photosback'))");
    private boolean over;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        app = (App) getApplication();
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(Color.BLACK);
        // Between the bars and clear of the camera and the keyboard, as Chrome shows an installed site.
        frame.setOnApplyWindowInsetsListener((view, insets) -> {
            var bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return WindowInsets.CONSUMED;
        });
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        frame.addView(web);
        lost = lost();
        frame.addView(lost);
        setContentView(frame);

        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowContentAccess(false);
        settings.setBuiltInZoomControls(true); // a pinch zooms the page where the page does nothing with it
        settings.setDisplayZoomControls(false);
        settings.setTextZoom(100); // as Chrome, which leaves the size of a page's text to the page
        WebView.setWebContentsDebuggingEnabled(Built.DEBUG);
        web.addJavascriptInterface(new Page(), "photosApp");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int percent) {
                if (percent == 100) look();
            }
        });
        web.setWebViewClient(new Client());
        ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebResourceRequest request) {
                return answer(request);
            }
        });
        app.tell(state -> run("dispatchEvent(new CustomEvent('photosapp',{detail:" + state + "}))"));
        if (saved == null || web.restoreState(saved) == null) web.loadUrl(Built.ORIGIN + "/");
        if (saved == null) asked(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        asked(intent);
    }

    private void asked(Intent intent) {
        if (INSTALL.equals(intent.getAction())) install(false);
    }

    private void install(boolean fetch) {
        app.install(fetch, question -> runOnUiThread(() -> {
            if (!isDestroyed()) startActivity(question);
        }));
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onStart() {
        super.onStart();
        app.shown(true);
        web.onResume();
        app.notifications().cancel(App.TOLD);
        // The session ended meanwhile, which a page that was left open would not find out for minutes.
        String url = web.getUrl();
        if (url != null && !"/login".equals(Uri.parse(url).getPath()) && !app.open()) web.reload();
    }

    @Override
    protected void onStop() {
        web.onPause();
        CookieManager.getInstance().flush(); // or an app that is ended may forget who signed in
        app.shown(false);
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        app.tell(state -> {});
        web.destroy();
        super.onDestroy();
    }

    private void run(String script) {
        runOnUiThread(() -> {
            if (!isDestroyed()) web.evaluateJavascript(script, null);
        });
    }

    /** Puts `lost` over the browser's own word that there is no page. Nothing else tells of it when `sw.js`
     * was asked for the page and could not get it either. */
    private void look() {
        web.evaluateJavascript("location.protocol", said -> {
            boolean failed = said.contains("chrome-error:");
            lost.setVisibility(failed ? View.VISIBLE : View.GONE);
            web.setVisibility(failed ? View.INVISIBLE : View.VISIBLE);
        });
    }

    /** From the phone, or null for the server to answer. */
    private WebResourceResponse answer(WebResourceRequest request) {
        if (!request.getMethod().equals("GET") || !ours(request.getUrl())) return null;
        byte[] body = app.answer(request.getUrl().getPath());
        if (body == null) return null;
        String type = request.getUrl().getPath().startsWith("/p/") ? "image/avif" : "application/octet-stream";
        return new WebResourceResponse(type, null, 200, "OK", Map.of(
                "Content-Length", String.valueOf(body.length),
                "Cache-Control", "no-store",
                "X-Content-Type-Options", "nosniff"), new ByteArrayInputStream(body));
    }

    private static boolean ours(Uri url) {
        return Built.ORIGIN.equals(url.getScheme() + "://" + url.getEncodedAuthority());
    }

    private final class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            return answer(request);
        }

        /** Nothing but the gallery opens in here, where it would be given `photosApp`. */
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            if (ours(request.getUrl())) return false;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));
            } catch (ActivityNotFoundException none) {
                // Nothing to open it with.
            }
            return true;
        }

        @Override
        public void onPageStarted(WebView view, String url, Bitmap icon) {
            behind(0); // what was open over the last page went with it
        }

        @Override
        public void onPageCommitVisible(WebView view, String url) {
            // The server shows it to nobody who is signed in.
            if ("/login".equals(Uri.parse(url).getPath())) app.left();
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            CookieManager.getInstance().flush();
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            recreate();
            return true;
        }
    }

    /** What `ui/src/lib/native.js` calls, which it does from another thread. */
    private final class Page {
        @JavascriptInterface
        public String told() {
            return app.told();
        }

        /** The first had none, and shows what it keeps to whoever is signed in. */
        @JavascriptInterface
        public int version() {
            return Built.VERSION;
        }

        @JavascriptInterface
        public String level() {
            return Kept.nameOf(app.level());
        }

        @JavascriptInterface
        public void keep(String level) {
            app.keep(Kept.edgeOf(level));
            if (level.equals("0")) return;
            if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) return;
            runOnUiThread(() -> requestPermissions(new String[] {Manifest.permission.POST_NOTIFICATIONS}, 0));
        }

        @JavascriptInterface
        public void sync() {
            app.sync();
        }

        @JavascriptInterface
        public void lock() {
            app.leaving();
        }

        /** Whether a later version of the app installs itself. */
        @JavascriptInterface
        public boolean updates() {
            return app.updates();
        }

        /** Fetches the later version there is and installs it, now. `photosapp` says if that came to nothing. */
        @JavascriptInterface
        public void update() {
            install(true);
        }

        /** Android's own page, on which the owner allows that. */
        @JavascriptInterface
        public void allow() {
            runOnUiThread(() -> startActivity(
                    new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName()))));
        }

        /** How many things are open over the grid, which the back gesture closes before it leaves. */
        @JavascriptInterface
        public void over(int count) {
            runOnUiThread(() -> behind(count));
        }
    }

    private void behind(int count) {
        if (over == count > 0) return;
        over = count > 0;
        if (over) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, back);
        } else {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(back);
        }
    }

    /** What there is to see when the page cannot be had, from the phone or the server. */
    private View lost() {
        TextView said = new TextView(this);
        said.setText("The site could not be reached.");
        said.setTextColor(Color.WHITE);
        said.setTextSize(17);
        said.setPadding(0, 0, 0, 40);
        Button again = new Button(this);
        again.setText("Try again");
        again.setOnClickListener(view -> web.loadUrl(Built.ORIGIN + "/"));
        LinearLayout both = new LinearLayout(this);
        both.setOrientation(LinearLayout.VERTICAL);
        both.setGravity(Gravity.CENTER);
        both.addView(said, new LinearLayout.LayoutParams(-2, -2));
        both.addView(again, new LinearLayout.LayoutParams(-2, -2));
        both.setVisibility(View.GONE);
        return both;
    }
}
