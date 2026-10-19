const PROGRESS_OPTIONS = [
  { value: 0, label: "Not Started" },
  { value: 25, label: "Begun" },
  { value: 50, label: "Halfway" },
  { value: 75, label: "Finishing" },
  { value: 100, label: "Completed" },
];
export default function ReadingProgress({
  progress,
  onChange,
  disabled = false,
}) {
  const currentProgress = Number(progress) || 0;
  return (
    <div className="w-full lg:w-80 flex flex-col gap-2.5">
      <div className="flex items-center justify-between text-xs">
        <label
          htmlFor={`progress-${currentProgress}`}
          className="text-xs font-mono-code font-bold uppercase tracking-wider text-neutral-400"
        >
          Reading Progress
        </label>

        {[0, 25, 50, 75].includes(currentProgress) ? (
          <span className="font-mono-code font-bold text-[#0077BC]">
            {currentProgress}% • Reading
          </span>
        ) : currentProgress === 100 ? (
          <span className="font-mono-code font-bold text-[#009866]">
            {currentProgress}% • ✓ Completed
          </span>
        ) : null}
      </div>

      <div className="w-full h-2.5 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-500 rounded-full bg-[#0077BC]"
          style={{ width: `${currentProgress}%` }}
        ></div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 mt-1">
        <label className="text-xs text-neutral-400 shrink-0">Update:</label>
        <select
          value={currentProgress}
          disabled={disabled}
          onChange={(event) => onChange(Number(event.target.value))}
          className="progress-select bg-neutral-900 border border-neutral-700 text-white text-xs rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-[#0077BC] focus:border-transparent outline-none flex-1 font-mono-code cursor-pointer min-h-[44px]"
        >
          {PROGRESS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.value}% - {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
