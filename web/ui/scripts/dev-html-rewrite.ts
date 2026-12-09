/** HTML / Location / Origin rewrites for the Vite-fronted local HMR proxy. */

export const GO_ORIGIN = "http://127.0.0.1:3310";
export const DEV_ORIGIN = "http://127.0.0.1:5173";

/** External only — Go CSP allows script-src 'self', not unsafe-inline. */
const HMR_SCRIPTS = [
  `<script type="module" src="/src/dev/hmr-preamble.js"></script>`,
  `<script type="module" src="/@vite/client"></script>`,
].join("");

/** Rewrite Go-served HTML so Admin / Public / system UIs load Vite source entries with HMR. */
export function rewriteDevHtml(html: string): string {
  let out = html;
  const before = out;
  const hasSystemEntry = /\/static\/system\/system\.js/i.test(out);

  out = out.replace(/<link\s+rel="stylesheet"\s+href="\/static\/admin\/style\.css"\s*>/gi, "");
  out = out.replace(
    /(<script\s+type="module"\s+src=")\/static\/admin\/admin\.js("><\/script>)/gi,
    "$1/src/admin/main.tsx$2",
  );
  out = out.replace(
    /(<script\s+type="module"\s+src=")\/static\/public\/public-islands\.js("><\/script>)/gi,
    "$1/src/public/main.tsx$2",
  );
  out = out.replace(
    /(<link\s+rel="stylesheet"\s+href=")\/static\/public\/public\.css("\s*>)/gi,
    "$1/src/public/style.css$2",
  );
  out = out.replace(
    /(<script\s+type="module"\s+src=")\/static\/system\/system\.js("><\/script>)/gi,
    "$1/src/system/main.tsx$2",
  );
  if (hasSystemEntry) {
    // system/main.tsx already imports style.css (and antd reset).
    out = out.replace(/<link\s+rel="stylesheet"\s+href="\/static\/system\/system\.css"\s*>/gi, "");
  } else {
    out = out.replace(
      /(<link\s+rel="stylesheet"\s+href=")\/static\/system\/system\.css("\s*>)/gi,
      "$1/src/system/style.css$2",
    );
  }

  const isPublicSite = /class="[^"]*site-header/.test(out);
  const isPublicRFQ = /class="[^"]*rfq-page/.test(out) || /name="submission_key"/.test(out);
  const isPublicCatalog = /class="catalog-heading"/.test(out) && /class="catalog-workspace"/.test(out);
  const isPublicSearch =
    !isPublicCatalog &&
    (/class="search-page"/.test(out) ||
      /<ul class="products">/.test(out) ||
      /<form action="[^"]*" method="get" role="search">/.test(out));
  const isPublicReceipt =
    !isPublicRFQ &&
    !isPublicCatalog &&
    !isPublicSearch &&
    (/class="receipt-page"/.test(out) ||
      /<main>\s*<h1>[^<]+<\/h1>\s*<p>[^<]+<\/p>\s*<p>[^<]*<strong>[^<]+<\/strong><\/p>/.test(out));
  if (isPublicSite && !out.includes('id="public-header-root"')) {
    out = out.replace(
      /<header class="(site-header[^"]*)"/,
      '<div id="public-header-root"><header class="$1"',
    );
    out = out.replace("</header>", "</header></div>");
  }
  if (isPublicSite && !out.includes('id="public-footer-root"')) {
    out = out.replace(
      /<footer class="(site-footer[^"]*)"/,
      '<div id="public-footer-root"><footer class="$1"',
    );
    out = out.replace("</footer>", "</footer></div>");
  }
  if (isPublicRFQ && !out.includes('id="rfq-form-root"')) {
    out = out.replace(
      /<article class="(rfq-page[^"]*)"/i,
      '<article id="rfq-form-root" class="$1"',
    );
  }
  if (isPublicCatalog && !out.includes('id="catalog-root"')) {
    out = out.replace(
      /<div class="catalog-heading">/,
      '<div id="catalog-root"><div class="catalog-heading">',
    );
    out = out.replace(/<\/main>/i, "</div></main>");
  }
  if (isPublicSearch && !out.includes('id="search-root"')) {
    out = out.replace(/(<main[^>]*>)(\s*<h1>)/i, '$1<div id="search-root" class="search-page">$2');
    out = out.replace(/<\/main>/i, "</div></main>");
  }
  if (isPublicReceipt && !out.includes('id="receipt-root"')) {
    out = out.replace(/(<main[^>]*>)(\s*<h1>)/i, '$1<div id="receipt-root" class="receipt-page">$2');
    out = out.replace(/<\/main>/i, "</div></main>");
  }
  if (
    (isPublicSite || isPublicRFQ || isPublicCatalog || isPublicSearch || isPublicReceipt) &&
    !out.includes("/src/public/main.tsx") &&
    !out.includes("/static/public/public-islands.js")
  ) {
    const publicEntry = `<script type="module" src="/src/public/main.tsx"></script>`;
    if (/<\/body>/i.test(out)) {
      out = out.replace(/<\/body>/i, `${publicEntry}</body>`);
    } else {
      out += publicEntry;
    }
  }

  if (out === before) {
    return out;
  }

  if (!out.includes("/@vite/client")) {
    if (/<\/head>/i.test(out)) {
      out = out.replace(/<\/head>/i, `${HMR_SCRIPTS}</head>`);
    } else if (/<body[^>]*>/i.test(out)) {
      out = out.replace(/<body([^>]*)>/i, `<body$1>${HMR_SCRIPTS}`);
    } else {
      out = `${HMR_SCRIPTS}${out}`;
    }
  }

  return out;
}

/** Keep redirects on the Vite origin during HMR sessions. */
export function rewriteLocationHeader(location: string | undefined): string | undefined {
  if (!location) return location;
  return location
    .replaceAll(GO_ORIGIN, DEV_ORIGIN)
    .replaceAll("http://localhost:3310", DEV_ORIGIN)
    .replaceAll("http://[::1]:3310", DEV_ORIGIN);
}

/**
 * Map browser Vite Origin/Referer to the Go base_url origin so EnforceHost
 * accepts state-changing requests (e.g. POST /admin/login, POST /install/claim).
 */
export function rewriteUpstreamBrowserOrigin(
  headerValue: string | undefined,
  goOrigin: string = GO_ORIGIN,
): string | undefined {
  if (!headerValue) return headerValue;
  try {
    const parsed = new URL(headerValue);
    if (parsed.port !== "5173") return headerValue;
    const host = parsed.hostname.toLowerCase();
    if (host !== "127.0.0.1" && host !== "localhost" && host !== "::1") {
      return headerValue;
    }
    const go = new URL(goOrigin);
    parsed.protocol = go.protocol;
    parsed.host = go.host;
    // Origin has no path; Referer keeps path/query.
    if (parsed.pathname === "/" && parsed.search === "" && parsed.hash === "") {
      return goOrigin;
    }
    return parsed.toString();
  } catch {
    return headerValue;
  }
}
