export default function Footer() {
  return (
    <footer className="mt-auto bg-[#111111] border-t border-neutral-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-neutral-400">
        <div className="flex items-center gap-2">
          <span className="font-display text-white text-sm uppercase">
            BOOKSHELF
          </span>
        </div>
        <div>
          <span>Copyright ©2026 • All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
