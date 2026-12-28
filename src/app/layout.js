import { Suspense } from "react";
import { Exo } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import ServiceHighlights from "@/components/layout/ServiceHighlights";
import Footer from "@/components/layout/Footer";
import StoreProvider from "@/context/StoreContext";
import StoreLoader from "@/context/StoreLoader";
import { getMenuCategories } from "@/services/catalog";

config.autoAddCss = false;

const exo = Exo({ subsets: ["latin"], variable: "--font-exo" });

export const metadata = {
  title: { default: "FreshCart", template: "%s | FreshCart" },
  description:
    "Shop electronics and fashion from the best brands at competitive prices.",
};

export default async function RootLayout({ children }) {
  const categories = await getMenuCategories();

  return (
    <html lang="en" className={exo.variable}>
      <body className="bg-white text-gray-900">
        <StoreProvider>
          <Suspense>
            <StoreLoader />
          </Suspense>
          <TopBar />
          <Header categories={categories} />
          <main>{children}</main>
          <ServiceHighlights />
          <Footer categories={categories} />
        </StoreProvider>
      </body>
    </html>
  );
}
