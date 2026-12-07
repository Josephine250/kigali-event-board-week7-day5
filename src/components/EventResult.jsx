import EventCard from "./EventCard"

function SkeletonCard() {
  return (
    <div className="animate-pulse space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="h-4 w-1/3 rounded bg-white/15" />
      <div className="h-5 w-3/4 rounded bg-white/15" />
      <div className="h-4 w-1/2 rounded bg-white/15" />
      <div className="h-4 w-full rounded bg-white/15" />
    </div>
  )
}

export default function EventResults({
  status,
  events,
  totalCount,
  savedIds,
  onToggleSaved,
  onReset,
  onRetry,
}) {
  // Pattern 1: early returns, one per complete state, in priority order.
  // (No Hooks in this component, so early returns are safe.)

  if (status === "loading") {
    return (
      <div role="status" aria-label="Loading events">
        <p className="mb-4 text-sm text-purple-200">Loading events… (simulation)</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (status === "error") {
    return (
      <div role="alert" className="rounded-2xl border border-red-400/40 bg-red-950/40 p-8 text-center">
        <p className="text-lg font-semibold text-white">Could not load events</p>
        <p className="mt-1 text-sm text-red-200">Something went wrong. (simulation)</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-purple-100"
        >
          Retry
        </button>
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-purple-400/50 bg-white/5 p-10 text-center">
        <p className="text-lg font-semibold text-white">No events match your filters</p>
        <p className="mt-1 text-sm text-purple-200">
          Try a different search word, or clear the filters to see everything.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500"
        >
          Reset filters
        </button>
      </div>
    )
  }

  return (
    <>
      <p className="mb-4 text-sm text-purple-200">
        Showing <strong className="text-white">{events.length}</strong> of {totalCount} events
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            saved={savedIds.includes(event.id)}
            onToggleSaved={onToggleSaved}
          />
        ))}
      </div>
    </>
  )
}