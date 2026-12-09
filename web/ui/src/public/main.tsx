import { createRoot } from "react-dom/client";
import { AddToRFQ } from "./AddToRFQ";
import { CatalogPage, readCatalogPageProps, type CatalogPageProps } from "./CatalogPage";
import { ListingRFQ } from "./ListingRFQ";
import { ReceiptPage, readReceiptPageProps, type ReceiptPageProps } from "./ReceiptPage";
import { RFQForm, readRFQFormProps, type RFQFormProps } from "./RFQForm";
import { SearchPage, readSearchPageProps, type SearchPageProps } from "./SearchPage";
import { SiteFooter, readSiteFooterProps, type SiteFooterProps } from "./SiteFooter";
import { SiteHeader, readSiteHeaderProps, type SiteHeaderProps } from "./SiteHeader";

const headerRoot =
  document.getElementById("public-header-root") ??
  document.querySelector<HTMLElement>("header.site-header");
if (headerRoot) {
  const props: SiteHeaderProps = readSiteHeaderProps(headerRoot);
  const reactRoot = createRoot(headerRoot);
  const wrap = headerRoot.tagName !== "HEADER";
  const render = (Header: typeof SiteHeader) => reactRoot.render(<Header {...props} wrap={wrap} />);
  render(SiteHeader);
  if (import.meta.hot) {
    import.meta.hot.accept("./SiteHeader", (mod) => {
      if (mod?.SiteHeader) render(mod.SiteHeader);
    });
  }
}

const footerRoot =
  document.getElementById("public-footer-root") ??
  document.querySelector<HTMLElement>("footer.site-footer");
if (footerRoot) {
  const props: SiteFooterProps = readSiteFooterProps(footerRoot);
  const reactRoot = createRoot(footerRoot);
  const wrap = footerRoot.tagName !== "FOOTER";
  const render = (Footer: typeof SiteFooter) => reactRoot.render(<Footer {...props} wrap={wrap} />);
  render(SiteFooter);
  if (import.meta.hot) {
    import.meta.hot.accept("./SiteFooter", (mod) => {
      if (mod?.SiteFooter) render(mod.SiteFooter);
    });
  }
}

const productIsland = document.getElementById("rfq-island");
if (productIsland?.dataset.productId && productIsland.dataset.partNumber) {
  createRoot(productIsland).render(
    <AddToRFQ productID={productIsland.dataset.productId} partNumber={productIsland.dataset.partNumber} />,
  );
}

const catalogRoot =
  document.getElementById("catalog-root") ??
  (document.querySelector(".catalog-heading")?.closest("main") as HTMLElement | null);
if (catalogRoot?.querySelector(".catalog-heading")) {
  const props: CatalogPageProps = readCatalogPageProps(catalogRoot);
  const reactRoot = createRoot(catalogRoot);
  const render = (Page: typeof CatalogPage) => reactRoot.render(<Page {...props} />);
  render(CatalogPage);
  if (import.meta.hot) {
    import.meta.hot.accept("./CatalogPage", (mod) => {
      if (mod?.CatalogPage) render(mod.CatalogPage);
    });
  }
} else {
  const listingIsland = document.getElementById("listing-rfq-island");
  if (listingIsland) createRoot(listingIsland).render(<ListingRFQ root={listingIsland} />);
}

const searchRoot =
  document.getElementById("search-root") ??
  document.querySelector<HTMLElement>(".search-page") ??
  (document.querySelector("ul.products") && !document.querySelector(".catalog-heading")
    ? (document.querySelector("ul.products")?.closest("main") as HTMLElement | null)
    : null);
if (searchRoot && !searchRoot.querySelector(".catalog-heading")) {
  const props: SearchPageProps = readSearchPageProps(searchRoot);
  const reactRoot = createRoot(searchRoot);
  const render = (Page: typeof SearchPage) => reactRoot.render(<Page {...props} />);
  render(SearchPage);
  if (import.meta.hot) {
    import.meta.hot.accept("./SearchPage", (mod) => {
      if (mod?.SearchPage) render(mod.SearchPage);
    });
  }
}

const receiptRoot =
  document.getElementById("receipt-root") ??
  document.querySelector<HTMLElement>(".receipt-page");
if (receiptRoot) {
  const props: ReceiptPageProps = readReceiptPageProps(receiptRoot);
  const reactRoot = createRoot(receiptRoot);
  const render = (Page: typeof ReceiptPage) => reactRoot.render(<Page {...props} />);
  render(ReceiptPage);
  if (import.meta.hot) {
    import.meta.hot.accept("./ReceiptPage", (mod) => {
      if (mod?.ReceiptPage) render(mod.ReceiptPage);
    });
  }
}

const formRoot =
  document.getElementById("rfq-form-root") ??
  document.querySelector<HTMLElement>("article.rfq-page");
if (formRoot) {
  const props: RFQFormProps = readRFQFormProps(formRoot);
  const reactRoot = createRoot(formRoot);
  const wrap = formRoot.tagName !== "ARTICLE";
  const render = (Form: typeof RFQForm) => reactRoot.render(<Form {...props} wrap={wrap} />);
  render(RFQForm);
  if (import.meta.hot) {
    import.meta.hot.accept("./RFQForm", (mod) => {
      if (mod?.RFQForm) render(mod.RFQForm);
    });
  }
}
