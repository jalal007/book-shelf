import BookFilters from "./components/BookFilters";
import FeaturedBook from "./components/FeaturedBook";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";

export default function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <main
        id="books-catalog"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full scroll-mt-20"
      >
        <BookFilters />
        <FeaturedBook />
      </main>
      <Footer />
    </>
  );
}
