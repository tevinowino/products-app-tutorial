// This file is the PRODUCTS page. Its URL is "/products".
import ProductGrid from "@/components/ProductGrid";
import { getAllProducts } from "@/lib/products";

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <section>
      <h1 className="text-2xl font-bold">All products</h1>
      <p className="mb-6 mt-1 text-gray-600">{products.length} products</p>
      <ProductGrid products={products} />
    </section>
  );
}
