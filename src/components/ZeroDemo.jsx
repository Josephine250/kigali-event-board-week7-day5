import { useState } from "react"

export default function ZeroDemo() {
  const [count, setCount] = useState(0)

  return (
    <section className="rounded-2xl border border-purple-400/30 bg-white/5 p-6">
      <h2 className="text-lg font-bold text-white">The “&& + 0” bug</h2>
      <p className="mt-1 text-sm text-purple-200">
        Change the number of events and compare the two lines.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCount((c) => Math.max(0, c - 1))}
          className="h-9 w-9 rounded-lg bg-white/10 text-white hover:bg-white/20"
          aria-label="Decrease count"
        >
          −
        </button>
        <span className="w-8 text-center text-xl font-bold text-white">{count}</span>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="h-9 w-9 rounded-lg bg-purple-600 text-white hover:bg-purple-500"
          aria-label="Increase count"
        >
          +
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-red-950/40 p-4 ring-1 ring-red-400/30">
          <p className="text-xs font-semibold text-red-300">❌ {"{count && <p>…</p>}"}</p>
          <div className="mt-2 min-h-6 text-sm text-white">
            {count && <p>{count} events found</p>}
          </div>
          <p className="mt-2 text-xs text-red-200">At 0, React prints a stray “0”.</p>
        </div>

        <div className="rounded-xl bg-emerald-950/40 p-4 ring-1 ring-emerald-400/30">
          <p className="text-xs font-semibold text-emerald-300">✅ {"{count > 0 && <p>…</p>}"}</p>
          <div className="mt-2 min-h-6 text-sm text-white">
            {count > 0 && <p>{count} events found</p>}
          </div>
          <p className="mt-2 text-xs text-emerald-200">At 0, nothing is rendered.</p>
        </div>
      </div>
    </section>
  )
}