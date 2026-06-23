export function getRecommendations(games) {
  if (games.length === 0) return []

  const genreScores    = {}
  const platformScores = {}

  games.forEach(game => {
    const weight = game.rating / 5
    genreScores[game.genre]       = (genreScores[game.genre]       || 0) + weight
    platformScores[game.platform] = (platformScores[game.platform] || 0) + weight
  })

  const topGenres = Object.entries(genreScores)
    .sort((a, b) => b[1] - a[1]).slice(0, 3).map(([genre]) => genre)

  const topPlatform = Object.entries(platformScores)
    .sort((a, b) => b[1] - a[1])[0]?.[0]

  const avgRating = games.reduce((sum, g) => sum + g.rating, 0) / games.length
  const avgHours  = games.reduce((sum, g) => sum + g.hours,  0) / games.length

  const gameDatabase = [
    // Action
    { title: "Hades",                         genre: "Action",        platform: "PC",              hours: 50,  rating: 5 },
    { title: "Ghost of Tsushima",             genre: "Action",        platform: "PlayStation",     hours: 40,  rating: 5 },
    { title: "Devil May Cry 5",               genre: "Action",        platform: "PC",              hours: 25,  rating: 5 },
    { title: "Sekiro: Shadows Die Twice",     genre: "Action",        platform: "PC",              hours: 50,  rating: 5 },
    { title: "Returnal",                      genre: "Action",        platform: "PlayStation",     hours: 35,  rating: 4 },
    { title: "Metal Gear Solid V",            genre: "Action",        platform: "PC",              hours: 60,  rating: 4 },
    { title: "Metroid Dread",                 genre: "Action",        platform: "Nintendo Switch", hours: 10,  rating: 5 },
    // RPG
    { title: "Elden Ring",                    genre: "RPG",           platform: "PC",              hours: 80,  rating: 5 },
    { title: "Dark Souls 3",                  genre: "RPG",           platform: "PC",              hours: 60,  rating: 5 },
    { title: "Cyberpunk 2077",                genre: "RPG",           platform: "PC",              hours: 70,  rating: 4 },
    { title: "Disco Elysium",                 genre: "RPG",           platform: "PC",              hours: 40,  rating: 5 },
    { title: "Baldur's Gate 3",               genre: "RPG",           platform: "PC",              hours: 120, rating: 5 },
    { title: "The Witcher 3",                 genre: "RPG",           platform: "PC",              hours: 100, rating: 5 },
    { title: "Persona 5 Royal",               genre: "RPG",           platform: "PlayStation",     hours: 80,  rating: 5 },
    { title: "Final Fantasy XVI",             genre: "RPG",           platform: "PlayStation",     hours: 45,  rating: 4 },
    { title: "Mass Effect 2",                 genre: "RPG",           platform: "PC",              hours: 40,  rating: 5 },
    { title: "Dragon's Dogma 2",              genre: "RPG",           platform: "PC",              hours: 50,  rating: 4 },
    { title: "Genshin Impact",                genre: "RPG",           platform: "Mobile",          hours: 100, rating: 4 },
    // Adventure
    { title: "Hollow Knight",                 genre: "Adventure",     platform: "PC",              hours: 40,  rating: 5 },
    { title: "The Last of Us",                genre: "Adventure",     platform: "PlayStation",     hours: 15,  rating: 5 },
    { title: "Red Dead Redemption 2",         genre: "Adventure",     platform: "PlayStation",     hours: 80,  rating: 5 },
    { title: "Death Stranding",               genre: "Adventure",     platform: "PC",              hours: 40,  rating: 4 },
    { title: "A Short Hike",                  genre: "Adventure",     platform: "PC",              hours: 3,   rating: 5 },
    { title: "Breath of the Wild",            genre: "Adventure",     platform: "Nintendo Switch", hours: 100, rating: 5 },
    { title: "Tears of the Kingdom",          genre: "Adventure",     platform: "Nintendo Switch", hours: 80,  rating: 5 },
    { title: "Sea of Thieves",                genre: "Adventure",     platform: "Xbox",            hours: 40,  rating: 4 },
    // Shooter
    { title: "Valorant",                      genre: "Shooter",       platform: "PC",              hours: 100, rating: 4 },
    { title: "Doom Eternal",                  genre: "Shooter",       platform: "PC",              hours: 20,  rating: 5 },
    { title: "Counter-Strike 2",              genre: "Shooter",       platform: "PC",              hours: 200, rating: 4 },
    { title: "Titanfall 2",                   genre: "Shooter",       platform: "PC",              hours: 15,  rating: 5 },
    { title: "Rainbow Six Siege",             genre: "Shooter",       platform: "PC",              hours: 100, rating: 4 },
    { title: "Overwatch 2",                   genre: "Shooter",       platform: "PC",              hours: 80,  rating: 3 },
    { title: "Splatoon 3",                    genre: "Shooter",       platform: "Nintendo Switch", hours: 50,  rating: 4 },
    { title: "Halo Infinite",                 genre: "Shooter",       platform: "Xbox",            hours: 25,  rating: 4 },
    // Strategy
    { title: "Among Us",                      genre: "Strategy",      platform: "Mobile",          hours: 20,  rating: 3 },
    { title: "Civilization VI",               genre: "Strategy",      platform: "PC",              hours: 150, rating: 4 },
    { title: "XCOM 2",                        genre: "Strategy",      platform: "PC",              hours: 60,  rating: 5 },
    { title: "Into the Breach",               genre: "Strategy",      platform: "Nintendo Switch", hours: 20,  rating: 5 },
    { title: "Total War: Warhammer 3",        genre: "Strategy",      platform: "PC",              hours: 100, rating: 4 },
    // Simulation
    { title: "Stardew Valley",                genre: "Simulation",    platform: "PC",              hours: 60,  rating: 4 },
    { title: "Minecraft",                     genre: "Simulation",    platform: "PC",              hours: 200, rating: 4 },
    { title: "Cities: Skylines",              genre: "Simulation",    platform: "PC",              hours: 120, rating: 4 },
    { title: "Planet Zoo",                    genre: "Simulation",    platform: "PC",              hours: 80,  rating: 4 },
    { title: "Factorio",                      genre: "Simulation",    platform: "PC",              hours: 200, rating: 5 },
    { title: "Animal Crossing: New Horizons", genre: "Simulation",    platform: "Nintendo Switch", hours: 100, rating: 4 },
    // Platformer
    { title: "Celeste",                       genre: "Platformer",    platform: "PC",              hours: 15,  rating: 5 },
    { title: "Ori and the Blind Forest",      genre: "Platformer",    platform: "PC",              hours: 8,   rating: 5 },
    { title: "Crash Bandicoot 4",             genre: "Platformer",    platform: "Nintendo Switch", hours: 15,  rating: 4 },
    { title: "Shovel Knight",                 genre: "Platformer",    platform: "Nintendo Switch", hours: 10,  rating: 5 },
    { title: "Super Mario Odyssey",           genre: "Platformer",    platform: "Nintendo Switch", hours: 15,  rating: 5 },
    // Horror
    { title: "Resident Evil 4",               genre: "Horror",        platform: "PC",              hours: 20,  rating: 5 },
    { title: "Alien: Isolation",              genre: "Horror",        platform: "PC",              hours: 15,  rating: 5 },
    { title: "Silent Hill 2 Remake",          genre: "Horror",        platform: "PlayStation",     hours: 18,  rating: 5 },
    { title: "Dead Space",                    genre: "Horror",        platform: "PC",              hours: 15,  rating: 5 },
    { title: "Outlast",                       genre: "Horror",        platform: "PC",              hours: 8,   rating: 4 },
    // Puzzle
    { title: "Portal 2",                      genre: "Puzzle",        platform: "PC",              hours: 10,  rating: 5 },
    { title: "Baba Is You",                   genre: "Puzzle",        platform: "PC",              hours: 10,  rating: 5 },
    { title: "The Witness",                   genre: "Puzzle",        platform: "PC",              hours: 20,  rating: 4 },
    { title: "Return of the Obra Dinn",       genre: "Puzzle",        platform: "PC",              hours: 8,   rating: 5 },
    { title: "Outer Wilds",                   genre: "Puzzle",        platform: "PC",              hours: 15,  rating: 5 },
    // Fighting
    { title: "Tekken 8",                      genre: "Fighting",      platform: "PlayStation",     hours: 30,  rating: 4 },
    { title: "Street Fighter 6",              genre: "Fighting",      platform: "PlayStation",     hours: 40,  rating: 5 },
    { title: "Mortal Kombat 1",               genre: "Fighting",      platform: "PlayStation",     hours: 30,  rating: 4 },
    // Sports
    { title: "FIFA 24",                       genre: "Sports",        platform: "PlayStation",     hours: 50,  rating: 3 },
    { title: "Rocket League",                 genre: "Sports",        platform: "PC",              hours: 100, rating: 4 },
    { title: "EA Sports FC 25",               genre: "Sports",        platform: "PlayStation",     hours: 50,  rating: 3 },
    { title: "NBA 2K24",                      genre: "Sports",        platform: "PlayStation",     hours: 40,  rating: 3 },
    { title: "Forza Horizon 5",               genre: "Sports",        platform: "Xbox",            hours: 60,  rating: 5 },
    // MOBA
    { title: "League of Legends",             genre: "MOBA",          platform: "PC",              hours: 200, rating: 3 },
    { title: "Dota 2",                        genre: "MOBA",          platform: "PC",              hours: 500, rating: 3 },
    { title: "Smite",                         genre: "MOBA",          platform: "PC",              hours: 80,  rating: 3 },
    // Battle Royale
    { title: "PUBG",                          genre: "Battle Royale", platform: "PC",              hours: 80,  rating: 3 },
    { title: "Apex Legends",                  genre: "Battle Royale", platform: "PC",              hours: 90,  rating: 4 },
    { title: "Fortnite",                      genre: "Battle Royale", platform: "PC",              hours: 100, rating: 3 },
    { title: "Warzone 2",                     genre: "Battle Royale", platform: "PC",              hours: 60,  rating: 3 },
  ]

  const playedTitles = new Set(games.map(g => g.title.toLowerCase()))
  const candidates   = gameDatabase.filter(g => !playedTitles.has(g.title.toLowerCase()))

  const scored = candidates.map(game => {
    let score = 0
    if (topGenres.includes(game.genre)) {
      score += topGenres.indexOf(game.genre) === 0 ? 3 : topGenres.indexOf(game.genre) === 1 ? 2 : 1
    }
    if (game.platform === topPlatform)           score += 1
    if (Math.abs(game.hours - avgHours) < 20)    score += 1
    if (game.rating >= Math.floor(avgRating))     score += 1
    return { ...game, score }
  })

  return scored.sort((a, b) => b.score - a.score).slice(0, 5)
}

export function getTasteProfile(games) {
  if (games.length === 0) return null

  const genreCount = {}
  games.forEach(g => { genreCount[g.genre] = (genreCount[g.genre] || 0) + 1 })

  const topGenre   = Object.entries(genreCount).sort((a, b) => b[1] - a[1])[0]?.[0]
  const avgRating  = (games.reduce((sum, g) => sum + g.rating, 0) / games.length).toFixed(1)
  const totalHours = games.reduce((sum, g) => sum + g.hours, 0)
  const avgHours   = Math.round(totalHours / games.length)

  const style =
    avgHours > 60 ? 'Marathon Gamer'   :
    avgHours > 30 ? 'Dedicated Player' :
    avgHours > 10 ? 'Casual Explorer'  : 'Quick Adventurer'

  const platformCount = {}
  games.forEach(g => { platformCount[g.platform] = (platformCount[g.platform] || 0) + 1 })

  return { topGenre, avgRating, totalHours, avgHours, style, genreCount, platformCount }
}