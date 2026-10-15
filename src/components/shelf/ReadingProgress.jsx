export default function ReadingProgress() {
  return (
    <div className="w-full lg:w-80 flex flex-col gap-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-neutral-400 font-semibold uppercase tracking-wider">
          Reading Progress:
        </span>
        <span className="font-mono-code font-bold text-[#0077BC]">
          75% • Reading
        </span>
      </div>

      <div className="w-full h-2.5 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-500 rounded-full bg-[#0077BC]"
          style={{ width: "75%" }}
        ></div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 mt-1">
        <label className="text-xs text-neutral-400 shrink-0">Update:</label>
        <select
          data-reading-id="1"
          className="progress-select bg-neutral-900 border border-neutral-700 text-white text-xs rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-[#0077BC] focus:border-transparent outline-none flex-1 font-mono-code cursor-pointer min-h-[44px]"
        >
          <option value="0">0% - Not Started</option>
          <option value="25">25% - Begun</option>
          <option value="50">50% - Halfway</option>
          <option value="75" selected>
            75% - Finishing
          </option>
          <option value="100">100% - Completed</option>
        </select>
        <button
          data-reading-id="1"
          className="btn-remove-reading-item lg:hidden px-3.5 py-2.5 bg-neutral-900 hover:bg-[#DC2626] text-neutral-300 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors border border-neutral-700 hover:border-red-600 flex items-center justify-center min-h-[44px] cursor-pointer"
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
        </button>
      </div>
    </div>
  );
}
