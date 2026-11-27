// This file is the HOME page. Its URL is "/".
// In Next.js the FOLDER a page.js lives in decides its URL.
//   app/page.js                -> /
//   app/products/page.js       -> /products
//   app/products/[slug]/page.js -> /products/anything-here
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { getAllProducts } from "@/lib/products";

export default function HomePage() {
  const products = getAllProducts();
  const featured = products.filter((product) => product.featured);

  return (
    <div className="space-y-10">
      <section className="rounded-lg border border-gray-200 bg-white px-6 py-12 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">Gadgets delivered across Nairobi</h1>
        <p className="mt-3 text-gray-600">
          {products.length} products, same-day delivery in the CBD.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-md bg-green-600 px-5 py-2.5 font-medium text-white hover:bg-green-700"
        >
          Shop all products
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Featured</h2>
        <ProductGrid products={featured} />
      </section>
    </div>
  );
}
