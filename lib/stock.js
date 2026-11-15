// Stock helpers shared by the shop pages and the admin.
export const LOW_STOCK = 3;

// "in" | "low" | "out". If stock is not tracked (null), the in-stock flag decides.
export function stockState(p) {
  if (p.stock === null || p.stock === undefined) return p.inStock ? "in" : "out";
  if (p.stock <= 0) return "out";
  if (p.stock <= LOW_STOCK) return "low";
  return "in";
}

export function stockLabel(p) {
  const s = stockState(p);
  if (s === "out") return "Out of stock";
  if (s === "low") return `Only ${p.stock} left`;
  if (p.stock !== null && p.stock !== undefined) return `In stock (${p.stock} available)`;
  return "In stock";
}
