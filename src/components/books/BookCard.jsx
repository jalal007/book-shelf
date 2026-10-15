export default function BookCard() {
  return (
    <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
      <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
        <img
          src="assets/images/books/book-5.svg"
          alt="Deep Work Book Cover"
          className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
          Productivity
        </span>
        <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
          4.5
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
          <span>Year: 2020</span>
          <span className="text-[#009866] font-bold">$24.50</span>
        </div>

        <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
          Deep Work
        </h3>

        <p className="text-sm font-medium text-neutral-400 mb-3">
          By <span className="text-neutral-200">Md Salahuddin</span>
        </p>

        <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
          Rules for focused success in a distracted world. Master difficult
          cognitive challenges quickly.
        </p>

        <button
          data-book-id="5"
          className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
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
              d="M12 4v16m8-8H4"
            />
          </svg>{" "}
          Add to Shelf
        </button>
      </div>
    </article>
  );
}
