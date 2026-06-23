// GameMind Recommender Engine — 100+ game database

export const GAME_DATABASE = [
  // ─── RPG ───────────────────────────────────────────────────────────────────
  { title: "Elden Ring", genre: "RPG", platform: "PC", avgHours: 80, rating: 5 },
  { title: "The Witcher 3: Wild Hunt", genre: "RPG", platform: "PC", avgHours: 100, rating: 5 },
  { title: "Baldur's Gate 3", genre: "RPG", platform: "PC", avgHours: 100, rating: 5 },
  { title: "Dark Souls III", genre: "RPG", platform: "PC", avgHours: 60, rating: 5 },
  { title: "Dark Souls Remastered", genre: "RPG", platform: "PC", avgHours: 50, rating: 5 },
  { title: "Persona 5 Royal", genre: "RPG", platform: "PS5", avgHours: 100, rating: 5 },
  { title: "Persona 4 Golden", genre: "RPG", platform: "PC", avgHours: 80, rating: 5 },
  { title: "Final Fantasy XVI", genre: "RPG", platform: "PS5", avgHours: 50, rating: 4 },
  { title: "Final Fantasy XIV", genre: "RPG", platform: "PC", avgHours: 500, rating: 5 },
  { title: "Dragon's Dogma 2", genre: "RPG", platform: "PC", avgHours: 55, rating: 4 },
  { title: "Lies of P", genre: "RPG", platform: "PC", avgHours: 40, rating: 4 },
  { title: "Metaphor: ReFantazio", genre: "RPG", platform: "PC", avgHours: 70, rating: 5 },
  { title: "Star Wars Jedi: Survivor", genre: "RPG", platform: "PC", avgHours: 35, rating: 4 },
  { title: "Cyberpunk 2077: Phantom Liberty", genre: "RPG", platform: "PC", avgHours: 25, rating: 5 },
  { title: "Divinity: Original Sin 2", genre: "RPG", platform: "PC", avgHours: 100, rating: 5 },
  { title: "Pathfinder: Wrath of the Righteous", genre: "RPG", platform: "PC", avgHours: 120, rating: 4 },
  { title: "Disco Elysium", genre: "RPG", platform: "PC", avgHours: 30, rating: 5 },
  { title: "Monster Hunter: World", genre: "RPG", platform: "PC", avgHours: 200, rating: 5 },
  { title: "Monster Hunter Rise", genre: "RPG", platform: "PC", avgHours: 150, rating: 4 },
  { title: "NieR: Automata", genre: "RPG", platform: "PC", avgHours: 40, rating: 5 },

  // ─── Action ────────────────────────────────────────────────────────────────
  { title: "God of War Ragnarök", genre: "Action", platform: "PS5", avgHours: 40, rating: 5 },
  { title: "God of War (2018)", genre: "Action", platform: "PC", avgHours: 30, rating: 5 },
  { title: "Ghost of Tsushima", genre: "Action", platform: "PS5", avgHours: 45, rating: 5 },
  { title: "Sekiro: Shadows Die Twice", genre: "Action", platform: "PC", avgHours: 50, rating: 5 },
  { title: "Devil May Cry 5", genre: "Action", platform: "PC", avgHours: 25, rating: 5 },
  { title: "Nioh 2", genre: "Action", platform: "PC", avgHours: 80, rating: 4 },
  { title: "Bayonetta 3", genre: "Action", platform: "Switch", avgHours: 20, rating: 4 },
  { title: "Hi-Fi Rush", genre: "Action", platform: "PC", avgHours: 12, rating: 5 },
  { title: "Black Myth: Wukong", genre: "Action", platform: "PC", avgHours: 40, rating: 5 },
  { title: "Sifu", genre: "Action", platform: "PC", avgHours: 15, rating: 4 },
  { title: "Batman: Arkham Knight", genre: "Action", platform: "PC", avgHours: 25, rating: 5 },
  { title: "Spider-Man 2", genre: "Action", platform: "PS5", avgHours: 20, rating: 5 },
  { title: "Spider-Man: Miles Morales", genre: "Action", platform: "PS5", avgHours: 15, rating: 5 },
  { title: "Returnal", genre: "Action", platform: "PS5", avgHours: 30, rating: 4 },
  { title: "Ghostrunner 2", genre: "Action", platform: "PC", avgHours: 12, rating: 4 },

  // ─── Adventure ─────────────────────────────────────────────────────────────
  { title: "The Legend of Zelda: Tears of the Kingdom", genre: "Adventure", platform: "Switch", avgHours: 80, rating: 5 },
  { title: "The Legend of Zelda: Breath of the Wild", genre: "Adventure", platform: "Switch", avgHours: 70, rating: 5 },
  { title: "Red Dead Redemption 2", genre: "Adventure", platform: "PC", avgHours: 90, rating: 5 },
  { title: "Hollow Knight", genre: "Adventure", platform: "PC", avgHours: 40, rating: 5 },
  { title: "Ori and the Will of the Wisps", genre: "Adventure", platform: "PC", avgHours: 12, rating: 5 },
  { title: "Death Stranding 2", genre: "Adventure", platform: "PS5", avgHours: 50, rating: 4 },
  { title: "Alan Wake 2", genre: "Adventure", platform: "PC", avgHours: 20, rating: 5 },
  { title: "Control", genre: "Adventure", platform: "PC", avgHours: 20, rating: 4 },
  { title: "A Plague Tale: Requiem", genre: "Adventure", platform: "PC", avgHours: 18, rating: 4 },
  { title: "A Plague Tale: Innocence", genre: "Adventure", platform: "PC", avgHours: 12, rating: 4 },
  { title: "Firewatch", genre: "Adventure", platform: "PC", avgHours: 5, rating: 4 },
  { title: "What Remains of Edith Finch", genre: "Adventure", platform: "PC", avgHours: 3, rating: 5 },
  { title: "Outer Wilds", genre: "Adventure", platform: "PC", avgHours: 15, rating: 5 },
  { title: "Tunic", genre: "Adventure", platform: "PC", avgHours: 15, rating: 5 },
  { title: "Death's Door", genre: "Adventure", platform: "PC", avgHours: 10, rating: 5 },

  // ─── FPS / Shooter ─────────────────────────────────────────────────────────
  { title: "Cyberpunk 2077", genre: "FPS", platform: "PC", avgHours: 70, rating: 5 },
  { title: "Doom Eternal", genre: "FPS", platform: "PC", avgHours: 25, rating: 5 },
  { title: "Doom (2016)", genre: "FPS", platform: "PC", avgHours: 15, rating: 5 },
  { title: "Halo Infinite", genre: "FPS", platform: "Xbox", avgHours: 30, rating: 4 },
  { title: "Titanfall 2", genre: "FPS", platform: "PC", avgHours: 15, rating: 5 },
  { title: "Deep Rock Galactic", genre: "FPS", platform: "PC", avgHours: 60, rating: 5 },
  { title: "Ultrakill", genre: "FPS", platform: "PC", avgHours: 20, rating: 5 },
  { title: "Splitgate 2", genre: "FPS", platform: "PC", avgHours: 30, rating: 4 },
  { title: "Amid Evil", genre: "FPS", platform: "PC", avgHours: 10, rating: 5 },
  { title: "Prodeus", genre: "FPS", platform: "PC", avgHours: 10, rating: 4 },
  { title: "Destiny 2", genre: "FPS", platform: "PC", avgHours: 200, rating: 4 },
  { title: "Warframe", genre: "FPS", platform: "PC", avgHours: 300, rating: 4 },
  { title: "Borderlands 3", genre: "FPS", platform: "PC", avgHours: 50, rating: 4 },

  // ─── Strategy ──────────────────────────────────────────────────────────────
  { title: "Civilization VI", genre: "Strategy", platform: "PC", avgHours: 200, rating: 4 },
  { title: "XCOM 2", genre: "Strategy", platform: "PC", avgHours: 70, rating: 5 },
  { title: "Into the Breach", genre: "Strategy", platform: "PC", avgHours: 30, rating: 5 },
  { title: "Age of Empires IV", genre: "Strategy", platform: "PC", avgHours: 80, rating: 4 },
  { title: "Total War: Warhammer III", genre: "Strategy", platform: "PC", avgHours: 120, rating: 4 },
  { title: "Frostpunk 2", genre: "Strategy", platform: "PC", avgHours: 40, rating: 5 },
  { title: "Against the Storm", genre: "Strategy", platform: "PC", avgHours: 50, rating: 5 },
  { title: "Crusader Kings III", genre: "Strategy", platform: "PC", avgHours: 200, rating: 5 },
  { title: "Stellaris", genre: "Strategy", platform: "PC", avgHours: 150, rating: 4 },
  { title: "Humankind", genre: "Strategy", platform: "PC", avgHours: 60, rating: 3 },
  { title: "Warhammer 40,000: Mechanicus", genre: "Strategy", platform: "PC", avgHours: 25, rating: 4 },
  { title: "Invisible Inc.", genre: "Strategy", platform: "PC", avgHours: 20, rating: 5 },

  // ─── Platformer ────────────────────────────────────────────────────────────
  { title: "Super Mario Odyssey", genre: "Platformer", platform: "Switch", avgHours: 25, rating: 5 },
  { title: "Celeste", genre: "Platformer", platform: "PC", avgHours: 15, rating: 5 },
  { title: "Astro's Playroom", genre: "Platformer", platform: "PS5", avgHours: 6, rating: 5 },
  { title: "Kirby and the Forgotten Land", genre: "Platformer", platform: "Switch", avgHours: 20, rating: 4 },
  { title: "Shovel Knight", genre: "Platformer", platform: "PC", avgHours: 12, rating: 5 },
  { title: "Metroid Dread", genre: "Platformer", platform: "Switch", avgHours: 15, rating: 5 },
  { title: "Cuphead", genre: "Platformer", platform: "PC", avgHours: 12, rating: 5 },
  { title: "Hollow Knight: Silksong", genre: "Platformer", platform: "PC", avgHours: 30, rating: 5 },
  { title: "Rayman Legends", genre: "Platformer", platform: "PC", avgHours: 12, rating: 5 },
  { title: "Crash Bandicoot 4", genre: "Platformer", platform: "PC", avgHours: 15, rating: 4 },

  // ─── Simulation / Building ─────────────────────────────────────────────────
  { title: "Stardew Valley", genre: "Simulation", platform: "PC", avgHours: 100, rating: 5 },
  { title: "Animal Crossing: New Horizons", genre: "Simulation", platform: "Switch", avgHours: 200, rating: 4 },
  { title: "Planet Zoo", genre: "Simulation", platform: "PC", avgHours: 60, rating: 4 },
  { title: "Dave the Diver", genre: "Simulation", platform: "PC", avgHours: 25, rating: 5 },
  { title: "Balatro", genre: "Simulation", platform: "PC", avgHours: 40, rating: 5 },
  { title: "Factorio", genre: "Simulation", platform: "PC", avgHours: 300, rating: 5 },
  { title: "Satisfactory", genre: "Simulation", platform: "PC", avgHours: 200, rating: 5 },
  { title: "Dyson Sphere Program", genre: "Simulation", platform: "PC", avgHours: 80, rating: 5 },
  { title: "Vampire Survivors", genre: "Simulation", platform: "PC", avgHours: 30, rating: 5 },
  { title: "Hades", genre: "Simulation", platform: "PC", avgHours: 50, rating: 5 },
  { title: "Hades II", genre: "Simulation", platform: "PC", avgHours: 50, rating: 5 },
  { title: "Slay the Spire", genre: "Simulation", platform: "PC", avgHours: 80, rating: 5 },
  { title: "Loop Hero", genre: "Simulation", platform: "PC", avgHours: 20, rating: 4 },
  { title: "Cult of the Lamb", genre: "Simulation", platform: "PC", avgHours: 20, rating: 4 },
  { title: "Dredge", genre: "Simulation", platform: "PC", avgHours: 12, rating: 4 },

  // ─── Horror / Survival ─────────────────────────────────────────────────────
  { title: "Resident Evil 4 Remake", genre: "Horror", platform: "PC", avgHours: 18, rating: 5 },
  { title: "Resident Evil Village", genre: "Horror", platform: "PC", avgHours: 12, rating: 4 },
  { title: "Resident Evil 2 Remake", genre: "Horror", platform: "PC", avgHours: 10, rating: 5 },
  { title: "Dead Space Remake", genre: "Horror", platform: "PC", avgHours: 14, rating: 5 },
  { title: "Subnautica", genre: "Horror", platform: "PC", avgHours: 50, rating: 5 },
  { title: "Subnautica: Below Zero", genre: "Horror", platform: "PC", avgHours: 25, rating: 4 },
  { title: "The Forest", genre: "Horror", platform: "PC", avgHours: 30, rating: 4 },
  { title: "Sons of the Forest", genre: "Horror", platform: "PC", avgHours: 30, rating: 4 },
  { title: "Lethal Company", genre: "Horror", platform: "PC", avgHours: 40, rating: 5 },
  { title: "Phasmophobia", genre: "Horror", platform: "PC", avgHours: 50, rating: 4 },

  // ─── Racing ────────────────────────────────────────────────────────────────
  { title: "Forza Horizon 5", genre: "Racing", platform: "Xbox", avgHours: 60, rating: 5 },
  { title: "Forza Horizon 4", genre: "Racing", platform: "PC", avgHours: 60, rating: 5 },
  { title: "Gran Turismo 7", genre: "Racing", platform: "PS5", avgHours: 80, rating: 4 },
  { title: "F1 24", genre: "Racing", platform: "PC", avgHours: 50, rating: 4 },
  { title: "Wreckfest", genre: "Racing", platform: "PC", avgHours: 30, rating: 4 },
  { title: "Need for Speed Unbound", genre: "Racing", platform: "PC", avgHours: 25, rating: 3 },

  // ─── Sports ────────────────────────────────────────────────────────────────
  { title: "EA Sports FC 25", genre: "Sports", platform: "PS5", avgHours: 100, rating: 3 },
  { title: "NBA 2K25", genre: "Sports", platform: "PS5", avgHours: 60, rating: 3 },
  { title: "WWE 2K24", genre: "Sports", platform: "PS5", avgHours: 40, rating: 3 },
  { title: "Rocket League", genre: "Sports", platform: "PC", avgHours: 200, rating: 5 },
];

export function getTasteProfile(games) {
  if (games.length === 0) return null;

  const genreCount = {};
  const platformCount = {};
  const statusCount = {};
  let totalRating = 0;
  let totalHours = 0;

  games.forEach((g) => {
    genreCount[g.genre] = (genreCount[g.genre] || 0) + 1;
    platformCount[g.platform] = (platformCount[g.platform] || 0) + 1;
    statusCount[g.status || "Completed"] = (statusCount[g.status || "Completed"] || 0) + 1;
    totalRating += g.rating;
    totalHours += g.hoursPlayed;
  });

  const topGenre = Object.entries(genreCount).sort((a, b) => b[1] - a[1])[0][0];
  const topPlatform = Object.entries(platformCount).sort((a, b) => b[1] - a[1])[0][0];
  const avgRating = totalRating / games.length;
  const avgHours = totalHours / games.length;

  let gamerStyle;
  if (avgHours >= 50) gamerStyle = "Marathon";
  else if (avgHours >= 20) gamerStyle = "Dedicated";
  else if (avgHours >= 8) gamerStyle = "Casual";
  else gamerStyle = "Quick";

  return {
    topGenre,
    topPlatform,
    avgRating: avgRating.toFixed(1),
    avgHours: avgHours.toFixed(0),
    totalHours,
    gamerStyle,
    genreCount,
    platformCount,
    statusCount,
  };
}

export function getRecommendations(games) {
  if (games.length === 0) return [];

  const profile = getTasteProfile(games);
  const loggedTitles = new Set(games.map((g) => g.title.toLowerCase()));

  // Build genre weight from user ratings, not just count
  const genreWeight = {};
  games.forEach((g) => {
    genreWeight[g.genre] = (genreWeight[g.genre] || 0) + g.rating;
  });

  const scored = GAME_DATABASE.filter(
    (game) => !loggedTitles.has(game.title.toLowerCase())
  ).map((game) => {
    let score = 0;

    // Genre match weighted by user's rating investment
    if (genreWeight[game.genre]) score += Math.min(genreWeight[game.genre] * 4, 50);

    // Platform match
    if (game.platform === profile.topPlatform) score += 20;

    // Hours affinity
    const hoursDiff = Math.abs(game.avgHours - parseFloat(profile.avgHours));
    score += Math.max(0, 20 - hoursDiff * 0.3);

    // Quality signal
    score += (game.rating - 3) * 10;

    return { ...game, score };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, 8);
}