import ReadingProgress from "./ReadingProgress";

export default function ShelfItem({ item, updateProgress, removeFromShelf }) {
  return (
    <div className="bg-[#111111] rounded-2xl border border-neutral-800 p-4 sm:p-6 flex flex-col lg:flex-row gap-5 lg:gap-6 items-start lg:items-center justify-between shadow-lg hover:border-neutral-700 transition-all">
      <div className="flex gap-4 sm:gap-5 items-center flex-1 w-full">
        <div className="w-16 h-24 sm:w-20 sm:h-28 bg-neutral-900 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-1 border border-neutral-800">
          <img
            src={item.book.coverImage}
            alt={item.book.title}
            className="h-full w-auto object-contain rounded"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2 py-0.5 bg-neutral-800 text-neutral-300 text-[11px] sm:text-xs font-mono-code rounded font-medium">
              {item.book.genre}
            </span>
            <span className="text-xs text-amber-400 font-mono-code font-bold">
              ★ {item.book.rating}
            </span>
          </div>
          <h3 className="font-display text-base sm:text-lg text-white mb-1 truncate">
            {item.book.title}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 truncate">
            By <span className="text-neutral-200">{item.book.author}</span> •{" "}
            {item.book.publishedYear}
          </p>
        </div>
      </div>

      <ReadingProgress
        readingListId={item.id}
        progress={item.progress}
        onChange={(progress) => updateProgress(item.id, progress)}
      />

      <div className="hidden lg:flex w-full lg:w-auto justify-end">
        <button
          onClick={() => removeFromShelf(item.book.id)}
          className="btn-remove-reading-item px-4 py-2.5 bg-neutral-900 hover:bg-[#DC2626] text-neutral-300 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors border border-neutral-700 hover:border-red-600 flex items-center gap-2 cursor-pointer min-h-[44px]"
          title="Remove from Shelf"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          Remove
        </button>
      </div>
    </div>
  );
}
