import BookCard from "./BookCard";

export default function BookCatalog({
  books = [],
  loading,
  error,
  handleResetAll,
}) {
  if (loading) {
    return (
      <p className="py-10 text-center" role="status">
        Searching books...
      </p>
    );
  }

  if (error) {
    return (
      <p className="py-10 text-center text-red-600" role="alert">
        Unable to load books: {error}
      </p>
    );
  }

  if (books.length === 0) {
    return (
      <div className="bg-[#111111] rounded-2xl border border-neutral-800 p-8 sm:p-12 text-center space-y-3">
        <div className="max-w-md mx-auto space-y-1">
          <img
            src="assets/images/not-found.svg"
            alt="No Projects Found"
            class="w-36 sm:w-48 h-auto mx-auto opacity-90"
          />
          <h3 className="text-2xl font-bold text-white tracking-tight mb-4">
            Not Found
          </h3>
          <p className="text-xs text-zinc-400">
            No books matched your search query or filter criteria.
          </p>
        </div>
        <div className="pt-2 flex items-center justify-center gap-2">
          <button
            onClick={handleResetAll}
            className="cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-bold bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
          >
            Clear Search & Filters
          </button>
        </div>
      </div>
    );
  }
  return (
    <div
      id="books-grid"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
