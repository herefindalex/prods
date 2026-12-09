import { createRoot } from "react-dom/client";
import { useLayoutEffect, useRef } from "react";
import { ListingRFQ } from "./ListingRFQ";

export type CatalogLink = { href: string; name: string; meta?: string };

export type CatalogCell = { label: string; mobile: string; html: string };

export type CatalogRow = { productId: string; cells: CatalogCell[] };

export type CatalogListingLabels = {
  selectLabel: string;
  selectedLabel: string;
  clearLabel: string;
  requestLabel: string;
  moreLabel: string;
  lessLabel: string;
};

export type CatalogPageProps = {
  eyebrow: string;
  title: string;
  searchAction: string;
  searchLang: string;
  searchQuery: string;
  searchLabel: string;
  searchSubmit: string;
  categoryLabel: string;
  categories: CatalogLink[];
  childrenHTML: string;
  filterHTML: string;
  totalHTML: string;
  sortAction: string;
  sortHTML: string;
  noticeHTML: string;
  tableLabel: string;
  columns: { label: string; unit: string }[];
  rows: CatalogRow[];
  listingRFQ: CatalogListingLabels;
  paginationHTML: string;
};

function text(node: Element | null | undefined): string {
  return node?.textContent?.trim() ?? "";
}

function attr(node: Element | null | undefined, name: string): string {
  return node?.getAttribute(name) ?? "";
}

export function readCatalogPageProps(root: HTMLElement): CatalogPageProps {
  const heading = root.querySelector(".catalog-heading");
  const search = heading?.querySelector<HTMLFormElement>("form.catalog-search");
  const categoryNav = root.querySelector(".category-browser");
  const toolbar = root.querySelector(".listing-toolbar");
  const notice = root.querySelector(".catalog-results .notice, .catalog-results > .notice");
  const table = root.querySelector<HTMLTableElement>(".catalog-table");
  const island = root.querySelector<HTMLElement>("#listing-rfq-island");
  const sortForm = toolbar?.querySelector<HTMLFormElement>("form");
  return {
    eyebrow: text(heading?.querySelector(".eyebrow")),
    title: text(heading?.querySelector("h1")),
    searchAction: attr(search, "action"),
    searchLang: search?.querySelector<HTMLInputElement>('input[name="lang"]')?.value ?? "en-US",
    searchQuery: search?.querySelector<HTMLInputElement>('input[name="q"]')?.value ?? "",
    searchLabel: text(search?.querySelector("label")).replace(/\s*$/, "") || "Part number or name",
    searchSubmit: text(search?.querySelector("button")) || "Search",
    categoryLabel:
      text(root.querySelector(".catalog-disclosure:not(.filter-disclosure) > summary")) || "Category",
    categories: [...(categoryNav?.querySelectorAll(":scope > ul > li > a") ?? [])].map((link) => ({
      href: attr(link, "href"),
      name: text(link.querySelector("span")) || text(link),
      meta: text(link.querySelector("small")),
    })),
    childrenHTML: root.querySelector(".category-children")?.innerHTML ?? "",
    filterHTML: root.querySelector(".catalog-filter-sidebar")?.innerHTML ?? "",
    totalHTML: toolbar?.querySelector("p")?.innerHTML ?? "",
    sortAction: attr(sortForm, "action") || attr(search, "action"),
    sortHTML: sortForm?.innerHTML ?? "",
    noticeHTML: notice?.innerHTML ?? "",
    tableLabel: attr(root.querySelector(".catalog-table-region"), "aria-label"),
    columns: [...(table?.querySelectorAll("thead th") ?? [])].map((column) => {
      const unit = text(column.querySelector("small"));
      const label = [...column.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent?.trim() ?? "")
        .join(" ")
        .trim() || text(column).replace(unit, "").trim();
      return { label, unit };
    }),
    rows: [...(table?.querySelectorAll("tbody tr") ?? [])].map((row) => ({
      productId: (row as HTMLElement).dataset.productRow ?? "",
      cells: [...row.querySelectorAll("td")].map((cell) => ({
        label: cell.getAttribute("data-label") ?? "",
        mobile: cell.getAttribute("data-mobile") ?? "true",
        html: cell.innerHTML,
      })),
    })),
    listingRFQ: {
      selectLabel: island?.dataset.selectLabel ?? "Select for RFQ",
      selectedLabel: island?.dataset.selectedLabel ?? "Selected products",
      clearLabel: island?.dataset.clearLabel ?? "Clear selection",
      requestLabel: island?.dataset.requestLabel ?? "Request quote",
      moreLabel: island?.dataset.moreLabel ?? "More details",
      lessLabel: island?.dataset.lessLabel ?? "Less details",
    },
    paginationHTML: root.querySelector(".pagination")?.innerHTML ?? "",
  };
}

export function CatalogPage(props: CatalogPageProps) {
  const islandRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = islandRef.current;
    if (!node || props.rows.length === 0) return;
    const root = createRoot(node);
    root.render(<ListingRFQ root={node} />);
    return () => root.unmount();
  }, [props.rows.length]);

  return (
    <>
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">{props.eyebrow}</p>
          <h1>{props.title}</h1>
        </div>
        <form action={props.searchAction} method="get" role="search" className="catalog-search">
          <input type="hidden" name="lang" value={props.searchLang} />
          <label>{props.searchLabel} <input name="q" defaultValue={props.searchQuery} /></label>
          <button>{props.searchSubmit}</button>
        </form>
      </div>
      {props.categories.length > 0 ? (
        <details className="catalog-disclosure" open>
          <summary>{props.categoryLabel}</summary>
          <nav className="category-browser" aria-label={props.categoryLabel}>
            <ul>
              {props.categories.map((category) => (
                <li key={category.href}>
                  <a href={category.href}>
                    <span>{category.name}</span>
                    {category.meta ? <small>{category.meta}</small> : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      ) : null}
      {props.childrenHTML ? (
        <section className="category-children" dangerouslySetInnerHTML={{ __html: props.childrenHTML }} />
      ) : null}
      <div className="catalog-workspace">
        {props.filterHTML ? (
          <aside
            className="catalog-filter-sidebar"
            dangerouslySetInnerHTML={{ __html: props.filterHTML }}
          />
        ) : null}
        <div className="catalog-results">
          {props.totalHTML || props.sortHTML ? (
            <div className="listing-toolbar">
              {props.totalHTML ? <p dangerouslySetInnerHTML={{ __html: props.totalHTML }} /> : null}
              {props.sortHTML ? (
                <form
                  action={props.sortAction}
                  method="get"
                  dangerouslySetInnerHTML={{ __html: props.sortHTML }}
                />
              ) : null}
            </div>
          ) : null}
          {props.rows.length > 0 ? (
            <>
              <div className="catalog-table-region" role="region" aria-label={props.tableLabel || props.title} tabIndex={0}>
                <table className="catalog-table">
                  <thead>
                    <tr>
                      {props.columns.map((column) => (
                        <th key={column.label} scope="col">
                          {column.label}
                          {column.unit ? <small>{column.unit}</small> : null}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {props.rows.map((row) => (
                      <tr key={row.productId} data-product-row={row.productId}>
                        {row.cells.map((cell, index) => (
                          <td
                            key={`${row.productId}-${index}`}
                            data-label={cell.label}
                            data-mobile={cell.mobile}
                            dangerouslySetInnerHTML={{ __html: cell.html }}
                          />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div
                ref={islandRef}
                id="listing-rfq-island"
                data-select-label={props.listingRFQ.selectLabel}
                data-selected-label={props.listingRFQ.selectedLabel}
                data-clear-label={props.listingRFQ.clearLabel}
                data-request-label={props.listingRFQ.requestLabel}
                data-more-label={props.listingRFQ.moreLabel}
                data-less-label={props.listingRFQ.lessLabel}
              />
            </>
          ) : props.noticeHTML ? (
            <section className="notice" dangerouslySetInnerHTML={{ __html: props.noticeHTML }} />
          ) : null}
          {props.paginationHTML ? (
            <nav
              className="pagination"
              aria-label="Pagination"
              dangerouslySetInnerHTML={{ __html: props.paginationHTML }}
            />
          ) : null}
        </div>
      </div>
    </>
  );
}
