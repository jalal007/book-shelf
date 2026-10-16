import { useEffect, useState } from "react";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4020/api";

export default function useBooks(search = "") {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        const query = search.trim();

        if (query) {
          params.set("search", query);
        }

        const queryString = params.toString();
        const url = queryString
          ? `${BASE_URL}/books?${queryString}`
          : `${BASE_URL}/books`;

        const response = await fetch(url, {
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
    }

    fetchBooks();

    return () => controller.abort();
  }, [search]);

  return { books, loading, error };
}
