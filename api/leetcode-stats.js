const USERNAME = 'chandu_kotoju'

export default async function handler(req, res) {
  try {
    const [solvedRes, profileRes] = await Promise.all([
      fetch(`https://alfa-leetcode-api.onrender.com/${USERNAME}/solved`),
      fetch(`https://alfa-leetcode-api.onrender.com/${USERNAME}`),
    ])

    if (!solvedRes.ok || !profileRes.ok) {
      throw new Error('upstream request failed')
    }

    const solved = await solvedRes.json()
    const profile = await profileRes.json()

    res.setHeader(
      'Cache-Control',
      's-maxage=3600, stale-while-revalidate=86400'
    )
    res.status(200).json({
      total: solved.solvedProblem ?? solved.totalSolved,
      easy: solved.easySolved,
      medium: solved.mediumSolved,
      hard: solved.hardSolved,
      ranking: profile.ranking,
    })
  } catch {
    res.status(502).json({ error: 'Failed to fetch LeetCode stats' })
  }
}
