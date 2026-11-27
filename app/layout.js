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
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer className="footer">NairobiTech Store, a GOMYCODE class project</footer>
      </body>
    </html>
  );
}
