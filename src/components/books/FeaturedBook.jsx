import { useState } from "react";
import { useReadingList } from "../../context/ReadingListContext";
export default function FeaturedBook({ book }) {
  const { pendingBookIds, isBookOnShelf, addToShelf, removeFromShelf } =
    useReadingList();
  const [actionError, setActionError] = useState("");
  const isOnShelf = isBookOnShelf(book.id);
  const isPending = pendingBookIds.some((id) => Number(id) === Number(book.id));
  async function handleShelfClick() {
    try {
      setActionError("");

      if (isOnShelf) {
        await removeFromShelf(book.id);
      } else {
        await addToShelf(book.id);
      }
    } catch {
      setActionError("Could not update your shelf. Please try again.");
    }
  }
  return (
    <div className="lg:col-span-5 w-full">
      <div className="relative mx-auto max-w-md lg:max-w-none">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#0077BC] to-[#009866] rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-1000"></div>

        <div className="relative bg-[#111111]/90 backdrop-blur-xl border border-neutral-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#009866]"></span>
              <span className="font-mono-code text-xs uppercase font-bold text-[#009866] tracking-wider">
                Spotlight Pick
              </span>
            </div>
            <span className="font-mono-code text-xs text-neutral-400 font-semibold">
              Book #{book.id}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
            <div className="w-32 sm:w-36 h-48 sm:h-52 bg-neutral-900 rounded-xl overflow-hidden flex-shrink-0 shadow-lg border border-neutral-800 relative group/cover">
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-full object-contain"
              />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 backdrop-blur text-white text-[10px] font-mono-code font-bold rounded">
                {book.genre}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-between text-center sm:text-left h-full">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                  <span className="text-amber-400 text-xs font-bold font-mono-code flex items-center gap-1">
                    ★ {book.rating}
                  </span>
                  <span className="text-neutral-500 text-xs font-mono-code">
                    • {book.publishedYear} Edition
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl text-white tracking-tight uppercase leading-snug mb-1">
                  {book.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 font-medium mb-2">
                  By{" "}
                  <span className="text-white font-semibold">
                    {book.author}
                  </span>
                </p>

                <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed mb-4">
                  {book.description}
                </p>
              </div>

              <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between gap-3">
                <span className="font-mono-code font-bold text-base text-[#009866]">
                  {book.price}
                </span>
                <button
                  onClick={handleShelfClick}
                  disabled={isPending}
                  data-book-id={book.id}
                  className={`btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] ${
                    isOnShelf
                      ? "bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
                      : "bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                  }`}
                >
                  {isOnShelf ? (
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
                      ></path>
                    </svg>
                  ) : (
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  )}

                  {isPending
                    ? "Updating..."
                    : isOnShelf
                      ? "Remove from Shelf"
                      : "Add to Shelf"}
                </button>
                {actionError && <p role="alert">{actionError}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
