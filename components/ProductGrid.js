import ProductCard from "@/components/ProductCard";

// Lays out products as cards: 2 columns on phones, up to 4 on wide screens.
export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
