import { useState } from 'react'
import { GENRES, PLATFORMS } from './data/genres'
import { getRecommendations, getTasteProfile } from './utils/recommender'

const TABS = ['Library', 'Add Game', 'Stats', 'Recommendations']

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

function GameCard({ game, onDelete }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-white text-lg">{game.title}</h3>
        <button onClick={() => onDelete(game.id)} className="text-gray-600 hover:text-red-400 text-sm">✕</button>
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

function AddGameForm({ onAdd, games }) {
  const [form, setForm] = useState({
    title: '', genre: GENRES[0], platform: PLATFORMS[0],
    rating: 3, hours: 10, notes: ''
  })
  const [duplicateMatch, setDuplicateMatch] = useState(null)

  const handleSubmit = () => {
    if (!form.title.trim()) return alert('Please enter a game title')

    if (!duplicateMatch) {
      const existing = games.find(
        g => g.title.trim().toLowerCase() === form.title.trim().toLowerCase()
      )
      if (existing) {
        setDuplicateMatch(existing)
        return
      }
    }

    onAdd({ ...form, id: Date.now(), addedAt: new Date().toLocaleDateString() })
    setForm({ title: '', genre: GENRES[0], platform: PLATFORMS[0], rating: 3, hours: 10, notes: '' })
    setDuplicateMatch(null)
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 max-w-xl mx-auto flex flex-col gap-4">
      <h2 className="text-xl font-bold text-white">Log a Game</h2>

      <div>
        <label className="text-gray-400 text-sm mb-1 block">Game Title</label>
        <input
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
          placeholder="e.g. Elden Ring"
          value={form.title}
          onChange={e => { setForm({...form, title: e.target.value}); setDuplicateMatch(null) }}
        />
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
            You've already logged <span className="font-semibold">{duplicateMatch.title}</span> ({duplicateMatch.platform}, rated {duplicateMatch.rating}/5, {duplicateMatch.hours}h). Add this as a separate entry anyway?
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

      <button
        onClick={handleSubmit}
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-colors"
      >
        Add to Library
      </button>
    </div>
  )
}

function Stats({ games }) {
  const profile = getTasteProfile(games)
  if (!profile) return (
    <div className="text-center text-gray-500 mt-20">Add some games first to see your taste profile!</div>
  )

  const maxCount = Math.max(...Object.values(profile.genreCount))

  return (
    <div className="flex flex-col gap-6 max-w-xl mx-auto">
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

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h3 className="text-white font-semibold mb-4">Genre Breakdown</h3>
        <div className="flex flex-col gap-3">
          {Object.entries(profile.genreCount)
            .sort((a, b) => b[1] - a[1])
            .map(([genre, count]) => (
              <div key={genre} className="flex items-center gap-3">
                <span className="text-gray-400 text-sm w-24 shrink-0">{genre}</span>
                <div className="flex-1 bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full transition-all"
                    style={{ width: `${(count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="text-gray-500 text-sm w-4">{count}</span>
              </div>
            ))}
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

  const filteredGames = games.filter(g => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      g.title.toLowerCase().includes(q) ||
      g.genre.toLowerCase().includes(q) ||
      g.platform.toLowerCase().includes(q)
    )
  })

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
              onClick={() => setTab(t)}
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
            {games.length > 0 && (
              <input
                type="text"
                placeholder="Search by title, genre, or platform..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            )}
            {games.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">No games yet — go add some!</div>
            ) : filteredGames.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">No games match "{search}"</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGames.map(g => <GameCard key={g.id} game={g} onDelete={deleteGame} />)}
              </div>
            )}
          </div>
        )}
        {tab === 'Add Game' && <AddGameForm onAdd={addGame} games={games} />}
        {tab === 'Stats' && <Stats games={games} />}
        {tab === 'Recommendations' && <Recommendations games={games} />}
      </main>
    </div>
  )
}

export default App