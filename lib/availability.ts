import type { Availability, Product } from "./catalog";
import type { Variant } from "./variants";

export const availabilityColor: Record<Availability, string> = {
  "in-stock": "var(--orange)",
  "on-request": "#6f6f6f",
  "out-of-stock": "#6f6f6f",
  "check-availability": "var(--orange)",
};

export const availabilityLabel = {
  "in-stock": "inStock",
  "on-request": "onRequest",
  "out-of-stock": "outOfStock",
  "check-availability": "checkAvailability",
} as const;

export function productAvailability(product: Product, variant?: Variant): Availability {
  if (product.availability === "out-of-stock") return "out-of-stock";
  if (variant?.availability) return variant.availability;
  if (variant && product.brand === "Samsung") return variant.inStock ? "in-stock" : "on-request";
  return product.availability;
}
