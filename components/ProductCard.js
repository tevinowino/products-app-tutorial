import Image from "next/image";
import Link from "next/link";
import { formatKES } from "@/lib/products";

// A clickable summary of one product that leads to its details page.
export default function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:shadow-md"
    >
      <Image
        src={product.image}
        alt={product.name}
        width={600}
        height={600}
        className="aspect-square w-full object-cover"
      />
      <div className="space-y-1 p-3">
        <p className="text-xs uppercase tracking-wide text-gray-500">{product.category}</p>
        <h3 className="font-medium">{product.name}</h3>
        <p className="font-bold text-green-600">{formatKES(product.price)}</p>
        {product.stock === 0 && <p className="text-sm font-medium text-red-600">Out of stock</p>}
      </div>
    </Link>
  );
}
