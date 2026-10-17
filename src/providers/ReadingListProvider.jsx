import { useEffect, useReducer, useState } from "react";

import ReadingListContext from "../context/ReadingListContext";
import readingListReducer from "../reducers/readingListReducer";

import {
  getReadingList,
  addBookToShelf,
  removeBookFromShelf,
  updateReadingProgress,
} from "../api/readingListService";

export default function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, []);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingBookIds, setPendingBookIds] = useState([]);

  async function refreshReadingList() {
    const data = await getReadingList();

    dispatch({
      type: "SET_READING_LIST",
      payload: data,
    });
  }

  useEffect(() => {
    let active = true;

    async function loadReadingList() {
      try {
        setError(null);
        const data = await getReadingList();

        if (active) {
          dispatch({
            type: "SET_READING_LIST",
            payload: data,
          });
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadReadingList();

    return () => {
      active = false;
    };
  }, []);

  function isBookOnShelf(bookId) {
    return readingList.some((item) => Number(item.bookId) === Number(bookId));
  }

  async function addToShelf(bookId) {
    if (isBookOnShelf(bookId)) return;

    setPendingBookIds((ids) => [...ids, bookId]);

    try {
      setError(null);
      await addBookToShelf(bookId);
      await refreshReadingList();
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setPendingBookIds((ids) => ids.filter((id) => id !== bookId));
    }
  }

  async function removeFromShelf(bookId) {
    const entry = readingList.find(
      (item) => Number(item.bookId) === Number(bookId),
    );

    if (!entry) return;

    setPendingBookIds((ids) => [...ids, bookId]);

    try {
      setError(null);
      await removeBookFromShelf(entry.id);
      await refreshReadingList();
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setPendingBookIds((ids) => ids.filter((id) => id !== bookId));
    }
  }

  const updateProgress = async (readingListId, progress) => {
    await updateReadingProgress(readingListId, progress);

    dispatch({
      type: "UPDATE_PROGRESS",
      payload: {
        id: readingListId,
        progress: Number(progress),
      },
    });
  };

  const value = {
    readingList,
    shelfCount: readingList.length,
    loading,
    error,
    pendingBookIds,
    isBookOnShelf,
    addToShelf,
    removeFromShelf,
    updateProgress,
  };

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  );
}
