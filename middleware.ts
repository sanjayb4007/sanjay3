import { NextResponse, type NextRequest } from "next/server";

/**
 * The first thing every request meets.
 *
 * 1. Break-in probes (WordPress logins, .env files, .git folders, PHP
 *    scripts) get a bare 404: this site has none of them, and saying so
 *    plainly tells a scanner nothing.
 * 2. Attack tools and abusive scrapers, known by their user agent, get a 403
 *    on pages and the API. Search engines and AI answer engines are never on
 *    this list, and public files (images, robots.txt) are open to all.
 * 3. Every page gets a Content-Security-Policy with a fresh nonce, so only
 *    scripts this site ships can run. An injected <script> has no nonce and
 *    is blocked by the browser.
 *
 * The fixed security headers (HSTS, frame, sniffing, referrer, permissions)
 * are set in next.config.ts so they cover static files too.
 */

const PROBE =
  /(?:^|\/)(?:wp-admin|wp-login|wp-content|wp-includes|wp-json|xmlrpc|phpmyadmin|pma|adminer|\.env|\.git|\.svn|\.hg|\.ds_store|\.aws|\.ssh|\.htaccess|\.htpasswd|id_rsa|cgi-bin|vendor\/phpunit|actuator|server-status|config\.json|backup|dump)(?:[\/.?]|$)|\.(?:php\d?|asp|aspx|jsp|cgi|pl|sql|bak|old|swp|ini|log|sh)$/i;

const BAD_AGENT =
  /sqlmap|nikto|nmap|masscan|zgrab|zmap|acunetix|nessus|openvas|wpscan|dirbuster|gobuster|feroxbuster|ffuf|nuclei|hydra|w3af|havij|netsparker|jorgee|zmeu|morfeus|fimap|commix|xsstrike|wfuzz|arachni|skipfish|python-requests|python-urllib|scrapy|libwww-perl|bytespider|petalbot|mj12bot|semrushbot|ahrefsbot|dotbot|blexbot|dataforseobot/i;

const isDev = process.env.NODE_ENV !== "production";

function csp(nonce: string) {
  return [
    "default-src 'self'",
    // 'strict-dynamic' trusts scripts loaded by the nonced ones (Next's own
    // chunks). 'self' and https: are fallbacks for browsers too old for it.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https:${isDev ? " 'unsafe-eval'" : ""}`,
    // Motion and next/font write inline styles.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' https://api.web3forms.com${isDev ? " ws: wss:" : ""}`,
    "media-src 'self'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PROBE.test(pathname) && !pathname.startsWith("/.well-known/")) {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }

  // Public files (images, robots.txt, llms.txt, the sitemap) are served to
  // anyone: Next's own image optimizer fetches them with no user agent.
  if (/\.[a-z0-9]+$/i.test(pathname)) {
    return NextResponse.next();
  }

  const agent = req.headers.get("user-agent") ?? "";
  if (!agent.trim() || BAD_AGENT.test(agent)) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }

  // API calls need no page policy; pages get a fresh nonce.
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  const nonce = btoa(crypto.randomUUID());
  const policy = csp(nonce);

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-nonce", nonce);
  // Next reads the policy from the request to put the nonce on its scripts.
  requestHeaders.set("content-security-policy", policy);

  const res = NextResponse.next({ request: { headers: requestHeaders } });
  res.headers.set("content-security-policy", policy);
  return res;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|favicon.ico).*)",
      // Prefetches carry no new HTML to protect; skip them for speed.
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
