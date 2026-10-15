import { useEffect, useState } from "react";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4020/api";

export default function useReadingListCount() {
  const [bookshelfCount, setBookshelfCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchReadingList = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${BASE_URL}/reading-list`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch bookshelf: ${response.status}`);
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
          throw new Error("Invalid reading-list API response.");
        }

        setBookshelfCount(result.data.length);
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

    fetchReadingList();

    return () => controller.abort();
  }, []);

  return { bookshelfCount, loading, error };
}
