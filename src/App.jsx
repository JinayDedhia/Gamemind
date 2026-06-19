import { useState } from 'react'
import { GENRES, PLATFORMS } from './data/genres'
import { getRecommendations, getTasteProfile } from './utils/recommender'

const TABS = ['Library', 'Add Game', 'Stats', 'Recommendations']

const emptyForm = () => ({
  title: '', genre: GENRES[0], platform: PLATFORMS[0],
  rating: 3, hours: 10, notes: ''
})

function StarRating({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onClick={() => onChange(star)}
          className={`text-2xl ${star <= value ? 'text-yellow-400' : 'text-gray-600'}`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

function GameCard({ game, onDelete, onEdit }) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col gap-2 animate-fadeIn">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-white text-lg">{game.title}</h3>
        {confirmDelete ? (
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-xs">Delete?</span>
            <button
              onClick={() => onDelete(game.id)}
              className="text-red-400 hover:text-red-300 text-xs font-semibold"
            >
              Yes
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-gray-400 hover:text-white text-xs font-semibold"
            >
              No
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={() => onEdit(game)} className="text-gray-600 hover:text-purple-400 text-sm">✎</button>
            <button onClick={() => setConfirmDelete(true)} className="text-gray-600 hover:text-red-400 text-sm">✕</button>
          </div>
        )}
      </div>
      <div className="flex gap-2 flex-wrap">
        <span className="bg-purple-900 text-purple-300 text-xs px-2 py-1 rounded-full">{game.genre}</span>
        <span className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-full">{game.platform}</span>
      </div>
      <div className="flex justify-between items-center mt-1">
        <div className="flex gap-1">
          {[1,2,3,4,5].map(s => (
            <span key={s} className={s <= game.rating ? 'text-yellow-400' : 'text-gray-700'}>★</span>
          ))}
        </div>
        <span className="text-gray-400 text-sm">{game.hours}h played</span>
      </div>
      {game.notes && <p className="text-gray-500 text-sm italic">"{game.notes}"</p>}
    </div>
  )
}

function AddGameForm({ onAdd, onUpdate, games, editingGame, onCancelEdit }) {
  const [form, setForm] = useState(() => editingGame ? { ...editingGame } : emptyForm())
  const [duplicateMatch, setDuplicateMatch] = useState(null)
  const [titleError, setTitleError] = useState('')

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setTitleError('Please enter a game title')
      return
    }

    if (!duplicateMatch) {
      const existing = games.find(
        g => g.id !== editingGame?.id && g.title.trim().toLowerCase() === form.title.trim().toLowerCase()
      )
      if (existing) {
        setDuplicateMatch(existing)
        return
      }
    }

    if (editingGame) {
      onUpdate({ ...form, id: editingGame.id, addedAt: editingGame.addedAt })
    } else {
      onAdd({ ...form, id: Date.now(), addedAt: new Date().toLocaleDateString() })
    }
    setForm(emptyForm())
    setDuplicateMatch(null)
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 max-w-xl mx-auto flex flex-col gap-4">
      <h2 className="text-xl font-bold text-white">{editingGame ? 'Edit Game' : 'Log a Game'}</h2>

      <div>
        <label className="text-gray-400 text-sm mb-1 block">Game Title</label>
        <input
          className={`w-full bg-gray-800 border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500 ${titleError ? 'border-red-500' : 'border-gray-700'}`}
          placeholder="e.g. Elden Ring"
          value={form.title}
          onChange={e => { setForm({...form, title: e.target.value}); setDuplicateMatch(null); setTitleError('') }}
        />
        {titleError && <p className="text-red-400 text-xs mt-1">{titleError}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-gray-400 text-sm mb-1 block">Genre</label>
          <select
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
            value={form.genre}
            onChange={e => setForm({...form, genre: e.target.value})}
          >
            {GENRES.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label className="text-gray-400 text-sm mb-1 block">Platform</label>
          <select
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
            value={form.platform}
            onChange={e => setForm({...form, platform: e.target.value})}
          >
            {PLATFORMS.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="text-gray-400 text-sm mb-1 block">Your Rating</label>
        <StarRating value={form.rating} onChange={r => setForm({...form, rating: r})} />
      </div>

      <div>
        <label className="text-gray-400 text-sm mb-1 block">Hours Played: {form.hours}h</label>
        <input
          type="range" min="1" max="500" value={form.hours}
          onChange={e => setForm({...form, hours: Number(e.target.value)})}
          className="w-full accent-purple-500"
        />
      </div>

      <div>
        <label className="text-gray-400 text-sm mb-1 block">Notes (optional)</label>
        <textarea
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500 resize-none"
          placeholder="What did you think?"
          rows={2}
          value={form.notes}
          onChange={e => setForm({...form, notes: e.target.value})}
        />
      </div>

      {duplicateMatch && (
        <div className="bg-yellow-950 border border-yellow-700 rounded-lg p-3 flex flex-col gap-2">
          <p className="text-yellow-300 text-sm">
            You've already logged <span className="font-semibold">{duplicateMatch.title}</span> ({duplicateMatch.platform}, rated {duplicateMatch.rating}/5, {duplicateMatch.hours}h). {editingGame ? 'Save this entry anyway?' : 'Add this as a separate entry anyway?'}
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              Add Anyway
            </button>
            <button
              onClick={() => setDuplicateMatch(null)}
              className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleSubmit}
          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-colors"
        >
          {editingGame ? 'Save Changes' : 'Add to Library'}
        </button>
        {editingGame && (
          <button
            onClick={onCancelEdit}
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}

const BADGES = [
  {
    id: 'perfectionist',
    emoji: '⭐',
    name: 'Perfectionist',
    desc: 'Give a game 5 stars',
    earned: games => games.some(g => g.rating === 5),
  },
  {
    id: 'library-builder',
    emoji: '🗂️',
    name: 'Library Builder',
    desc: 'Log 10+ games',
    earned: games => games.length >= 10,
  },
  {
    id: 'hundred-hour',
    emoji: '⏱️',
    name: '100-Hour Club',
    desc: 'Log 100+ total hours',
    earned: games => games.reduce((s, g) => s + g.hours, 0) >= 100,
  },
  {
    id: 'genre-explorer',
    emoji: '🌍',
    name: 'Genre Explorer',
    desc: 'Play 5+ different genres',
    earned: games => new Set(games.map(g => g.genre)).size >= 5,
  },
  {
    id: 'platform-hopper',
    emoji: '🎮',
    name: 'Platform Hopper',
    desc: 'Play on 3+ platforms',
    earned: games => new Set(games.map(g => g.platform)).size >= 3,
  },
  {
    id: 'devoted-fan',
    emoji: '🔥',
    name: 'Devoted Fan',
    desc: 'Spend 80+ hours on one game',
    earned: games => games.some(g => g.hours >= 80),
  },
  {
    id: 'sharp-critic',
    emoji: '🎯',
    name: 'Sharp Critic',
    desc: 'Maintain a 4.5+ avg rating (3+ games)',
    earned: games => games.length >= 3 && (games.reduce((s, g) => s + g.rating, 0) / games.length) >= 4.5,
  },
  {
    id: 'completionist',
    emoji: '📚',
    name: 'Completionist',
    desc: 'Log 20+ games',
    earned: games => games.length >= 20,
  },
]

function Stats({ games }) {
  const profile = getTasteProfile(games)
  if (!profile) return (
    <div className="text-center text-gray-500 mt-20">Add some games first to see your taste profile!</div>
  )

  const maxGenreCount = Math.max(...Object.values(profile.genreCount))
  const maxPlatformCount = Math.max(...Object.values(profile.platformCount))

  const downloadProfileCard = () => {
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const earnedBadges = BADGES.filter(b => b.earned(games))
    const badgeText = earnedBadges.slice(0, 6).map(b => b.emoji).join('  ')

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="288">
  <rect width="520" height="288" fill="#030712" rx="16"/>
  <rect x="1.5" y="1.5" width="517" height="285" fill="none" stroke="#581c87" stroke-width="1.5" rx="14.5"/>
  <text x="28" y="46" font-family="system-ui,-apple-system,sans-serif" font-size="18" font-weight="700" fill="#a855f7">&#127918; GameMind</text>
  <text x="28" y="65" font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="#6b7280">Your Personal Taste Profile</text>
  <line x1="28" y1="78" x2="492" y2="78" stroke="#1f2937" stroke-width="1"/>
  <text x="28" y="108" font-family="system-ui,-apple-system,sans-serif" font-size="22" font-weight="700" fill="#ffffff">${esc(profile.style)}</text>
  <text x="28" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#6b7280">TOP GENRE</text>
  <text x="28" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${esc(profile.topGenre)}</text>
  <text x="180" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#6b7280">AVG RATING</text>
  <text x="180" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${esc(profile.avgRating)} / 5</text>
  <text x="320" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#6b7280">TOTAL HOURS</text>
  <text x="320" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${esc(profile.totalHours)}h</text>
  <text x="440" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#6b7280">GAMES</text>
  <text x="440" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${games.length}</text>
  <line x1="28" y1="174" x2="492" y2="174" stroke="#1f2937" stroke-width="1"/>
  <text x="28" y="196" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#6b7280">ACHIEVEMENTS</text>
  <text x="28" y="224" font-family="system-ui,-apple-system,sans-serif" font-size="22">${badgeText || '— keep playing to earn badges!'}</text>
  <line x1="28" y1="244" x2="492" y2="244" stroke="#111827" stroke-width="1"/>
  <text x="28" y="266" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#374151">gamemind.vercel.app</text>
  <text x="492" y="266" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#374151" text-anchor="end">${new Date().toLocaleDateString()}</text>
</svg>`

    const blob = new Blob([svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'gamemind-profile.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-6 max-w-xl mx-auto">

      {/* Header row with download button */}
      <div className="flex items-center justify-between">
        <h2 className="text-white font-bold text-lg">Taste Profile</h2>
        <button
          onClick={downloadProfileCard}
          className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium px-3 py-2 rounded-lg transition-colors border border-gray-700"
        >
          ↓ Download Card
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Gamer Style', value: profile.style },
          { label: 'Top Genre', value: profile.topGenre },
          { label: 'Avg Rating', value: `${profile.avgRating} / 5` },
          { label: 'Total Hours', value: `${profile.totalHours}h` },
        ].map(stat => (
          <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">{stat.label}</p>
            <p className="text-white font-bold text-lg mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Genre breakdown */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h3 className="text-white font-semibold mb-4">Genre Breakdown</h3>
        <div className="flex flex-col gap-3">
          {Object.entries(profile.genreCount)
            .sort((a, b) => b[1] - a[1])
            .map(([genre, count]) => (
              <div key={genre} className="flex items-center gap-3">
                <span className="text-gray-400 text-sm w-28 shrink-0">{genre}</span>
                <div className="flex-1 bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full transition-all"
                    style={{ width: `${(count / maxGenreCount) * 100}%` }}
                  />
                </div>
                <span className="text-gray-500 text-sm w-4 text-right">{count}</span>
              </div>
            ))}
        </div>
      </div>

      {/* Platform breakdown */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h3 className="text-white font-semibold mb-4">Platform Breakdown</h3>
        <div className="flex flex-col gap-3">
          {Object.entries(profile.platformCount)
            .sort((a, b) => b[1] - a[1])
            .map(([platform, count]) => (
              <div key={platform} className="flex items-center gap-3">
                <span className="text-gray-400 text-sm w-28 shrink-0">{platform}</span>
                <div className="flex-1 bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-teal-500 h-2 rounded-full transition-all"
                    style={{ width: `${(count / maxPlatformCount) * 100}%` }}
                  />
                </div>
                <span className="text-gray-500 text-sm w-4 text-right">{count}</span>
              </div>
            ))}
        </div>
      </div>

      {/* Achievement badges */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h3 className="text-white font-semibold mb-4">Achievements</h3>
        <div className="grid grid-cols-2 gap-3">
          {BADGES.map(badge => {
            const isEarned = badge.earned(games)
            return (
              <div
                key={badge.id}
                className={`flex items-center gap-3 rounded-lg p-3 border transition-colors ${
                  isEarned
                    ? 'bg-purple-950 border-purple-700'
                    : 'bg-gray-800 border-gray-700 opacity-40'
                }`}
              >
                <span className="text-2xl">{badge.emoji}</span>
                <div>
                  <p className={`text-sm font-semibold ${isEarned ? 'text-white' : 'text-gray-400'}`}>
                    {badge.name}
                  </p>
                  <p className="text-gray-500 text-xs">{badge.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}

function Recommendations({ games }) {
  const recs = getRecommendations(games)
  if (games.length < 2) return (
    <div className="text-center text-gray-500 mt-20">Add at least 2 games to get recommendations!</div>
  )

  return (
    <div className="flex flex-col gap-4 max-w-xl mx-auto">
      <p className="text-gray-400 text-sm">Based on your taste profile — games you'll probably love:</p>
      {recs.map((game, i) => (
        <div key={game.title} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4">
          <div className="text-2xl font-bold text-purple-400 w-8">#{i + 1}</div>
          <div className="flex-1">
            <h3 className="text-white font-semibold">{game.title}</h3>
            <div className="flex gap-2 mt-1">
              <span className="bg-purple-900 text-purple-300 text-xs px-2 py-1 rounded-full">{game.genre}</span>
              <span className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-full">{game.platform}</span>
              <span className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-full">~{game.hours}h</span>
            </div>
          </div>
          <div className="text-yellow-400 font-bold">{game.rating}/5</div>
        </div>
      ))}
    </div>
  )
}

function App() {
  const [tab, setTab] = useState('Library')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('recent')
  const [genreFilter, setGenreFilter] = useState('All')
  const [platformFilter, setPlatformFilter] = useState('All')
  const [editingGame, setEditingGame] = useState(null)
  const [pendingImport, setPendingImport] = useState(null)
  const [importError, setImportError] = useState('')
  const [games, setGames] = useState(() => {
  const saved = localStorage.getItem('gamemind-games')
  return saved ? JSON.parse(saved) : []
})
  const addGame = game => {
  setGames(prev => {
    const updated = [game, ...prev]
    localStorage.setItem('gamemind-games', JSON.stringify(updated))
    return updated
  })
  setTab('Library')
}

  const deleteGame = id => {
    setGames(prev => {
      const updated = prev.filter(g => g.id !== id)
      localStorage.setItem('gamemind-games', JSON.stringify(updated))
      return updated
    })
  }

  const updateGame = updatedGame => {
    setGames(prev => {
      const updated = prev.map(g => g.id === updatedGame.id ? updatedGame : g)
      localStorage.setItem('gamemind-games', JSON.stringify(updated))
      return updated
    })
    setEditingGame(null)
    setTab('Library')
  }

  const startEdit = game => {
    setEditingGame(game)
    setTab('Add Game')
  }

  const cancelEdit = () => {
    setEditingGame(null)
    setTab('Library')
  }

  const exportGames = () => {
    const json = JSON.stringify(games, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'gamemind-library.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportClick = () => {
    setImportError('')
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = e => {
      const file = e.target.files[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result)
          if (!Array.isArray(parsed)) throw new Error()
          const valid = parsed
            .filter(g =>
              typeof g.title === 'string' && g.title.trim() &&
              typeof g.genre === 'string' &&
              typeof g.platform === 'string' &&
              typeof g.rating === 'number' &&
              typeof g.hours === 'number'
            )
            .map(g => ({
              ...g,
              id: g.id || Date.now() + Math.random(),
              addedAt: g.addedAt || new Date().toLocaleDateString(),
            }))
          if (valid.length === 0) throw new Error()
          setPendingImport(valid)
        } catch {
          setImportError('Could not read file — make sure it was exported from GameMind.')
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  const confirmImportReplace = () => {
    setGames(pendingImport)
    localStorage.setItem('gamemind-games', JSON.stringify(pendingImport))
    setPendingImport(null)
  }

  const confirmImportMerge = () => {
    setGames(prev => {
      const existingTitles = new Set(prev.map(g => g.title.trim().toLowerCase()))
      const incoming = pendingImport.filter(g => !existingTitles.has(g.title.trim().toLowerCase()))
      const merged = [...incoming, ...prev]
      localStorage.setItem('gamemind-games', JSON.stringify(merged))
      return merged
    })
    setPendingImport(null)
  }

  const filteredGames = games
    .filter(g => {
      const q = search.trim().toLowerCase()
      const matchesSearch = !q ||
        g.title.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.platform.toLowerCase().includes(q)
      const matchesGenre = genreFilter === 'All' || g.genre === genreFilter
      const matchesPlatform = platformFilter === 'All' || g.platform === platformFilter
      return matchesSearch && matchesGenre && matchesPlatform
    })
    .sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating
      if (sortBy === 'hours-desc') return b.hours - a.hours
      if (sortBy === 'title-asc') return a.title.localeCompare(b.title)
      return 0 // 'recent' — preserves existing (newest-first) order
    })

  const hasActiveFilters = search.trim() !== '' || genreFilter !== 'All' || platformFilter !== 'All'

  const clearFilters = () => {
    setSearch('')
    setGenreFilter('All')
    setPlatformFilter('All')
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 px-6 py-4">
        <h1 className="text-2xl font-bold text-purple-400">🎮 GameMind</h1>
        <p className="text-gray-400 text-sm">Your personal game taste analyzer</p>
      </header>

      <nav className="border-b border-gray-800 px-6">
        <div className="flex gap-1">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); if (t !== 'Add Game') setEditingGame(null) }}
              className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                tab === t
                  ? 'border-purple-500 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {tab === 'Library' && (
          <div className="flex flex-col gap-4">

            {/* Search / filter / export / import row */}
            <div className="flex flex-wrap items-center gap-3">
              {games.length > 0 && (
                <>
                  <input
                    type="text"
                    placeholder="Search by title, genre, or platform..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="flex-1 min-w-[200px] bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                  <select
                    value={genreFilter}
                    onChange={e => setGenreFilter(e.target.value)}
                    className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="All">All Genres</option>
                    {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                  <select
                    value={platformFilter}
                    onChange={e => setPlatformFilter(e.target.value)}
                    className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="All">All Platforms</option>
                    {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="recent">Recently Added</option>
                    <option value="rating-desc">Highest Rated</option>
                    <option value="hours-desc">Most Hours</option>
                    <option value="title-asc">Title (A–Z)</option>
                  </select>
                </>
              )}
              <div className="flex gap-2 ml-auto">
                {games.length > 0 && (
                  <button
                    onClick={exportGames}
                    className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium px-3 py-2 rounded-lg transition-colors border border-gray-700"
                  >
                    ↓ Export JSON
                  </button>
                )}
                <button
                  onClick={handleImportClick}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium px-3 py-2 rounded-lg transition-colors border border-gray-700"
                >
                  ↑ Import JSON
                </button>
              </div>
            </div>

            {/* Import error */}
            {importError && (
              <p className="text-red-400 text-sm">{importError}</p>
            )}

            {/* Import confirmation */}
            {pendingImport && (
              <div className="bg-teal-950 border border-teal-700 rounded-lg p-4 flex flex-col gap-3 animate-fadeIn">
                <p className="text-teal-300 text-sm">
                  Found <span className="font-semibold">{pendingImport.length} games</span> in the file. How would you like to import?
                </p>
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={confirmImportReplace}
                    className="bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Replace Library
                  </button>
                  <button
                    onClick={confirmImportMerge}
                    className="bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Merge (skip duplicates)
                  </button>
                  <button
                    onClick={() => setPendingImport(null)}
                    className="text-gray-400 hover:text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Game grid / empty states */}
            {games.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">No games yet — go add some!</div>
            ) : filteredGames.length === 0 ? (
              <div className="text-center text-gray-500 mt-20 flex flex-col items-center gap-3">
                <p>No games match your filters</p>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="text-purple-400 hover:text-purple-300 text-sm font-semibold">
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGames.map(g => <GameCard key={g.id} game={g} onDelete={deleteGame} onEdit={startEdit} />)}
              </div>
            )}
          </div>
        )}
        {tab === 'Add Game' && <AddGameForm key={editingGame?.id ?? 'new'} onAdd={addGame} onUpdate={updateGame} games={games} editingGame={editingGame} onCancelEdit={cancelEdit} />}
        {tab === 'Stats' && <Stats games={games} />}
        {tab === 'Recommendations' && <Recommendations games={games} />}
      </main>
    </div>
  )
}

export default App