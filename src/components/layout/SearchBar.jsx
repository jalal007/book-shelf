export default function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" strokeWidth="2.5" />
          <path d="m21 21-4.3-4.3" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <input
        type="text"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value.replace(/^\s+/, ""));
        }}
        placeholder="Search books by title, author, or genre..."
        className="w-full pl-10 pr-4 py-2.5 bg-neutral-900/90 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#0077BC] focus:ring-1 focus:ring-[#0077BC] transition-all font-medium"
      />
      {search && (
        <button
          onClick={() => setSearch("")}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#6B7280] hover:text-white cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
