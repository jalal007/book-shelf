import BookCard from "./BookCard";

export default function BookCatalog({ books = [], loading, error }) {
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
      <p className="py-10 text-center text-gray-500">
        No books found. Try another search.
      </p>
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
