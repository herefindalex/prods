import { readStored, store } from "./rfqStorage";

export function AddToRFQ({ productID, partNumber }: { productID: string; partNumber: string }) {
  const add = () => {
    const stored = readStored();
    if (!stored.some((item) => item.product_id === productID)) {
      stored.push({ kind: "catalog", product_id: productID, part_number: partNumber });
    }
    store(stored);
    window.location.assign(`/rfq?product_id=${encodeURIComponent(productID)}`);
  };
  return <button onClick={add}>Add to RFQ list</button>;
}
