const categories = ["All", "Technology", "Career", "Arts", "Community"]

const fieldClass =
  "mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40"

export default function FilterBar({
  search, onSearchChange,
  category, onCategoryChange,
  sortBy, onSortChange,
  availableOnly, onAvailableChange,
  savedOnly, onSavedOnlyChange,
  onReset,
}) {
  return (
    <section
      aria-label="Event filters"
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm font-medium text-purple-100">
          Search by title or location
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="e.g. react or kimihurura"
            className={fieldClass}
          />
        </label>

        <label className="text-sm font-medium text-purple-100">
          Category
          <select value={category} onChange={(e) => onCategoryChange(e.target.value)} className={fieldClass}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All categories" : item}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-purple-100">
          Sort by
          <select value={sortBy} onChange={(e) => onSortChange(e.target.value)} className={fieldClass}>
            <option value="date">Earliest date</option>
            <option value="title">Title A–Z</option>
            <option value="seats">Most seats</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-purple-100">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => onAvailableChange(e.target.checked)}
            className="h-4 w-4 accent-purple-500"
          />
          Available only
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(e) => onSavedOnlyChange(e.target.checked)}
            className="h-4 w-4 accent-purple-500"
          />
          Saved only
        </label>
        <button
          type="button"
          onClick={onReset}
          className="ml-auto rounded-lg border border-white/20 px-3 py-1.5 font-medium text-white transition hover:bg-white/10"
        >
          Reset filters
        </button>
      </div>
    </section>
  )
}