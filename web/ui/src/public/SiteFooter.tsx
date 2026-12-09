import { LanguageMenu, readLanguageMenu, type SiteChromeLink, type SiteLanguageMenu } from "./SiteHeader";

export type SiteFooterItem = { kind: "link"; link: SiteChromeLink } | { kind: "text"; text: string };

export type SiteFooterSection = {
  heading: string;
  collapsible: boolean;
  items: SiteFooterItem[];
};

export type SiteFooterProps = {
  className: string;
  brandHTML: string;
  sections: SiteFooterSection[];
  social: SiteChromeLink[];
  legal: SiteChromeLink[];
  language?: SiteLanguageMenu;
  companyHTML: string;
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

function readItems(list: Element | null): SiteFooterItem[] {
  if (!list) return [];
  return [...list.children].flatMap((item): SiteFooterItem[] => {
    const link = item.querySelector("a");
    if (link) return [{ kind: "link" as const, link: readLink(link) }];
    const span = item.querySelector("span");
    return [{ kind: "text" as const, text: text(span ?? item) }];
  });
}

function FooterItems({ items }: { items: SiteFooterItem[] }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={`${item.kind}-${index}`}>
          {item.kind === "link" ? (
            <a href={item.link.href} target={item.link.target} rel={item.link.rel}>
              {item.link.label}
            </a>
          ) : (
            <span>{item.text}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function readSiteFooterProps(root: HTMLElement): SiteFooterProps {
  const footer = root.matches("footer.site-footer") ? root : root.querySelector("footer.site-footer") ?? root;
  const brand = footer.querySelector(".footer-brand");
  const sections = [...footer.querySelectorAll(".footer-section")].map((section) => {
    const collapsible = section.tagName === "DETAILS";
    return {
      heading: text(collapsible ? section.querySelector("summary") : section.querySelector("h2")),
      collapsible,
      items: readItems(section.querySelector("ul")),
    };
  });
  return {
    className: footer.className,
    brandHTML: brand?.innerHTML ?? "",
    sections,
    social: [...(footer.querySelectorAll(".footer-social a") ?? [])].map(readLink),
    legal: [...(footer.querySelectorAll(".footer-legal a") ?? [])].map(readLink),
    language: readLanguageMenu(footer.querySelector(".footer-language")),
    companyHTML: footer.querySelector(".footer-company")?.innerHTML ?? "",
  };
}

export function SiteFooter({ wrap = true, ...props }: SiteFooterProps & { wrap?: boolean }) {
  const body = (
    <>
      {props.brandHTML || props.sections.length > 0 ? (
        <div className="footer-grid">
          {props.brandHTML ? (
            <section className="footer-brand" dangerouslySetInnerHTML={{ __html: props.brandHTML }} />
          ) : null}
          {props.sections.map((section, index) =>
            section.collapsible ? (
              <details key={`section-${index}`} className="footer-section footer-section-collapsible" open>
                <summary>{section.heading}</summary>
                <FooterItems items={section.items} />
              </details>
            ) : (
              <section key={`section-${index}`} className="footer-section">
                <h2>{section.heading}</h2>
                <FooterItems items={section.items} />
              </section>
            ),
          )}
        </div>
      ) : null}
      {props.social.length > 0 ? (
        <nav className="footer-social" aria-label="Social">
          {props.social.map((link) => (
            <a key={link.href} href={link.href} target={link.target ?? "_blank"} rel={link.rel ?? "noopener noreferrer"}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
      {props.legal.length > 0 ? (
        <nav className="footer-legal" aria-label="Legal">
          {props.legal.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
      {props.language ? <LanguageMenu menu={props.language} className="language-menu footer-language" /> : null}
      {props.companyHTML ? (
        <div className="footer-company" dangerouslySetInnerHTML={{ __html: props.companyHTML }} />
      ) : null}
    </>
  );
  return wrap ? <footer className={props.className}>{body}</footer> : body;
}
