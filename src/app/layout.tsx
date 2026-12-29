import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "react-loading-skeleton/dist/skeleton.css";
import "./globals.css";

export const metadata = {
  title: { default: "Vercel Store", template: "%s · Vercel Store" },
  description: "Apparel, desk essentials and accessories from Vercel.",
  openGraph: {
    title: "Vercel Store",
    description: "Explore the Vercel collection.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="has-[dialog:modal]:overflow-hidden">
      <body>
        <Header />
        <main className="min-h-[75vh] pb-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
