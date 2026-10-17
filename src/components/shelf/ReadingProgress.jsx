const PROGRESS_OPTIONS = [0, 25, 50, 75, 100];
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
        <span className="font-mono-code font-bold text-[#0077BC]">
          {currentProgress}% • Reading
        </span>
      </div>

      <div
        className="w-full h-2.5 bg-neutral-800 rounded-full overflow-hidden"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={currentProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full transition-all duration-500 rounded-full bg-[#0077BC]"
          style={{ width: `${currentProgress}%` }}
        ></div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 mt-1">
        <label className="text-xs text-neutral-400 shrink-0">Update:</label>
        <select
          id={`progress-${currentProgress}`}
          value={currentProgress}
          disabled={disabled}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2.5 text-sm text-white outline-none focus:border-[#0077BC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {PROGRESS_OPTIONS.map((value) => (
            <option key={value} value={value}>
              {value}% {value === 100 ? "(Completed)" : ""}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
