import { useEffect, useState } from "react";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4020/api";

const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${BASE_URL}/books`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch books: ${response.status}`);
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
          throw new Error(
            "Invalid API response: expected data.data to be an array.",
          );
        }

        setBooks(result.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBooks();

    return () => controller.abort();
  }, []);

  return {
    books,
    loading,
    error,
  };
};

export default useBooks;
