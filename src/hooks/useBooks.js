import { useState, useEffect } from "react";
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4020/api";
const useBooks = () => {
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    genre: "",
    rating: "",
    publishedYear: "",
    description: "",
    coverImage: "",
    price: "",
  });

  const [loading, setLoading] = useState({
    state: false,
    message: "",
  });

  const [error, setError] = useState(null);

  const fetchBookData = async (search, genre) => {
    try {
      setLoading({
        ...loading,
        state: true,
        message: "Fetching Book Data",
      });

      const response = await fetch(`${BASE_URL}`);
      if (!response.ok) {
        const errorMessage = `Fetching Book Data Failed ${response.status}`;
        throw new Error(errorMessage);
      }

      const data = await response.json();

      const updatebookData = {
        ...bookData,
        title: data?.title,
        author: data?.author,
        genre: data?.genre,
        rating: data?.rating,
        publishedYear: data?.publishedYear,
        description: data?.description,
        coverImage: data?.coverImage,
        price: data?.price,
      };
      setBookData(updatebookData);
    } catch (err) {
      setError(err);
    } finally {
      setLoading({
        ...loading,
        state: false,
        message: "",
      });
    }
  };

  useEffect(() => {
    fetchBookData(search, genre);
  }, []);

  return {
    bookData,
    loading,
    error,
  };
};

export default useBooks;
