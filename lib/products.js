// Helper functions for reading our product data.
// We import the JSON file directly. No API yet, that comes in Week 3!
import products from "@/data/products.json";

// Returns all 30 products
export function getAllProducts() {
  return products;
}

// Returns ONE product whose slug matches, or undefined if there is no match
// Example: getProductBySlug("jbl-flip-6-speaker")
export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

// Returns the list of unique categories, e.g. ["Phones", "Laptops", ...]
export function getCategories() {
  return [...new Set(products.map((product) => product.category))];
}

// Formats a number as Kenyan shillings: 52999 -> "KES 52,999"
export function formatKES(amount) {
  return "KES " + amount.toLocaleString("en-KE");
}
