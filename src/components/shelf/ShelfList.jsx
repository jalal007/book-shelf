import { useReadingList } from "../../context/ReadingListContext";
import ShelfItem from "./ShelfItem";
export default function ShelfList() {
  const { readingList, loading, error, updateProgress, removeFromShelf } =
    useReadingList();
  if (loading) return <p>Loading your shelf...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (readingList.length === 0) {
    return (
      <p className="py-10 text-center text-gray-500">
        No books found. Add from Book Cataloge.
      </p>
    );
  }
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg text-white uppercase tracking-wider">
          Shelf Items
        </h2>
        <span className="text-xs font-mono-code text-neutral-400">
          Update progress to track milestones
        </span>
      </div>

      <div id="reading-list-grid" className="flex flex-col gap-4">
        {readingList.map((item) => (
          <ShelfItem
            key={item.id}
            item={item}
            updateProgress={updateProgress}
            removeFromShelf={removeFromShelf}
          />
        ))}
      </div>
    </section>
  );
}
