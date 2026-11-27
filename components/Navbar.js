// EXAMPLE COMPONENT (already done for you)
// Notice: we use <Link> from next/link, NOT <a>, to move between pages.
// <Link> changes the page without a full browser reload.
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold">
          Nairobi<span className="text-green-600">Tech</span>
        </Link>
        <nav className="flex gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <Link href="/products" className="hover:text-green-600">Products</Link>
          {/* TODO (Task 6): add an About link once you create app/about/page.js */}
        </nav>
      </div>
    </header>
  );
}
