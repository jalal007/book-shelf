import { createContext, useContext } from "react";

const ReadingListContext = createContext(null);

export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error("useReadingList must be used inside ReadingListProvider.");
  }

  return context;
}

export default ReadingListContext;
