import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import OnlineOrdering from "@/components/OnlineOrdering";
import Reservations from "@/components/Reservations";
import Gallery from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";
import Blog from "@/components/Blog";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingCart from "@/components/FloatingCart";
import PromoCodeBanner from "@/components/PromoCodeBanner";
import CartFlyAnimation from "@/components/CartFlyAnimation";
import { CartProvider } from "@/contexts/CartContext";

const Index = () => {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <div className="sticky top-0 z-50">
          <PromoCodeBanner />
          <Navigation />
        </div>
        <main>
          <Hero />
          <Menu />
          <OnlineOrdering />
          <Reservations />
          <Gallery />
          <Newsletter />
          <Blog />
          <About />
          <Contact />
        </main>
        <Footer />
        <FloatingCart />
        <CartFlyAnimation />
      </div>
    </CartProvider>
  );
};

export default Index;
