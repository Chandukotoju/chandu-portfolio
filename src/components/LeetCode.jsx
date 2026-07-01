import { useEffect, useState } from 'react'

const USERNAME = 'chandu_kotoju'

export default function LeetCode() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    Promise.all([
      fetch(`https://alfa-leetcode-api.onrender.com/${USERNAME}/solved`).then((r) =>
        r.json()
      ),
      fetch(`https://alfa-leetcode-api.onrender.com/${USERNAME}`).then((r) =>
        r.json()
      ),
    ])
      .then(([solved, profile]) => {
        if (cancelled) return
        setData({
          total: solved.solvedProblem ?? solved.totalSolved,
          easy: solved.easySolved,
          medium: solved.mediumSolved,
          hard: solved.hardSolved,
          ranking: profile.ranking,
        })
      })
      .catch(() => !cancelled && setError(true))

    return () => {
      cancelled = true
    }
  }, [])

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

      {error && (
        <p className="text-sm text-[var(--muted)]">
          Couldn't load live stats right now.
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
