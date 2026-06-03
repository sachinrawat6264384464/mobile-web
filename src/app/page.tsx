import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Brands } from "@/components/sections/Brands";
import { Products } from "@/components/sections/Products";
import { Categories } from "@/components/sections/Categories";
import { Offers } from "@/components/sections/Offers";
import { FlashSale } from "@/components/sections/FlashSale";
import { WhyUs } from "@/components/sections/WhyUs";
import { Reviews } from "@/components/sections/Reviews";
import { AppDownload } from "@/components/sections/AppDownload";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Newsletter } from "@/components/sections/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { CartSidebar } from "@/components/layout/CartSidebar";
import { QuickViewModal } from "@/components/layout/QuickViewModal";
import { CompareDrawer } from "@/components/layout/CompareDrawer";
import { SupportWidget } from "@/components/layout/SupportWidget";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import { ToastContainer } from "@/components/layout/ToastContainer";

export default function Home() {
  return (
    <>
      {/* Sticky Header Navigation */}
      <Navbar />
      
      {/* Page Content Sections */}
      <main className="relative">
        <Hero />
        <Brands />
        <Products />
        <Categories />
        <Offers />
        <FlashSale />
        <WhyUs />
        <Reviews />
        <AppDownload />
        <FAQ />
        <Contact />
        <Newsletter />
      </main>
      
      {/* Sitemap and contact details */}
      <Footer />

      {/* Floating State Overlay Elements */}
      <CartSidebar />
      <QuickViewModal />
      <CompareDrawer />
      <SupportWidget />
      <WhatsAppWidget />
      <ToastContainer />
    </>
  );
}
