import useBooks from "../../hooks/useBooks";
import BookCard from "./BookCard";

export default function BookCatalog() {
  const { books, loading, error } = useBooks();
  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p role="alert">Error: {error}</p>;
  }

  if (books.length === 0) {
    return <p>No books found.</p>;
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
