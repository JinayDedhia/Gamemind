export function getRecommendations(games) {
  if (games.length === 0) return []

  // Find favorite genres (weighted by rating)
  const genreScores = {}
  const platformScores = {}

  games.forEach(game => {
    const weight = game.rating / 5
    genreScores[game.genre] = (genreScores[game.genre] || 0) + weight
    platformScores[game.platform] = (platformScores[game.platform] || 0) + weight
  })

  // Sort genres by score
  const topGenres = Object.entries(genreScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([genre]) => genre)

  const topPlatform = Object.entries(platformScores)
    .sort((a, b) => b[1] - a[1])[0]?.[0]

  const avgRating = games.reduce((sum, g) => sum + g.rating, 0) / games.length
  const avgHours = games.reduce((sum, g) => sum + g.hours, 0) / games.length

  // Game database for recommendations
  const gameDatabase = [
    { title: "Elden Ring", genre: "RPG", platform: "PC", hours: 80, rating: 5 },
    { title: "Hollow Knight", genre: "Adventure", platform: "PC", hours: 40, rating: 5 },
    { title: "Hades", genre: "Action", platform: "PC", hours: 50, rating: 5 },
    { title: "Stardew Valley", genre: "Simulation", platform: "PC", hours: 60, rating: 4 },
    { title: "Celeste", genre: "Platformer", platform: "PC", hours: 15, rating: 5 },
    { title: "Among Us", genre: "Strategy", platform: "Mobile", hours: 20, rating: 3 },
    { title: "God of War", genre: "Action", platform: "PlayStation", hours: 35, rating: 5 },
    { title: "The Last of Us", genre: "Adventure", platform: "PlayStation", hours: 15, rating: 5 },
    { title: "Minecraft", genre: "Simulation", platform: "PC", hours: 200, rating: 4 },
    { title: "Valorant", genre: "Shooter", platform: "PC", hours: 100, rating: 4 },
    { title: "FIFA 24", genre: "Sports", platform: "PlayStation", hours: 50, rating: 3 },
    { title: "Resident Evil 4", genre: "Horror", platform: "PC", hours: 20, rating: 5 },
    { title: "Portal 2", genre: "Puzzle", platform: "PC", hours: 10, rating: 5 },
    { title: "Tekken 8", genre: "Fighting", platform: "PlayStation", hours: 30, rating: 4 },
    { title: "League of Legends", genre: "MOBA", platform: "PC", hours: 200, rating: 3 },
    { title: "PUBG", genre: "Battle Royale", platform: "PC", hours: 80, rating: 3 },
    { title: "Dark Souls 3", genre: "RPG", platform: "PC", hours: 60, rating: 5 },
    { title: "Cyberpunk 2077", genre: "RPG", platform: "PC", hours: 70, rating: 4 },
    { title: "Apex Legends", genre: "Battle Royale", platform: "PC", hours: 90, rating: 4 },
    { title: "Disco Elysium", genre: "RPG", platform: "PC", hours: 40, rating: 5 },
  ]

  // Filter out already played games
  const playedTitles = games.map(g => g.title.toLowerCase())
  const candidates = gameDatabase.filter(
    g => !playedTitles.includes(g.title.toLowerCase())
  )

  // Score each candidate
  const scored = candidates.map(game => {
    let score = 0
    if (topGenres.includes(game.genre)) {
      score += topGenres.indexOf(game.genre) === 0 ? 3 : topGenres.indexOf(game.genre) === 1 ? 2 : 1
    }
    if (game.platform === topPlatform) score += 1
    if (Math.abs(game.hours - avgHours) < 20) score += 1
    if (game.rating >= Math.floor(avgRating)) score += 1
    return { ...game, score }
  })

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
}

export function getTasteProfile(games) {
  if (games.length === 0) return null

  const genreCount = {}
  games.forEach(g => {
    genreCount[g.genre] = (genreCount[g.genre] || 0) + 1
  })

  const topGenre = Object.entries(genreCount).sort((a, b) => b[1] - a[1])[0]?.[0]
  const avgRating = (games.reduce((sum, g) => sum + g.rating, 0) / games.length).toFixed(1)
  const totalHours = games.reduce((sum, g) => sum + g.hours, 0)
  const avgHours = Math.round(totalHours / games.length)

  const style =
    avgHours > 60 ? "Marathon Gamer" :
    avgHours > 30 ? "Dedicated Player" :
    avgHours > 10 ? "Casual Explorer" : "Quick Adventurer"

  const platformCount = {}
  games.forEach(g => {
    platformCount[g.platform] = (platformCount[g.platform] || 0) + 1
  })

  return { topGenre, avgRating, totalHours, avgHours, style, genreCount, platformCount }
}