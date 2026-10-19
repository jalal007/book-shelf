import { useReadingList } from "../../context/ReadingListContext";
import ShelfItem from "./ShelfItem";
export default function ShelfList() {
  const { readingList, loading, error, updateProgress, removeFromShelf } =
    useReadingList();
  if (loading) return <p>Loading your shelf...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (readingList.length === 0) {
    return (
      <div className="bg-[#111111] rounded-2xl border border-neutral-800 p-8 sm:p-12 text-center space-y-3">
        <div className="max-w-md mx-auto space-y-1">
          <img
            src="assets/images/empty-state.svg"
            alt="No Projects Found"
            class="w-36 h-auto mx-auto opacity-90"
          />
          <h3 className="text-2xl font-bold text-white tracking-tight mb-4">
            Your reading shelf is empty
          </h3>
          <p className="text-xs text-zinc-400">
            You haven't added any books to your shelf yet. Explore the catalog
            and add a book to start your reading journey.
          </p>
        </div>
        <div className="pt-2 flex items-center justify-center gap-2">
          <a
            href="/"
            className="cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-bold bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
          >
            Explore Books
          </a>
        </div>
      </div>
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
