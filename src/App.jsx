import { useState } from 'react'
import { GENRES, PLATFORMS } from './data/genres'
import { getRecommendations, getTasteProfile } from './utils/recommender'

const TABS = ['Library', 'Add Game', 'Stats', 'Recommendations']

const GENRE_COLORS = {
  'Action':        { bg: 'bg-[#2d1515]', text: 'text-[#f87171]',  bar: '#f87171' },
  'RPG':           { bg: 'bg-[#1e1535]', text: 'text-[#a78bfa]',  bar: '#a78bfa' },
  'Strategy':      { bg: 'bg-[#111d35]', text: 'text-[#60a5fa]',  bar: '#60a5fa' },
  'Shooter':       { bg: 'bg-[#2d1a10]', text: 'text-[#fb923c]',  bar: '#fb923c' },
  'Sports':        { bg: 'bg-[#0f2015]', text: 'text-[#4ade80]',  bar: '#4ade80' },
  'Horror':        { bg: 'bg-[#2d1010]', text: 'text-[#fca5a5]',  bar: '#fca5a5' },
  'Puzzle':        { bg: 'bg-[#2d2510]', text: 'text-[#fde047]',  bar: '#fde047' },
  'Simulation':    { bg: 'bg-[#0f1f1a]', text: 'text-[#6ee7b7]',  bar: '#6ee7b7' },
  'Fighting':      { bg: 'bg-[#2d1020]', text: 'text-[#fb7185]',  bar: '#fb7185' },
  'Adventure':     { bg: 'bg-[#2d2010]', text: 'text-[#fbbf24]',  bar: '#fbbf24' },
  'Platformer':    { bg: 'bg-[#0f1e2d]', text: 'text-[#38bdf8]',  bar: '#38bdf8' },
  'MOBA':          { bg: 'bg-[#1e1035]', text: 'text-[#d8b4fe]',  bar: '#d8b4fe' },
  'Battle Royale': { bg: 'bg-[#1a2510]', text: 'text-[#bef264]',  bar: '#bef264' },
}

const PLATFORM_COLORS = {
  'PC':              { bg: 'bg-[#111d35]', text: 'text-[#93c5fd]', bar: '#93c5fd' },
  'PlayStation':     { bg: 'bg-[#0f1835]', text: 'text-[#818cf8]', bar: '#818cf8' },
  'Xbox':            { bg: 'bg-[#0f2015]', text: 'text-[#86efac]', bar: '#86efac' },
  'Nintendo Switch': { bg: 'bg-[#2d1515]', text: 'text-[#fda4af]', bar: '#fda4af' },
  'Mobile':          { bg: 'bg-[#0f1e28]', text: 'text-[#67e8f9]', bar: '#67e8f9' },
}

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
          className={`text-2xl transition-colors ${star <= value ? 'text-amber-400' : 'text-[#2a2f45]'}`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

function GameCard({ game, onDelete, onEdit, onToggleFavourite }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const gc = GENRE_COLORS[game.genre]   || { bg: 'bg-[#1e2235]', text: 'text-gray-300' }
  const pc = PLATFORM_COLORS[game.platform] || { bg: 'bg-[#1e2235]', text: 'text-gray-300' }

  return (
    <div className="bg-[#12151f] border border-[#1e2235] rounded-xl p-4 flex flex-col gap-3 animate-fadeIn hover:border-[#2d3158] transition-colors">
      <div className="flex justify-between items-start gap-2">
        <h3 className="font-bold text-white text-sm leading-snug">{game.title}</h3>
        {confirmDelete ? (
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[#4a5568] text-xs">Delete?</span>
            <button onClick={() => onDelete(game.id)} className="text-red-400 hover:text-red-300 text-xs font-semibold">Yes</button>
            <button onClick={() => setConfirmDelete(false)} className="text-[#8892a4] hover:text-white text-xs font-semibold">No</button>
          </div>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onToggleFavourite(game.id)}
              className={`text-sm transition-colors ${game.favourite ? 'text-pink-400' : 'text-[#2a2f45] hover:text-pink-400'}`}
            >
              {game.favourite ? '♥' : '♡'}
            </button>
            <button onClick={() => onEdit(game)} className="text-[#2a2f45] hover:text-violet-400 text-sm transition-colors">✎</button>
            <button onClick={() => setConfirmDelete(true)} className="text-[#2a2f45] hover:text-red-400 text-sm transition-colors">✕</button>
          </div>
        )}
      </div>

      <div className="flex gap-2 flex-wrap">
        <span className={`${gc.bg} ${gc.text} text-xs px-2 py-0.5 rounded-full font-medium`}>{game.genre}</span>
        <span className={`${pc.bg} ${pc.text} text-xs px-2 py-0.5 rounded-full font-medium`}>{game.platform}</span>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex gap-0.5">
          {[1,2,3,4,5].map(s => (
            <span key={s} className={`text-sm ${s <= game.rating ? 'text-amber-400' : 'text-[#2a2f45]'}`}>★</span>
          ))}
        </div>
        <span className="text-[#4a5568] text-xs font-mono">{game.hours}h</span>
      </div>

      {game.notes && (
        <p className="text-[#4a5568] text-xs italic border-t border-[#1e2235] pt-2 leading-relaxed">"{game.notes}"</p>
      )}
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
      if (existing) { setDuplicateMatch(existing); return }
    }
    if (editingGame) {
      onUpdate({ ...form, id: editingGame.id, addedAt: editingGame.addedAt })
    } else {
      onAdd({ ...form, id: Date.now(), addedAt: new Date().toLocaleDateString() })
    }
    setForm(emptyForm())
    setDuplicateMatch(null)
  }

  const inputClass = 'w-full bg-[#0d0f1a] border border-[#1e2235] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-violet-500 placeholder-[#4a5568] transition-colors'
  const labelClass = 'text-[#8892a4] text-xs font-medium uppercase tracking-wide mb-1.5 block'

  return (
    <div className="bg-[#12151f] border border-[#1e2235] rounded-xl p-6 max-w-xl mx-auto flex flex-col gap-5">
      <h2 className="text-base font-bold text-white">{editingGame ? 'Edit Game' : 'Log a Game'}</h2>

      <div>
        <label className={labelClass}>Game Title</label>
        <input
          className={`${inputClass} ${titleError ? 'border-red-500' : ''}`}
          placeholder="e.g. Elden Ring"
          value={form.title}
          onChange={e => { setForm({...form, title: e.target.value}); setDuplicateMatch(null); setTitleError('') }}
        />
        {titleError && <p className="text-red-400 text-xs mt-1">{titleError}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Genre</label>
          <select className={inputClass} value={form.genre} onChange={e => setForm({...form, genre: e.target.value})}>
            {GENRES.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Platform</label>
          <select className={inputClass} value={form.platform} onChange={e => setForm({...form, platform: e.target.value})}>
            {PLATFORMS.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Your Rating</label>
        <StarRating value={form.rating} onChange={r => setForm({...form, rating: r})} />
      </div>

      <div>
        <label className={labelClass}>
          Hours Played — <span className="text-white font-semibold">{form.hours}h</span>
        </label>
        <input
          type="range" min="1" max="500" value={form.hours}
          onChange={e => setForm({...form, hours: Number(e.target.value)})}
          className="w-full accent-violet-500 mt-1"
        />
      </div>

      <div>
        <label className={labelClass}>Notes (optional)</label>
        <textarea
          className={`${inputClass} resize-none`}
          placeholder="What did you think?"
          rows={2}
          value={form.notes}
          onChange={e => setForm({...form, notes: e.target.value})}
        />
      </div>

      {duplicateMatch && (
        <div className="bg-amber-950/40 border border-amber-700/50 rounded-lg p-3 flex flex-col gap-2">
          <p className="text-amber-300 text-sm">
            Already logged <span className="font-semibold">{duplicateMatch.title}</span> ({duplicateMatch.platform}, {duplicateMatch.rating}/5, {duplicateMatch.hours}h). {editingGame ? 'Save anyway?' : 'Add as a separate entry?'}
          </p>
          <div className="flex gap-2">
            <button onClick={handleSubmit} className="bg-amber-700 hover:bg-amber-600 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors">
              {editingGame ? 'Save Anyway' : 'Add Anyway'}
            </button>
            <button onClick={() => setDuplicateMatch(null)} className="bg-[#1e2235] hover:bg-[#2d3158] text-[#8892a4] text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleSubmit}
          className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
        >
          {editingGame ? 'Save Changes' : 'Add to Library'}
        </button>
        {editingGame && (
          <button
            onClick={onCancelEdit}
            className="bg-[#1e2235] hover:bg-[#2d3158] text-[#8892a4] font-semibold py-2.5 px-4 rounded-lg transition-colors text-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}

const BADGES = [
  { id: 'perfectionist',   emoji: '⭐', name: 'Perfectionist',   desc: 'Give a game 5 stars',                    earned: gs => gs.some(g => g.rating === 5) },
  { id: 'library-builder', emoji: '🗂️', name: 'Library Builder', desc: 'Log 10+ games',                          earned: gs => gs.length >= 10 },
  { id: 'hundred-hour',    emoji: '⏱️', name: '100-Hour Club',   desc: 'Log 100+ total hours',                   earned: gs => gs.reduce((s,g) => s+g.hours,0) >= 100 },
  { id: 'genre-explorer',  emoji: '🌍', name: 'Genre Explorer',  desc: 'Play 5+ different genres',               earned: gs => new Set(gs.map(g=>g.genre)).size >= 5 },
  { id: 'platform-hopper', emoji: '🎮', name: 'Platform Hopper', desc: 'Play on 3+ platforms',                   earned: gs => new Set(gs.map(g=>g.platform)).size >= 3 },
  { id: 'devoted-fan',     emoji: '🔥', name: 'Devoted Fan',     desc: 'Spend 80+ hours on one game',            earned: gs => gs.some(g => g.hours >= 80) },
  { id: 'sharp-critic',    emoji: '🎯', name: 'Sharp Critic',    desc: 'Maintain 4.5+ avg rating (3+ games)',    earned: gs => gs.length >= 3 && (gs.reduce((s,g)=>s+g.rating,0)/gs.length) >= 4.5 },
  { id: 'completionist',   emoji: '📚', name: 'Completionist',   desc: 'Log 20+ games',                          earned: gs => gs.length >= 20 },
]

function Stats({ games }) {
  const profile = getTasteProfile(games)
  if (!profile) return (
    <div className="text-center text-[#4a5568] mt-20">Log some games first to see your taste profile.</div>
  )

  const maxGenreCount    = Math.max(...Object.values(profile.genreCount))
  const maxPlatformCount = Math.max(...Object.values(profile.platformCount))

  const downloadProfileCard = () => {
    const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    const earnedBadges = BADGES.filter(b => b.earned(games))
    const badgeText = earnedBadges.slice(0,6).map(b => b.emoji).join('  ')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="288">
  <rect width="520" height="288" fill="#0d0f1a" rx="16"/>
  <rect x="1.5" y="1.5" width="517" height="285" fill="none" stroke="#ffff0f" stroke-width="1.5" rx="14.5"/>
  <text x="28" y="46" font-family="system-ui,-apple-system,sans-serif" font-size="18" font-weight="700" fill="#a78bfa">&#127918; GameMind</text>
  <text x="28" y="65" font-family="system-ui,-apple-system,sans-serif" font-size="11" fill="#4a5568">Your Personal Taste Profile</text>
  <line x1="28" y1="78" x2="492" y2="78" stroke="#1e2235" stroke-width="1"/>
  <text x="28" y="108" font-family="system-ui,-apple-system,sans-serif" font-size="22" font-weight="700" fill="#ffffff">${esc(profile.style)}</text>
  <text x="28" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#4a5568">TOP GENRE</text>
  <text x="28" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${esc(profile.topGenre)}</text>
  <text x="180" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#4a5568">AVG RATING</text>
  <text x="180" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${esc(profile.avgRating)} / 5</text>
  <text x="320" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#4a5568">TOTAL HOURS</text>
  <text x="320" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${esc(profile.totalHours)}h</text>
  <text x="440" y="140" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#4a5568">GAMES</text>
  <text x="440" y="158" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="600" fill="#e5e7eb">${games.length}</text>
  <line x1="28" y1="174" x2="492" y2="174" stroke="#1e2235" stroke-width="1"/>
  <text x="28" y="196" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#4a5568">ACHIEVEMENTS</text>
  <text x="28" y="224" font-family="system-ui,-apple-system,sans-serif" font-size="22">${badgeText || '— keep playing to earn badges!'}</text>
  <line x1="28" y1="244" x2="492" y2="244" stroke="#12151f" stroke-width="1"/>
  <text x="28" y="266" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#2d3158">gamemind.vercel.app</text>
  <text x="492" y="266" font-family="system-ui,-apple-system,sans-serif" font-size="10" fill="#2d3158" text-anchor="end">${new Date().toLocaleDateString()}</text>
</svg>`
    const blob = new Blob([svg], { type: 'image/svg+xml' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = 'gamemind-profile.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-5 max-w-xl mx-auto">

      <div className="flex items-center justify-between">
        <h2 className="text-white font-bold text-base">Taste Profile</h2>
        <button
          onClick={downloadProfileCard}
          className="bg-[#1e2235] hover:bg-[#2d3158] text-[#8892a4] text-xs font-medium px-3 py-2 rounded-lg transition-colors border border-[#2d3158]"
        >
          ↓ Download Card
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Gamer Style', value: profile.style },
          { label: 'Top Genre',   value: profile.topGenre },
          { label: 'Avg Rating',  value: `${profile.avgRating} / 5` },
          { label: 'Total Hours', value: `${profile.totalHours}h` },
        ].map(stat => (
          <div key={stat.label} className="bg-[#12151f] border border-[#1e2235] rounded-xl p-4">
            <p className="text-[#4a5568] text-xs uppercase tracking-wide font-medium">{stat.label}</p>
            <p className="text-white font-bold text-lg mt-1 font-mono">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#12151f] border border-[#1e2235] rounded-xl p-5">
        <h3 className="text-white font-semibold text-xs uppercase tracking-wide mb-4">Genre Breakdown</h3>
        <div className="flex flex-col gap-3">
          {Object.entries(profile.genreCount).sort((a,b)=>b[1]-a[1]).map(([genre,count]) => {
            const color = GENRE_COLORS[genre]?.bar || '#a78bfa'
            return (
              <div key={genre} className="flex items-center gap-3">
                <span className="text-[#8892a4] text-xs w-28 shrink-0">{genre}</span>
                <div className="flex-1 bg-[#0d0f1a] rounded-full h-1.5">
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${(count/maxGenreCount)*100}%`, backgroundColor: color }} />
                </div>
                <span className="text-[#4a5568] text-xs w-4 text-right font-mono">{count}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="bg-[#12151f] border border-[#1e2235] rounded-xl p-5">
        <h3 className="text-white font-semibold text-xs uppercase tracking-wide mb-4">Platform Breakdown</h3>
        <div className="flex flex-col gap-3">
          {Object.entries(profile.platformCount).sort((a,b)=>b[1]-a[1]).map(([platform,count]) => {
            const color = PLATFORM_COLORS[platform]?.bar || '#93c5fd'
            return (
              <div key={platform} className="flex items-center gap-3">
                <span className="text-[#8892a4] text-xs w-28 shrink-0">{platform}</span>
                <div className="flex-1 bg-[#0d0f1a] rounded-full h-1.5">
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${(count/maxPlatformCount)*100}%`, backgroundColor: color }} />
                </div>
                <span className="text-[#4a5568] text-xs w-4 text-right font-mono">{count}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="bg-[#12151f] border border-[#1e2235] rounded-xl p-5">
        <h3 className="text-white font-semibold text-xs uppercase tracking-wide mb-4">Achievements</h3>
        <div className="grid grid-cols-2 gap-3">
          {BADGES.map(badge => {
            const isEarned = badge.earned(games)
            return (
              <div
                key={badge.id}
                className={`flex items-center gap-3 rounded-lg p-3 border transition-colors ${
                  isEarned ? 'bg-violet-950/30 border-violet-700/40' : 'bg-[#0d0f1a] border-[#1e2235] opacity-40'
                }`}
              >
                <span className="text-xl">{badge.emoji}</span>
                <div className="min-w-0">
                  <p className={`text-xs font-semibold truncate ${isEarned ? 'text-white' : 'text-[#8892a4]'}`}>{badge.name}</p>
                  <p className="text-[#4a5568] text-xs leading-tight">{badge.desc}</p>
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
    <div className="text-center text-[#4a5568] mt-20">Add at least 2 games to get recommendations.</div>
  )
  return (
    <div className="flex flex-col gap-3 max-w-xl mx-auto">
      <p className="text-[#4a5568] text-xs uppercase tracking-wide font-medium">Picked for your taste profile</p>
      {recs.map((game, i) => {
        const gc = GENRE_COLORS[game.genre]      || { bg: 'bg-[#1e2235]', text: 'text-gray-300' }
        const pc = PLATFORM_COLORS[game.platform] || { bg: 'bg-[#1e2235]', text: 'text-gray-300' }
        return (
          <div key={game.title} className="bg-[#12151f] border border-[#1e2235] rounded-xl p-4 flex items-center gap-4 hover:border-[#2d3158] transition-colors">
            <div className="text-xl font-bold text-violet-500 w-7 shrink-0 font-mono">#{i+1}</div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-sm">{game.title}</h3>
              <div className="flex gap-2 mt-1.5 flex-wrap">
                <span className={`${gc.bg} ${gc.text} text-xs px-2 py-0.5 rounded-full font-medium`}>{game.genre}</span>
                <span className={`${pc.bg} ${pc.text} text-xs px-2 py-0.5 rounded-full font-medium`}>{game.platform}</span>
                <span className="bg-[#1e2235] text-[#8892a4] text-xs px-2 py-0.5 rounded-full font-mono">~{game.hours}h</span>
              </div>
            </div>
            <div className="text-amber-400 font-bold font-mono text-sm shrink-0">{game.rating}/5</div>
          </div>
        )
      })}
    </div>
  )
}

function App() {
  const [tab, setTab]                     = useState('Library')
  const [search, setSearch]               = useState('')
  const [sortBy, setSortBy]               = useState('recent')
  const [genreFilter, setGenreFilter]     = useState('All')
  const [platformFilter, setPlatformFilter] = useState('All')
  const [favouriteOnly, setFavouriteOnly] = useState(false)
  const [editingGame, setEditingGame]     = useState(null)
  const [pendingImport, setPendingImport] = useState(null)
  const [importError, setImportError]     = useState('')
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

  const toggleFavourite = id => {
    setGames(prev => {
      const updated = prev.map(g => g.id === id ? { ...g, favourite: !g.favourite } : g)
      localStorage.setItem('gamemind-games', JSON.stringify(updated))
      return updated
    })
  }

  const startEdit  = game => { setEditingGame(game); setTab('Add Game') }
  const cancelEdit = ()   => { setEditingGame(null); setTab('Library') }

  const exportGames = () => {
    const blob = new Blob([JSON.stringify(games, null, 2)], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url; a.download = 'gamemind-library.json'; a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportClick = () => {
    setImportError('')
    const input   = document.createElement('input')
    input.type    = 'file'
    input.accept  = '.json'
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
              typeof g.genre === 'string' && typeof g.platform === 'string' &&
              typeof g.rating === 'number' && typeof g.hours === 'number'
            )
            .map(g => ({
              ...g,
              id:      g.id      || Date.now() + Math.random(),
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
      const existing = new Set(prev.map(g => g.title.trim().toLowerCase()))
      const incoming = pendingImport.filter(g => !existing.has(g.title.trim().toLowerCase()))
      const merged   = [...incoming, ...prev]
      localStorage.setItem('gamemind-games', JSON.stringify(merged))
      return merged
    })
    setPendingImport(null)
  }

  const filteredGames = games
    .filter(g => {
      const q = search.trim().toLowerCase()
      const matchesSearch    = !q || g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q) || g.platform.toLowerCase().includes(q)
      const matchesGenre     = genreFilter === 'All'     || g.genre === genreFilter
      const matchesPlatform  = platformFilter === 'All'  || g.platform === platformFilter
      const matchesFavourite = !favouriteOnly             || g.favourite
      return matchesSearch && matchesGenre && matchesPlatform && matchesFavourite
    })
    .sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating
      if (sortBy === 'hours-desc')  return b.hours  - a.hours
      if (sortBy === 'title-asc')   return a.title.localeCompare(b.title)
      return 0
    })

  const hasActiveFilters = search.trim() !== '' || genreFilter !== 'All' || platformFilter !== 'All' || favouriteOnly
  const clearFilters = () => { setSearch(''); setGenreFilter('All'); setPlatformFilter('All'); setFavouriteOnly(false) }

  const selectClass = 'bg-[#12151f] border border-[#1e2235] rounded-lg px-3 py-2 text-[#8892a4] text-sm focus:outline-none focus:border-violet-500 transition-colors'

  return (
    <div className="min-h-screen bg-[#0d0f1a] text-white">

      <header className="border-b border-[#1e2235] px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              🎮 GameMind
            </h1>
            <p className="text-[#4a5568] text-xs mt-0.5">Personal game taste analyzer</p>
          </div>
          <span className="text-[#2d3158] text-xs font-mono">{games.length} game{games.length !== 1 ? 's' : ''}</span>
        </div>
      </header>

      <nav className="border-b border-[#1e2235] px-6">
        <div className="max-w-5xl mx-auto flex gap-1 py-2">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); if (t !== 'Add Game') setEditingGame(null) }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                tab === t
                  ? 'bg-violet-600 text-white'
                  : 'text-[#8892a4] hover:text-white hover:bg-[#1e2235]'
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

            <div className="flex flex-wrap items-center gap-3">
              {games.length > 0 && (
                <>
                  <input
                    type="text"
                    placeholder="Search games..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="flex-1 min-w-[180px] bg-[#12151f] border border-[#1e2235] rounded-lg px-4 py-2 text-white text-sm placeholder-[#4a5568] focus:outline-none focus:border-violet-500 transition-colors"
                  />
                  <select value={genreFilter}    onChange={e => setGenreFilter(e.target.value)}    className={selectClass}>
                    <option value="All">All Genres</option>
                    {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                  <select value={platformFilter} onChange={e => setPlatformFilter(e.target.value)} className={selectClass}>
                    <option value="All">All Platforms</option>
                    {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <select value={sortBy}         onChange={e => setSortBy(e.target.value)}         className={selectClass}>
                    <option value="recent">Recently Added</option>
                    <option value="rating-desc">Highest Rated</option>
                    <option value="hours-desc">Most Hours</option>
                    <option value="title-asc">Title (A–Z)</option>
                  </select>
                  <button
                    onClick={() => setFavouriteOnly(f => !f)}
                    className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors border ${
                      favouriteOnly
                        ? 'bg-pink-950/40 border-pink-700/50 text-pink-400'
                        : 'bg-[#12151f] border-[#1e2235] text-[#8892a4] hover:text-white'
                    }`}
                  >
                    {favouriteOnly ? '♥' : '♡'} Favourites
                  </button>
                </>
              )}
              <div className="flex gap-2 ml-auto">
                {games.length > 0 && (
                  <button onClick={exportGames} className="bg-[#12151f] hover:bg-[#1e2235] text-[#8892a4] text-xs font-medium px-3 py-2 rounded-lg transition-colors border border-[#1e2235]">
                    ↓ Export
                  </button>
                )}
                <button onClick={handleImportClick} className="bg-[#12151f] hover:bg-[#1e2235] text-[#8892a4] text-xs font-medium px-3 py-2 rounded-lg transition-colors border border-[#1e2235]">
                  ↑ Import
                </button>
              </div>
            </div>

            {importError && <p className="text-red-400 text-sm">{importError}</p>}

            {pendingImport && (
              <div className="bg-teal-950/40 border border-teal-700/50 rounded-lg p-4 flex flex-col gap-3 animate-fadeIn">
                <p className="text-teal-300 text-sm">
                  Found <span className="font-semibold">{pendingImport.length} games</span> in the file. How would you like to import?
                </p>
                <div className="flex gap-2 flex-wrap">
                  <button onClick={confirmImportReplace} className="bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors">Replace Library</button>
                  <button onClick={confirmImportMerge}   className="bg-[#1e2235] hover:bg-[#2d3158] text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors">Merge (skip duplicates)</button>
                  <button onClick={() => setPendingImport(null)} className="text-[#8892a4] hover:text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors">Cancel</button>
                </div>
              </div>
            )}

            {games.length === 0 ? (
              <div className="text-center text-[#4a5568] mt-20 flex flex-col items-center gap-2">
                <span className="text-4xl">🎮</span>
                <p>No games yet — go add some!</p>
              </div>
            ) : filteredGames.length === 0 ? (
              <div className="text-center text-[#4a5568] mt-20 flex flex-col items-center gap-3">
                <p>No games match your filters</p>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="text-violet-400 hover:text-violet-300 text-sm font-semibold">
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredGames.map(g => (
                  <GameCard key={g.id} game={g} onDelete={deleteGame} onEdit={startEdit} onToggleFavourite={toggleFavourite} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'Add Game' && (
          <AddGameForm
            key={editingGame?.id ?? 'new'}
            onAdd={addGame}
            onUpdate={updateGame}
            games={games}
            editingGame={editingGame}
            onCancelEdit={cancelEdit}
          />
        )}

        {tab === 'Stats'           && <Stats           games={games} />}
        {tab === 'Recommendations' && <Recommendations games={games} />}

      </main>
    </div>
  )
}

export default App