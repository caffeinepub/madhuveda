import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import NewsletterSection from "./components/NewsletterSection";
import PrinciplesSection from "./components/PrinciplesSection";
import ProductsSection from "./components/ProductsSection";
import StorySection from "./components/StorySection";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <HeroSection />
          <PrinciplesSection />
          <ProductsSection />
          <StorySection />
          <NewsletterSection />
        </main>
        <Footer />
      </div>
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
