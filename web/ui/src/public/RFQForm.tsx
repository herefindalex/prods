export type RFQProduct = {
  id: string;
  partNumber: string;
  name: string;
};

export type RFQFormProps = {
  action: string;
  csrf: string;
  submissionKey: string;
  title: string;
  lead: string;
  error: string;
  kind: "catalog" | "requested";
  products: RFQProduct[];
  rawQuery: string;
  requested: string;
  name: string;
  email: string;
  quantity: string;
  notes: string;
  labels: {
    requestQuote: string;
    needHeading: string;
    contactHeading: string;
    catalogProduct: string;
    requestedPart: string;
    originalSearch: string;
    name: string;
    email: string;
    quantity: string;
    notes: string;
    submit: string;
    footnote: string;
  };
};

function text(node: Element | null | undefined): string {
  return node?.textContent?.trim() ?? "";
}

function field(root: HTMLElement, name: string): HTMLInputElement | HTMLTextAreaElement | null {
  return root.querySelector(`[name="${CSS.escape(name)}"]`);
}

function fieldValue(root: HTMLElement, name: string): string {
  return field(root, name)?.value ?? "";
}

function fieldLabel(root: HTMLElement, name: string): string {
  const control = field(root, name);
  const span = control?.closest("label")?.querySelector("span");
  return text(span);
}

function attr(root: HTMLElement, key: string): string {
  return root.dataset[key] ?? "";
}

function readProducts(root: HTMLElement): RFQProduct[] {
  const marked = [...root.querySelectorAll<HTMLElement>("[data-rfq-product-id]")];
  if (marked.length > 0) {
    return marked.flatMap((node) => {
      const id = node.dataset.rfqProductId;
      if (!id) return [];
      return [{ id, partNumber: node.dataset.partNumber ?? "", name: node.dataset.name ?? "" }];
    });
  }
  return [...root.querySelectorAll(".rfq-products li")].flatMap((item) => {
    const id = item.querySelector<HTMLInputElement>('[name="product_id"]')?.value.trim();
    if (!id) return [];
    const partNumber = text(item.querySelector("strong"));
    const name = text(item).replace(partNumber, "").replace(/^[—\-\s]+/, "");
    return [{ id, partNumber, name }];
  });
}

export function readRFQFormProps(root: HTMLElement): RFQFormProps {
  const form = root.querySelector("form");
  const products = readProducts(root);
  const kindValue = fieldValue(root, "kind") || attr(root, "kind");
  return {
    action: attr(root, "action") || form?.getAttribute("action") || "",
    csrf: attr(root, "csrf") || fieldValue(root, "csrf_token"),
    submissionKey: attr(root, "submissionKey") || fieldValue(root, "submission_key"),
    title: attr(root, "title") || text(root.querySelector("h1")),
    lead: attr(root, "lead") || text(root.querySelector(".rfq-lead")),
    error: attr(root, "error") || text(root.querySelector(".error")),
    kind: kindValue === "catalog" || products.length > 0 ? "catalog" : "requested",
    products,
    rawQuery: attr(root, "rawQuery") || fieldValue(root, "raw_query"),
    requested: attr(root, "requested") || fieldValue(root, "requested"),
    name: attr(root, "name") || fieldValue(root, "name"),
    email: attr(root, "email") || fieldValue(root, "email"),
    quantity: attr(root, "quantity") || fieldValue(root, "quantity"),
    notes: attr(root, "notes") || fieldValue(root, "notes"),
    labels: {
      requestQuote: attr(root, "requestQuote") || text(root.querySelector(".eyebrow")) || "Request a quote",
      needHeading: attr(root, "needHeading") || text(root.querySelector("#rfq-need-heading")) || "What you need",
      contactHeading: attr(root, "contactHeading") || text(root.querySelector("#rfq-contact-heading")) || "How to reach you",
      catalogProduct: attr(root, "catalogProduct") || "Catalog product",
      requestedPart: attr(root, "requestedPart") || fieldLabel(root, "requested") || "Requested part",
      originalSearch: attr(root, "originalSearch") || "Original search",
      name: attr(root, "nameLabel") || fieldLabel(root, "name") || "Name",
      email: attr(root, "emailLabel") || fieldLabel(root, "email") || "Email",
      quantity: attr(root, "quantityLabel") || fieldLabel(root, "quantity") || "Quantity (optional)",
      notes: attr(root, "notesLabel") || fieldLabel(root, "notes") || "Notes",
      submit: attr(root, "submitLabel") || text(root.querySelector('button[type="submit"]')) || "Submit RFQ",
      footnote: attr(root, "footnote") || text(root.querySelector(".rfq-footnote")),
    },
  };
}

export function RFQForm({
  action, csrf, submissionKey, title, lead, error, kind, products,
  rawQuery, requested, name, email, quantity, notes, labels, wrap = true,
}: RFQFormProps & { wrap?: boolean }) {
  const body = (
    <>
      <header className="rfq-intro">
        <p className="eyebrow">{labels.requestQuote}</p>
        <h1>{title}</h1>
        {lead ? <p className="rfq-lead">{lead}</p> : null}
      </header>
      {error ? <p className="error" role="alert">{error}</p> : null}
      <form className="rfq-form" method="post" action={action}>
        <input type="hidden" name="csrf_token" value={csrf} />
        <input type="hidden" name="submission_key" value={submissionKey} />
        <section className="rfq-panel" aria-labelledby="rfq-need-heading">
          <h2 id="rfq-need-heading">{labels.needHeading}</h2>
          {kind === "catalog" ? (
            <>
              <input type="hidden" name="kind" value="catalog" />
              <fieldset className="rfq-products">
                <legend>{labels.catalogProduct}</legend>
                <ul>
                  {products.map((product) => (
                    <li key={product.id}>
                      <input type="hidden" name="product_id" value={product.id} />
                      <strong>{product.partNumber}</strong>
                      {product.name ? ` — ${product.name}` : null}
                    </li>
                  ))}
                </ul>
              </fieldset>
            </>
          ) : (
            <>
              <input type="hidden" name="kind" value="requested" />
              <input type="hidden" name="raw_query" value={rawQuery} />
              <label className="rfq-field">
                <span>{labels.requestedPart}</span>
                <input name="requested" defaultValue={requested} required autoComplete="off" />
              </label>
              {rawQuery ? <p className="rfq-search-hint">{labels.originalSearch}: <code>{rawQuery}</code></p> : null}
            </>
          )}
          <label className="rfq-field">
            <span>{labels.quantity}</span>
            <input name="quantity" defaultValue={quantity} inputMode="numeric" />
          </label>
        </section>
        <section className="rfq-panel" aria-labelledby="rfq-contact-heading">
          <h2 id="rfq-contact-heading">{labels.contactHeading}</h2>
          <div className="rfq-fields-2">
            <label className="rfq-field">
              <span>{labels.name}</span>
              <input name="name" defaultValue={name} required autoComplete="name" />
            </label>
            <label className="rfq-field">
              <span>{labels.email}</span>
              <input name="email" type="email" defaultValue={email} required autoComplete="email" />
            </label>
          </div>
          <label className="rfq-field">
            <span>{labels.notes}</span>
            <textarea name="notes" rows={5} defaultValue={notes} />
          </label>
        </section>
        <div className="rfq-actions">
          <button type="submit">{labels.submit}</button>
          {labels.footnote ? <p className="rfq-footnote">{labels.footnote}</p> : null}
        </div>
      </form>
    </>
  );
  return wrap ? <article className="rfq-page">{body}</article> : body;
}
