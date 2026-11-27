// This file is the HOME page. Its URL is "/".
// In Next.js the FOLDER a page.js lives in decides its URL.
//   app/page.js                -> /
//   app/products/page.js       -> /products
//   app/products/[slug]/page.js -> /products/anything-here
import Link from "next/link";
import { getAllProducts } from "@/lib/products";

export default function HomePage() {
  const products = getAllProducts();
  const featured = products.filter((product) => product.featured);

  return (
    <section>
      <div className="hero">
        <h1>Gadgets delivered across Nairobi</h1>
        <p>{products.length} products, same-day delivery in the CBD.</p>
        <Link href="/products" className="button">Shop all products</Link>
      </div>

      <h2>Featured</h2>
      {/* TODO (Task 2): once you have built ProductCard, show the featured products here */}
      <ul>
        {featured.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </section>
  );
}
