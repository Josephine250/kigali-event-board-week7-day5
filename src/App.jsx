import { useState } from "react"
import { events } from "./data/event"
import FilterBar from "./components/FilterBar"
import EventResults from "./components/EventResult"
import ZeroDemo from "./components/ZeroDemo"

export default function App() {
  // State: only the things the user CHANGES
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [sortBy, setSortBy] = useState("date")
  const [availableOnly, setAvailableOnly] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const [savedIds, setSavedIds] = useState([])
  const [status, setStatus] = useState("ready") // "ready" | "loading" | "error" (demo only)

  function toggleSaved(id) {
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter((itemId) => itemId !== id) // remove: new array
        : [...previous, id],                          // add: new array
    )
  }

  function resetFilters() {
    setSearch("")
    setCategory("All")
    setSortBy("date")
    setAvailableOnly(false)
    setSavedOnly(false)
  }

  // Derived data: calculated on every render, never stored in state
  const query = search.trim().toLowerCase()

  const visibleEvents = events
    .filter((event) => `${event.title} ${event.location}`.toLowerCase().includes(query))
    .filter((event) => category === "All" || event.category === category)
    .filter((event) => !availableOnly || event.seats > 0)
    .filter((event) => !savedOnly || savedIds.includes(event.id))
    .sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title)
      if (sortBy === "seats") return b.seats - a.seats
      return a.date.localeCompare(b.date)
    })

  const availableCount = events.filter((event) => event.seats > 0).length

  const stats = [
    { label: "Total events", value: events.length },
    { label: "With places", value: availableCount },
    { label: "Saved", value: savedIds.length },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-900 px-6 pb-14 pt-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-300">
            Community · Kigali
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Kigali Events Board
          </h1>
          <p className="mt-3 max-w-xl text-purple-100">
            Explore example events around Kigali. Search, filter, sort and save your favourites.
          </p>

          <dl className="mt-8 flex flex-wrap gap-3">
            {stats.map(({ label, value }) => (
              <div key={label} className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur">
                <dt className="text-xs uppercase tracking-wide text-purple-200">{label}</dt>
                <dd className="text-2xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <main className="mx-auto -mt-8 max-w-6xl space-y-6 px-4 pb-16">
        <FilterBar
          search={search} onSearchChange={setSearch}
          category={category} onCategoryChange={setCategory}
          sortBy={sortBy} onSortChange={setSortBy}
          availableOnly={availableOnly} onAvailableChange={setAvailableOnly}
          savedOnly={savedOnly} onSavedOnlyChange={setSavedOnly}
          onReset={resetFilters}
        />

        {/* Demo controls for the loading / error states */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-purple-300">Simulate:</span>
          {[
            ["ready", "Show results"],
            ["loading", "Demo loading"],
            ["error", "Demo error"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatus(value)}
              aria-pressed={status === value}
              className={`rounded-full px-3 py-1.5 font-medium transition ${
                status === value
                  ? "bg-purple-600 text-white"
                  : "bg-white/10 text-purple-100 hover:bg-white/20"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <section aria-label="Event results" aria-live="polite">
          <EventResults
            status={status}
            events={visibleEvents}
            totalCount={events.length}
            savedIds={savedIds}
            onToggleSaved={toggleSaved}
            onReset={resetFilters}
            onRetry={() => setStatus("ready")}
          />
        </section>

        <ZeroDemo />
      </main>
    </div>
  )
}