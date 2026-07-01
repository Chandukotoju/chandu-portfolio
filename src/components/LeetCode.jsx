import { useEffect, useState } from 'react'

const USERNAME = 'chandu_kotoju'
const CACHE_KEY = `leetcode-stats-${USERNAME}`
const CACHE_TTL = 60 * 60 * 1000 // 1 hour

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY))

    if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
      return cached.data
    }
  } catch {
    // ignore malformed cache
  }

  return null
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data, savedAt: Date.now() }))
  } catch {
    // ignore storage quota errors
  }
}

export default function LeetCode() {
  const [data, setData] = useState(() => readCache())
  const [error, setError] = useState(false)

  useEffect(() => {
    if (data) return

    let cancelled = false

    fetch('/api/leetcode-stats')
      .then((r) => {
        if (!r.ok) throw new Error(`stats request failed: ${r.status}`)
        return r.json()
      })
      .then((fresh) => {
        if (cancelled) return
        writeCache(fresh)
        setData(fresh)
      })
      .catch(() => !cancelled && setError(true))

    return () => {
      cancelled = true
    }
  }, [data])

  const stats = data && [
    { label: 'Total Solved', value: data.total, color: 'var(--accent)' },
    { label: 'Easy', value: data.easy, color: '#22c55e' },
    { label: 'Medium', value: data.medium, color: '#f59e0b' },
    { label: 'Hard', value: data.hard, color: '#ef4444' },
  ]

  return (
    <section id="problem-solving" className="py-16 text-left">
      <h2 className="mb-1 text-lg font-medium text-[var(--heading)]">
        Problem Solving
      </h2>
      <p className="mb-6 text-sm text-[var(--muted)]">
        {data ? `Rank #${data.ranking.toLocaleString()} · ` : ''}
        <a
          href={`https://leetcode.com/${USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="text-[var(--accent)] hover:text-[var(--heading)]"
        >
          leetcode.com/{USERNAME}
        </a>
      </p>

      {error && !data && (
        <p className="text-sm text-[var(--muted)]">
          Couldn't load live stats right now — check back later.
        </p>
      )}

      {!error && !data && (
        <p className="text-sm text-[var(--muted)]">Loading stats…</p>
      )}

      {stats && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4 text-center"
            >
              <p
                className="text-2xl font-semibold"
                style={{ color: s.color }}
              >
                {s.value}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">{s.label}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
