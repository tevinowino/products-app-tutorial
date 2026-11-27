// This file is the PRODUCT DETAILS page. Its URL is "/products/<slug>".
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatKES, getProductBySlug } from "@/lib/products";

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div>
      <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-green-600">
        &larr; Back to products
      </Link>

      <article className="mt-4 grid gap-8 rounded-lg border border-gray-200 bg-white p-6 md:grid-cols-2">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          loading="eager"
          className="w-full rounded-lg"
        />
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-wide text-gray-500">{product.brand}</p>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-2xl font-bold text-green-600">{formatKES(product.price)}</p>
          <p className="text-sm text-gray-600">Rating: {product.rating} / 5</p>
          {product.stock > 0 ? (
            <p className="text-sm text-gray-600">{product.stock} in stock</p>
          ) : (
            <p className="text-sm font-medium text-red-600">Out of stock</p>
          )}
          <p className="leading-relaxed text-gray-700">{product.description}</p>
        </div>
      </article>
    </div>
  );
}
