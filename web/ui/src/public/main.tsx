import { createRoot } from "react-dom/client";
import { AddToRFQ } from "./AddToRFQ";
import { CatalogPage, readCatalogPageProps, type CatalogPageProps } from "./CatalogPage";
import { ListingRFQ } from "./ListingRFQ";
import { RFQForm, readRFQFormProps, type RFQFormProps } from "./RFQForm";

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
