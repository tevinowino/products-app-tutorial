# NairobiTech Store: Next.js Routing Starter

A small electronics shop with 30 products. You will display them using components, then use Next.js routing to give each product its own page.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What is already here

| File | What it does |
| --- | --- |
| `data/products.json` | 30 products (id, slug, name, brand, category, price, description, image, rating, stock, featured) |
| `lib/products.js` | Helpers: `getAllProducts()`, `getProductBySlug(slug)`, `getCategories()`, `formatKES(amount)` |
| `components/Navbar.js` | Example component, uses `<Link>` |
| `app/layout.js` | Wraps every page with the Navbar and footer |
| `app/page.js` | Home page (`/`) |
| `app/globals.css` | Loads Tailwind CSS. Style elements with Tailwind utility classes |
| `public/products/` | One image per product (`product.image` gives the path) |

## How routing works in the App Router

The folder a `page.js` sits in decides its URL:

```
app/page.js                    ->  /
app/products/page.js           ->  /products
app/products/[slug]/page.js    ->  /products/jbl-flip-6-speaker
```

Square brackets mean a **dynamic segment**: one file handles every product. You read the value from `params`:

```js
export default async function Page({ params }) {
  const { slug } = await params; // in Next.js 15 and 16, params is a Promise
}
```

## Tasks

### Task 1: ProductCard component
Create `components/ProductCard.js`. It receives one `product` as a prop and shows the image, category, name and price (use `formatKES`). If `product.stock === 0`, show "Out of stock". Wrap the whole card in a `<Link>` to `/products/{product.slug}`.

### Task 2: Use it on the Home page
In `app/page.js`, replace the `<ul>` with a `<div className="grid">` of `ProductCard`s for the featured products.

### Task 3: The Products page
Create `app/products/page.js` (URL: `/products`) that shows all 30 products in a grid using your `ProductCard`.

### Task 4: The Product details page (dynamic route)
Create `app/products/[slug]/page.js`. Read the slug from `params`, find the product with `getProductBySlug`, and show the image, name, brand, price, rating, stock, description and a "Back to products" link. Use the `.details` class.

### Task 5: Handle products that do not exist
Visit `/products/banana`. Fix it: call `notFound()` from `next/navigation` when there is no product, and create `app/not-found.js` with a friendly message and a link home.

### Task 6: About page
Create `app/about/page.js` and add an About link to the Navbar.

## Stretch goals
1. **Category pages:** `app/category/[name]/page.js` showing only that category (watch out for "Smart Home": use `encodeURIComponent` / `decodeURIComponent`).
2. **Related products:** on the details page, show 3 other products from the same category.
3. **Page titles:** add `generateMetadata` to the details page so the browser tab shows the product name.
4. **Pre-render every product:** add `generateStaticParams` to the details page, run `npm run build` and look at the output.
5. **Sort and filter:** read `searchParams` on `/products` to support `/products?sort=price-asc` and `/products?category=Audio`.
