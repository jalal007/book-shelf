import { useEffect, useMemo, useState } from "react";
import BookCatalog from "../components/books/BookCatalog";
import BookFilters from "../components/books/BookFilters";
import BookSorting from "../components/books/BookSorting";
import HeroSection from "../components/books/HeroSection";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import useBooks from "../hooks/useBooks";
import useSearch from "../hooks/useSearch";

export default function HomePage({ setRoute }) {
  const [search, setSearch] = useState();
  const debouncedSearch = useSearch(search, 400);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("newest");
  const { books, loading, error } = useBooks(
    debouncedSearch,
    selectedGenre,
    minRating,
  );
  const { books: allBooks } = useBooks();
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGenres() {
      try {
        setGenreError("");

        const response = await fetch("http://localhost:4020/api/genres", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch genres.");
        }

        const result = await response.json();

        if (!Array.isArray(result?.data)) {
          throw new Error("Invalid genres response.");
        }

        setGenres(result.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setGenreError(err.message);
        }
      }
    }

    fetchGenres();

    return () => controller.abort();
  }, []);

  const sortedBooks = useMemo(() => {
    const result = [...books];

    switch (sortBy) {
      case "oldest":
        result.sort(
          (a, b) => Number(a.publishedYear) - Number(b.publishedYear),
        );
        break;

      case "rating":
        result.sort((a, b) => Number(b.rating) - Number(a.rating));
        break;

      case "newest":
      default:
        result.sort(
          (a, b) => Number(b.publishedYear) - Number(a.publishedYear),
        );
        break;
    }

    return result;
  }, [books, sortBy]);

  const handleResetAll = () => {
    setSearch("");
    setSelectedGenre("");
    setMinRating(0);
    setSortBy("newest");
  };

  return (
    <>
      <Header setRoute={setRoute} search={search} setSearch={setSearch} />

      <HeroSection books={allBooks} setRoute={setRoute} />

      <main
        id="books-catalog"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full scroll-mt-20"
      >
        <div className="lg:hidden mb-6">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-mono-code font-bold text-neutral-400 uppercase tracking-wider">
              Filter by Genre
            </span>
            <button
              id="btn-toggle-mobile-filters"
              type="button"
              className="text-xs font-mono-code font-bold text-[#0077BC] hover:text-white flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-neutral-900 border border-neutral-800 cursor-pointer transition-colors"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <polygon
                  points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"
                  strokeWidth="2.5"
                />
              </svg>
              <span id="mobile-filter-btn-text">Filters & Rating</span>
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              data-genre="all"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-[#0077BC] text-white border-[#0077BC] min-h-[40px]"
            >
              All (50)
            </button>
            <button
              data-genre="Tech"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              Tech
            </button>
            <button
              data-genre="Productivity"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              Productivity
            </button>
            <button
              data-genre="Sci-Fi"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              Sci-Fi
            </button>
            <button
              data-genre="History"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              History
            </button>
            <button
              data-genre="Business"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              Business
            </button>
            <button
              data-genre="Psychology"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              Psychology
            </button>
            <button
              data-genre="Philosophy"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              Philosophy
            </button>
            <button
              data-genre="Fiction"
              className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]"
            >
              Fiction
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <BookFilters
            genres={genres}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            minRating={minRating}
            onRatingChange={setMinRating}
            handleResetAll={handleResetAll}
          />

          <section className="flex-1 w-full">
            <BookSorting
              books={books}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            <BookCatalog
              books={sortedBooks}
              loading={loading}
              error={error}
              handleResetAll={handleResetAll}
            />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
