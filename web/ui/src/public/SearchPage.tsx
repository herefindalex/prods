export type SearchSelectOption = { value: string; label: string; selected: boolean };

export type SearchSelect = { name: string; label: string; options: SearchSelectOption[] };

export type SearchProduct = {
  href: string;
  partNumber: string;
  name: string;
  manufacturer: string;
};

export type SearchPageProps = {
  title: string;
  searchAction: string;
  searchLang: string;
  searchQuery: string;
  searchLabel: string;
  searchSubmit: string;
  filters: SearchSelect[];
  noticeHTML: string;
  products: SearchProduct[];
  paginationHTML: string;
};

function text(node: Element | null | undefined): string {
  return node?.textContent?.trim() ?? "";
}

function attr(node: Element | null | undefined, name: string): string {
  return node?.getAttribute(name) ?? "";
}

function labelPrefix(label: Element | null | undefined): string {
  return [...(label?.childNodes ?? [])]
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent?.trim() ?? "")
    .join(" ")
    .trim();
}

export function readSearchPageProps(root: HTMLElement): SearchPageProps {
  const form = [...root.querySelectorAll<HTMLFormElement>("form[role='search']")].find(
    (candidate) => !candidate.classList.contains("header-search"),
  );
  const notice = root.querySelector(".notice");
  return {
    title: text(root.querySelector("h1")),
    searchAction: attr(form, "action"),
    searchLang: form?.querySelector<HTMLInputElement>('input[name="lang"]')?.value ?? "en-US",
    searchQuery: form?.querySelector<HTMLInputElement>('input[name="q"]')?.value ?? "",
    searchLabel: labelPrefix(form?.querySelector("label")) || "Part number or name",
    searchSubmit: text(form?.querySelector("button")) || "Search",
    filters: [...(form?.querySelectorAll("select") ?? [])].map((select) => ({
      name: select.name,
      label: labelPrefix(select.closest("label")) || select.name,
      options: [...select.querySelectorAll("option")].map((option) => ({
        value: option.value,
        label: text(option),
        selected: option.selected,
      })),
    })),
    noticeHTML: notice?.innerHTML ?? "",
    products: [...root.querySelectorAll(".products article")].map((article) => ({
      href: attr(article.querySelector("h2 a"), "href"),
      partNumber: text(article.querySelector("h2 a")),
      name: text(article.querySelector("p")),
      manufacturer: text(article.querySelector("small")),
    })),
    paginationHTML: root.querySelector("nav[aria-label='Pagination']")?.innerHTML ?? "",
  };
}

export function SearchPage(props: SearchPageProps) {
  return (
    <>
      <h1>{props.title}</h1>
      <form action={props.searchAction} method="get" role="search">
        <input type="hidden" name="lang" value={props.searchLang} />
        <label>
          {props.searchLabel} <input name="q" defaultValue={props.searchQuery} />
        </label>
        {props.filters.map((filter) => (
          <label key={filter.name}>
            {filter.label}{" "}
            <select name={filter.name} defaultValue={filter.options.find((option) => option.selected)?.value ?? ""}>
              {filter.options.map((option) => (
                <option key={`${filter.name}-${option.value}`} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button>{props.searchSubmit}</button>
      </form>
      {props.noticeHTML ? (
        <section className="notice" dangerouslySetInnerHTML={{ __html: props.noticeHTML }} />
      ) : null}
      {props.products.length > 0 ? (
        <ul className="products">
          {props.products.map((product) => (
            <li key={product.href || product.partNumber}>
              <article>
                <h2>
                  <a href={product.href}>{product.partNumber}</a>
                </h2>
                {product.name ? <p>{product.name}</p> : null}
                {product.manufacturer ? <small>{product.manufacturer}</small> : null}
              </article>
            </li>
          ))}
        </ul>
      ) : null}
      {props.paginationHTML ? (
        <nav
          aria-label="Pagination"
          dangerouslySetInnerHTML={{ __html: props.paginationHTML }}
        />
      ) : null}
    </>
  );
}
