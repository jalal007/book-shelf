import { useEffect, useState } from "react";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4020/api";

export default function useBooks(search = "", genre = "", minRating = 0) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (genre) {
          params.set("genre", genre);
        }

        if (Number(minRating) > 0) {
          params.set("minRating", String(minRating));
        }

        const queryString = params.toString();
        const url = `${BASE_URL}/books${queryString ? `?${queryString}` : ""}`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch books: ${response.status}`);
        }

        const result = await response.json();

        if (!Array.isArray(result?.data)) {
          throw new Error("Invalid API response: expected a books array.");
        }

        setBooks(result.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
          setBooks([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [search, genre, minRating]);

  return { books, loading, error };
}
