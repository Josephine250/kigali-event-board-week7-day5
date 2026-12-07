// Pattern 5: lookup object for a fixed set of known categories
const categoryStyles = {
  Technology: "bg-indigo-100 text-indigo-800",
  Career: "bg-purple-100 text-purple-800",
  Arts: "bg-fuchsia-100 text-fuchsia-800",
  Community: "bg-sky-100 text-sky-800",
}

function formatDate(iso) {
  // timeZone "UTC" stops the date from shifting by one day in some time zones
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

export default function EventCard({ event, saved, onToggleSaved }) {
  const soldOut = event.seats === 0

  // Pattern 4: calculate JSX in a variable (several rules, kept out of the return)
  let seatNotice
  if (event.seats === 0) {
    seatNotice = <p className="text-sm font-semibold text-red-600">Fully booked</p>
  } else if (event.seats < 5) {
    seatNotice = (
      <p className="text-sm font-semibold text-amber-600">
        Only {event.seats} seats left
      </p>
    )
  } else {
    seatNotice = <p className="text-sm font-semibold text-emerald-600">{event.seats} seats left</p>
  }

  return (
    <article
      className={`relative flex flex-col rounded-2xl border bg-white p-5 shadow-lg shadow-purple-950/20 transition hover:-translate-y-1 hover:shadow-purple-600/30 ${
        soldOut ? "border-slate-200 opacity-80" : "border-purple-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                categoryStyles[event.category] ?? "bg-slate-100 text-slate-700"
              }`}
            >
              {event.category}
            </span>

            {/* Pattern 3: && for an optional element (boolean condition, so no 0 bug) */}
            {event.featured && (
              <span className="rounded-full bg-purple-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                ★ Featured
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-950">{event.title}</h3>
          <p className="text-sm text-slate-600">📍 {event.location}</p>
        </div>

        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? `Unsave ${event.title}` : `Save ${event.title}`}
          onClick={() => onToggleSaved(event.id)}
          className={`shrink-0 rounded-lg border px-3 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 ${
            saved
              ? "border-purple-600 bg-purple-600 text-white"
              : "border-slate-300 text-slate-700 hover:border-purple-400 hover:text-purple-700"
          }`}
        >
          {saved ? "♥ Saved" : "♡ Save"}
        </button>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500">Date</dt>
          <dd className="font-medium text-slate-900">{formatDate(event.date)}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500">Price</dt>
          <dd className="font-medium text-slate-900">
            {/* Pattern 2: ternary for exactly two outcomes */}
            {event.price === 0 ? (
              <span className="text-emerald-600">Free</span>
            ) : (
              `${event.price.toLocaleString()} RWF`
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-3">{seatNotice}</div>
    </article>
  )
}