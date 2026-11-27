import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "NairobiTech Store",
  description: "Phones, laptops and gadgets delivered across Nairobi",
};

// The layout wraps EVERY page. Whatever page you are on is passed in as `children`.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-gray-50 text-gray-900 antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          NairobiTech Store, a GOMYCODE class project
        </footer>
      </body>
    </html>
  );
}
