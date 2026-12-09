export type SiteChromeLink = {
  href: string;
  label: string;
  className?: string;
  target?: string;
  rel?: string;
  hreflang?: string;
  current?: boolean;
};

export type SiteChromeItem =
  | { kind: "text"; text: string }
  | { kind: "link"; link: SiteChromeLink }
  | { kind: "search"; action: string; label: string; submit: string };

export type SiteNavNode = {
  label: string;
  href?: string;
  openNew?: boolean;
  children?: SiteNavNode[];
};

export type SiteLanguageMenu = {
  label: string;
  active: string;
  options: SiteChromeLink[];
};

export type SiteHeaderProps = {
  className: string;
  announcement: SiteChromeItem[];
  utility: SiteChromeItem[];
  brandHref: string;
  brandHTML: string;
  main: SiteChromeItem[];
  language?: SiteLanguageMenu;
  navigation: SiteNavNode[];
};

function text(node: Element | null | undefined): string {
  return node?.textContent?.trim() ?? "";
}

function attr(node: Element | null | undefined, name: string): string {
  return node?.getAttribute(name) ?? "";
}

function readLink(node: Element): SiteChromeLink {
  return {
    href: attr(node, "href"),
    label: text(node),
    className: node.className || undefined,
    target: attr(node, "target") || undefined,
    rel: attr(node, "rel") || undefined,
    hreflang: attr(node, "hreflang") || undefined,
    current: node.getAttribute("aria-current") === "page",
  };
}

function readItems(row: Element): SiteChromeItem[] {
  return [...row.children].flatMap((child): SiteChromeItem[] => {
    if (child.classList.contains("site-brand") || child.classList.contains("language-menu")) return [];
    if (child.tagName === "SPAN") return [{ kind: "text", text: text(child) }];
    if (child.tagName === "FORM" && child.classList.contains("header-search")) {
      const form = child as HTMLFormElement;
      return [{
        kind: "search",
        action: attr(form, "action"),
        label: text(form.querySelector(".visually-hidden")) || form.querySelector("input")?.getAttribute("placeholder") || "Search",
        submit: text(form.querySelector("button")) || "Search",
      }];
    }
    if (child.tagName === "A") return [{ kind: "link", link: readLink(child) }];
    return [];
  });
}

function readNav(list: Element | null): SiteNavNode[] {
  if (!list) return [];
  return [...list.children].flatMap((item) => {
    if (!(item instanceof HTMLElement) || item.tagName !== "LI") return [];
    const group = item.querySelector<HTMLDetailsElement>(":scope > details.site-nav-group");
    if (group) {
      const overview = group.querySelector<HTMLAnchorElement>(":scope > a.site-nav-overview");
      return [{
        label: text(group.querySelector(":scope > summary")),
        href: overview?.getAttribute("href") ?? undefined,
        openNew: overview?.target === "_blank",
        children: readNav(group.querySelector(":scope > ul")),
      }];
    }
    const link = item.querySelector<HTMLAnchorElement>(":scope > a");
    if (link) {
      return [{ label: text(link), href: link.getAttribute("href") ?? undefined, openNew: link.target === "_blank" }];
    }
    return [{ label: text(item.querySelector(":scope > span") ?? item) }];
  });
}

export function readLanguageMenu(details: Element | null | undefined): SiteLanguageMenu | undefined {
  if (!details) return undefined;
  const options = [...details.querySelectorAll("nav a")].map(readLink);
  return {
    label: attr(details.querySelector("nav"), "aria-label") || "Language",
    active: text(details.querySelector("summary")),
    options,
  };
}

export function LanguageMenu({ menu, className }: { menu: SiteLanguageMenu; className?: string }) {
  return (
    <details className={className ?? "language-menu"}>
      <summary>{menu.active}</summary>
      <nav aria-label={menu.label}>
        {menu.options.map((option) => (
          <a
            key={option.href}
            href={option.href}
            hrefLang={option.hreflang}
            aria-current={option.current ? "page" : undefined}
          >
            {option.label}
          </a>
        ))}
      </nav>
    </details>
  );
}

export function ChromeItem({ item }: { item: SiteChromeItem }) {
  if (item.kind === "text") return <span>{item.text}</span>;
  if (item.kind === "search") {
    return (
      <form className="header-search" action={item.action} method="get" role="search">
        <label>
          <span className="visually-hidden">{item.label}</span>
          <input name="q" placeholder={item.label} />
        </label>
        <button>{item.submit}</button>
      </form>
    );
  }
  const { link } = item;
  return (
    <a href={link.href} className={link.className} target={link.target} rel={link.rel}>
      {link.label}
    </a>
  );
}

function NavNodes({ nodes }: { nodes: SiteNavNode[] }) {
  return (
    <ul>
      {nodes.map((node, index) => (
        <li key={`${node.label}-${index}`}>
          {node.children && node.children.length > 0 ? (
            <details className="site-nav-group">
              <summary>{node.label}</summary>
              {node.href ? (
                <a
                  className="site-nav-overview"
                  href={node.href}
                  aria-label={node.label}
                  title={node.label}
                  target={node.openNew ? "_blank" : undefined}
                  rel={node.openNew ? "noopener noreferrer" : undefined}
                >
                  <span aria-hidden="true">→</span>
                </a>
              ) : null}
              <NavNodes nodes={node.children} />
            </details>
          ) : node.href ? (
            <a href={node.href} target={node.openNew ? "_blank" : undefined} rel={node.openNew ? "noopener noreferrer" : undefined}>
              {node.label}
            </a>
          ) : (
            <span>{node.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function readSiteHeaderProps(root: HTMLElement): SiteHeaderProps {
  const header = root.matches("header.site-header") ? root : root.querySelector("header.site-header") ?? root;
  const mainRow = header.querySelector(".main-row");
  const brand = mainRow?.querySelector(".site-brand");
  return {
    className: header.className,
    announcement: [...header.querySelectorAll(".announcement-row")].flatMap((row) => readItems(row)),
    utility: [...header.querySelectorAll(".utility-row")].flatMap((row) => readItems(row)),
    brandHref: attr(brand, "href"),
    brandHTML: brand?.querySelector("strong")?.innerHTML ?? text(brand),
    main: mainRow ? readItems(mainRow) : [],
    language: readLanguageMenu(header.querySelector(".language-menu")),
    navigation: readNav(header.querySelector(".primary-navigation > ul")),
  };
}

export function SiteHeader({ wrap = true, ...props }: SiteHeaderProps & { wrap?: boolean }) {
  const body = (
    <>
      {props.announcement.length > 0 ? (
        <div className="site-header-row announcement-row">
          {props.announcement.map((item, index) => <ChromeItem key={`announcement-${index}`} item={item} />)}
        </div>
      ) : null}
      {props.utility.length > 0 ? (
        <div className="site-header-row utility-row">
          {props.utility.map((item, index) => <ChromeItem key={`utility-${index}`} item={item} />)}
        </div>
      ) : null}
      <div className="site-header-row main-row">
        <a className="site-brand" href={props.brandHref}>
          <strong dangerouslySetInnerHTML={{ __html: props.brandHTML }} />
        </a>
        {props.main.map((item, index) => <ChromeItem key={`main-${index}`} item={item} />)}
        {props.language ? <LanguageMenu menu={props.language} /> : null}
      </div>
      {props.navigation.length > 0 ? (
        <nav className="primary-navigation" aria-label="Primary">
          <NavNodes nodes={props.navigation} />
        </nav>
      ) : null}
    </>
  );
  return wrap ? <header className={props.className}>{body}</header> : body;
}
