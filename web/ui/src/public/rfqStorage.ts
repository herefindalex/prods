export type StoredItem = {
  kind: "catalog";
  product_id: string;
  part_number: string;
};

const storageKey = "prods-rfq";

export function readStored(): StoredItem[] {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? "[]") as unknown;
    if (!Array.isArray(value)) return [];
    const seen = new Set<string>();
    return value.filter((item): item is StoredItem => {
      if (!item || typeof item !== "object") return false;
      const candidate = item as Partial<StoredItem>;
      if (
        candidate.kind !== "catalog" ||
        typeof candidate.product_id !== "string" ||
        typeof candidate.part_number !== "string" ||
        seen.has(candidate.product_id)
      ) return false;
      seen.add(candidate.product_id);
      return true;
    });
  } catch {
    return [];
  }
}

export function store(items: StoredItem[]): void {
  localStorage.setItem(storageKey, JSON.stringify(items));
}
