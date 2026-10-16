export default function BookFilters({
  genres = [],
  selectedGenre,
  onGenreChange,
  minRating,
  onRatingChange,
}) {
  const ratingOptions = [
    { value: 0, label: "Any Rating" },
    { value: 4.8, label: "4.8+ Stars" },
    { value: 4.6, label: "4.6+ Stars" },
  ];

  const activeGenreClasses = "bg-[#0077BC] text-white border-[#0077BC]";

  const inactiveGenreClasses =
    "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700";
  return (
    <aside
      id="sidebar-filters"
      className="hidden lg:block w-full lg:w-72 bg-[#111111] border border-neutral-800 rounded-2xl p-6 shadow-xl flex-shrink-0 lg:sticky lg:top-28 transition-all"
    >
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-800">
        <div className="flex items-center gap-2 text-white">
          <svg
            className="w-5 h-5 text-[#0077BC]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <polygon
              points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"
              strokeWidth="2.5"
            />
          </svg>
          <h2 className="font-display text-base tracking-wide uppercase">
            Filters
          </h2>
        </div>
        <button
          id="btn-reset-filters"
          className="text-xs font-mono-code font-bold text-neutral-400 hover:text-[#DC2626] transition-colors cursor-pointer"
        >
          Reset All
        </button>
      </div>

      <div className="mb-6">
        <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
          Category / Genre
        </label>
        <div className="flex flex-wrap gap-2" id="genre-filter-group">
          <button
            type="button"
            onClick={() => onGenreChange("")}
            aria-pressed={selectedGenre === ""}
            className={`rounded-lg border px-3.5 py-2 text-xs font-bold ${
              selectedGenre === "" ? activeGenreClasses : inactiveGenreClasses
            }`}
          >
            All Genres
          </button>
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => onGenreChange(genre)}
              aria-pressed={selectedGenre === genre}
              className={`rounded-lg border px-3.5 py-2 text-xs font-bold ${
                selectedGenre === genre
                  ? activeGenreClasses
                  : inactiveGenreClasses
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
          Minimum Rating
        </label>
        <div className="space-y-2">
          {[
            { value: 0, label: "Any Rating", suffix: "All" },
            { value: 4.8, label: "4.8+ Stars" },
            { value: 4.6, label: "4.6+ Stars" },
          ].map((option) => {
            const isActive = Number(minRating) === option.value;

            return (
              <button
                key={option.value}
                type="button"
                data-rating={option.value}
                onClick={() => onRatingChange(option.value)}
                aria-pressed={isActive}
                className={`filter-rating w-full text-left px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer flex items-center justify-between ${
                  isActive
                    ? "bg-[#0077BC] text-white border-[#0077BC]"
                    : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                }`}
              >
                {option.value === 0 ? (
                  <>
                    <span>{option.label}</span>
                    <span>{option.suffix}</span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-1 text-amber-400">
                      {option.value === 4.8 ? "★ ★ ★ ★ ★" : "★ ★ ★ ★ ☆"}
                    </span>
                    <span>{option.label}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 bg-neutral-900/60 rounded-xl border border-neutral-800/80 text-[11px] text-neutral-400 leading-relaxed font-mono-code">
        <span className="text-[#009866] font-bold">PRO TIP:</span> Click "Add to
        Shelf" to organize your reading backlog.
      </div>
    </aside>
  );
}
