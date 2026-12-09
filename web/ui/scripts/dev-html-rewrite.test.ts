import { describe, expect, it } from "vitest";
import {
  DEV_ORIGIN,
  GO_ORIGIN,
  rewriteDevHtml,
  rewriteLocationHeader,
  rewriteUpstreamBrowserOrigin,
} from "./dev-html-rewrite";

describe("rewriteDevHtml", () => {
  it("rewrites admin shell for Vite HMR", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/admin/style.css"></head>
<body><div id="admin-root"></div>
<script type="module" src="/static/admin/admin.js"></script></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).not.toContain("/static/admin/style.css");
    expect(out).not.toContain("/static/admin/admin.js");
    expect(out).toContain('src="/src/admin/main.tsx"');
    expect(out).toContain("/@vite/client");
    expect(out).toContain("/src/dev/hmr-preamble.js");
    expect(out).not.toContain("injectIntoGlobalHook");
  });

  it("rewrites public islands and stylesheet", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/public/public.css"></head>
<body><script type="module" src="/static/public/public-islands.js"></script></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).toContain('href="/src/public/style.css"');
    expect(out).toContain('src="/src/public/main.tsx"');
    expect(out).toContain("/@vite/client");
    expect(out).toContain("/src/dev/hmr-preamble.js");
  });

  it("rewrites installer/system shell for Vite HMR", () => {
    const html = `<!doctype html><html lang="en"><head>
<link rel="stylesheet" href="/static/system/system.css"></head>
<body><div id="system-root" data-mode="installer"></div>
<script type="module" src="/static/system/system.js"></script></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).not.toContain("/static/system/system.css");
    expect(out).not.toContain("/static/system/system.js");
    expect(out).toContain('src="/src/system/main.tsx"');
    expect(out).toContain("/@vite/client");
    expect(out).toContain("/src/dev/hmr-preamble.js");
  });

  it("rewrites standalone system stylesheet without a React entry", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/system/system.css"><title>Set password</title></head>
<body><main><p>ok</p></main></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).toContain('href="/src/system/style.css"');
    expect(out).not.toContain("/static/system/system.css");
    expect(out).toContain("/@vite/client");
    expect(out).not.toContain("/src/system/main.tsx");
  });

  it("wraps public header and footer roots and injects the React entry", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/public/public.css"></head>
<body><header class="site-header site-header-standard"><div class="site-header-row main-row">Brand</div></header>
<main><p>ok</p></main>
<footer class="site-footer site-footer-standard"><div class="footer-company"><p>Co</p></div></footer>
</body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).toContain('id="public-header-root"');
    expect(out).toContain('id="public-footer-root"');
    expect(out).toContain('src="/src/public/main.tsx"');
    expect(out).toContain("/@vite/client");
  });

  it("injects the public React entry on RFQ pages without an islands script", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/public/public.css"></head>
<body><main><article class="rfq-page"><h1>Request for quotation</h1>
<form class="rfq-form" method="post"><input type="hidden" name="submission_key" value="k"></form>
</article></main></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).toContain('id="rfq-form-root"');
    expect(out).toContain('src="/src/public/main.tsx"');
    expect(out).toContain("/@vite/client");
  });

  it("injects the public React entry on catalog pages without an islands script", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/public/public.css"></head>
<body><main>
<div class="catalog-heading"><h1>Catalog</h1></div>
<div class="catalog-workspace"></div>
</main></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).toContain('id="catalog-root"');
    expect(out).toContain('src="/src/public/main.tsx"');
    expect(out).toContain("/@vite/client");
  });

  it("injects the public React entry on search pages without an islands script", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/public/public.css"></head>
<body><main><h1>Search</h1>
<form action="/search" method="get" role="search"><input name="q"></form>
<ul class="products"><li><article><h2><a href="/p">PN</a></h2></article></li></ul>
</main></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).toContain('id="search-root"');
    expect(out).toContain('src="/src/public/main.tsx"');
    expect(out).toContain("/@vite/client");
  });

  it("injects the public React entry on RFQ receipt pages without an islands script", () => {
    const html = `<!doctype html><html><head>
<link rel="stylesheet" href="/static/public/public.css"></head>
<body><main><h1>RFQ received</h1>
<p>We received your request for quotation.</p>
<p>Reference: <strong>rfq-1</strong></p>
</main></body></html>`;
    const out = rewriteDevHtml(html);
    expect(out).toContain('id="receipt-root"');
    expect(out).toContain('src="/src/public/main.tsx"');
    expect(out).toContain("/@vite/client");
  });

  it("leaves unrelated HTML unchanged", () => {
    const html = `<!doctype html><html><body><p>ok</p></body></html>`;
    expect(rewriteDevHtml(html)).toBe(html);
  });
});

describe("rewriteLocationHeader", () => {
  it("maps Go origin to Vite origin", () => {
    expect(rewriteLocationHeader(`${GO_ORIGIN}/admin`)).toBe(`${DEV_ORIGIN}/admin`);
    expect(rewriteLocationHeader("http://localhost:3310/")).toBe(`${DEV_ORIGIN}/`);
  });
});

describe("rewriteUpstreamBrowserOrigin", () => {
  it("maps Vite browser origins to the Go base URL origin", () => {
    expect(rewriteUpstreamBrowserOrigin("http://localhost:5173")).toBe(GO_ORIGIN);
    expect(rewriteUpstreamBrowserOrigin("http://127.0.0.1:5173")).toBe(GO_ORIGIN);
    expect(rewriteUpstreamBrowserOrigin("http://localhost:5173/admin/login")).toBe(
      `${GO_ORIGIN}/admin/login`,
    );
    expect(rewriteUpstreamBrowserOrigin("https://evil.example")).toBe("https://evil.example");
  });
});
