import { useEffect, useState } from "react";

export default function useSearch(value, delay = 400) {
  const [searchTerm, setSearchTerm] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setSearchTerm(value);
    }, delay);

    return () => clearTimeout(timerId);
  }, [value, delay]);

  return searchTerm;
}
