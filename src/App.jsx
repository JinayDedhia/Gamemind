import { useState, useEffect } from "react";
import { getTasteProfile, getRecommendations } from "./utils/recommender";

// ─── Star Rating ────────────────────────────────────────────────────────────
function StarRating({ value, onChange, readOnly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onChange(star)}
          onMouseEnter={() => !readOnly && setHovered(star)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          className={`text-xl transition-transform duration-100 ${
            readOnly ? "cursor-default" : "cursor-pointer hover:scale-125"
          } ${star <= (hovered || value) ? "text-amber-400" : "text-slate-600"}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

// ─── Game Card ───────────────────────────────────────────────────────────────
function GameCard({ game, onDelete, onEdit, onToggleFavourite }) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="group relative bg-[#1a1a24] border border-white/5 rounded-xl p-4 flex flex-col gap-3 hover:border-amber-500/30 transition-all duration-200 animate-fadeIn">
      {/* Favourite button */}
      <button
        onClick={() => onToggleFavourite(game.id)}
        className={`absolute top-3 right-3 text-lg transition-all duration-150 ${
          game.favourite ? "text-amber-400 scale-110" : "text-slate-600 hover:text-amber-400"
        }`}
        title={game.favourite ? "Remove from favourites" : "Add to favourites"}
      >
        ♥
      </button>

      {/* Title & meta */}
      <div className="pr-6">
        <h3 className="text-[#e8e6f0] font-semibold text-base leading-tight">{game.title}</h3>
        <div className="flex gap-2 mt-1.5 flex-wrap">
          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 font-medium">
            {game.genre}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-slate-400">
            {game.platform}
          </span>
        </div>
      </div>

      {/* Rating */}
      <StarRating value={game.rating} readOnly />

      {/* Hours + Notes */}
      <div className="text-xs text-slate-500 flex flex-col gap-1">
        <span className="font-medium text-slate-400">⏱ {game.hoursPlayed}h played</span>
        {game.notes && (
          <p className="text-slate-500 italic leading-snug line-clamp-2">"{game.notes}"</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-1 border-t border-white/5">
        {confirmDelete ? (
          <div className="flex gap-2 w-full">
            <span className="text-xs text-slate-400 self-center flex-1">Remove this game?</span>
            <button
              onClick={() => onDelete(game.id)}
              className="text-xs px-3 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
            >
              Yes
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs px-3 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 transition-colors"
            >
              No
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => onEdit(game)}
              className="text-xs px-3 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-amber-500/10 hover:text-amber-400 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => setConfirmDelete(true)}
              className="text-xs px-3 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
            >
              Remove
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Add/Edit Form ───────────────────────────────────────────────────────────
const GENRES = ["Action", "Adventure", "FPS", "Horror", "Platformer", "Racing", "RPG", "Simulation", "Sports", "Strategy", "Other"];
const PLATFORMS = ["PC", "PS5", "PS4", "Xbox", "Switch", "Mobile", "Other"];

const DEFAULT_FORM = { title: "", genre: "RPG", platform: "PC", rating: 3, hoursPlayed: "", notes: "" };

function AddGameForm({ onAdd, onUpdate, onCancelEdit, editingGame, existingGames }) {
  const [form, setForm] = useState(editingGame ? { ...editingGame } : DEFAULT_FORM);
  const [error, setError] = useState("");
  const [dupWarning, setDupWarning] = useState(null);

  const isEditing = !!editingGame;

  const set = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (field === "title") {
      setError("");
      setDupWarning(null);
    }
  };

  const handleSubmit = () => {
    const title = form.title.trim();
    if (!title) { setError("Game title is required."); return; }

    // Duplicate check (skip if editing same game)
    const dup = existingGames.find(
      (g) => g.title.toLowerCase() === title.toLowerCase() && (!isEditing || g.id !== editingGame.id)
    );
    if (dup && !dupWarning) {
      setDupWarning(dup);
      return;
    }

    const entry = {
      ...form,
      title,
      hoursPlayed: parseFloat(form.hoursPlayed) || 0,
    };

    if (isEditing) {
      onUpdate({ ...editingGame, ...entry });
    } else {
      onAdd({ ...entry, id: Date.now(), dateAdded: new Date().toISOString(), favourite: false });
    }
    setForm(DEFAULT_FORM);
    setDupWarning(null);
  };

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-[#e8e6f0] text-xl font-semibold mb-6">
        {isEditing ? "Edit Game" : "Log a Game"}
      </h2>

      <div className="flex flex-col gap-4">
        {/* Title */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Title</label>
          <input
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="e.g. Elden Ring"
            className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
          />
          {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
        </div>

        {/* Genre + Platform */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Genre</label>
            <select
              value={form.genre}
              onChange={(e) => set("genre", e.target.value)}
              className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] focus:outline-none focus:border-amber-500/50 transition-colors text-sm appearance-none"
            >
              {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Platform</label>
            <select
              value={form.platform}
              onChange={(e) => set("platform", e.target.value)}
              className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] focus:outline-none focus:border-amber-500/50 transition-colors text-sm appearance-none"
            >
              {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Your Rating</label>
          <StarRating value={form.rating} onChange={(v) => set("rating", v)} />
        </div>

        {/* Hours */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Hours Played</label>
          <input
            type="number"
            min="0"
            value={form.hoursPlayed}
            onChange={(e) => set("hoursPlayed", e.target.value)}
            placeholder="e.g. 42"
            className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Notes <span className="normal-case text-slate-600">(optional)</span></label>
          <textarea
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="What made it memorable?"
            rows={2}
            className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm resize-none"
          />
        </div>

        {/* Duplicate warning */}
        {dupWarning && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 text-sm">
            <p className="text-amber-400 font-medium mb-1">Already logged</p>
            <p className="text-slate-400 text-xs">
              You have <span className="text-[#e8e6f0]">{dupWarning.title}</span> on {dupWarning.platform} — {dupWarning.hoursPlayed}h, {dupWarning.rating}★
            </p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleSubmit}
                className="text-xs px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors"
              >
                Add Anyway
              </button>
              <button
                onClick={() => setDupWarning(null)}
                className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 pt-1">
          <button
            onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0f0f14] font-semibold text-sm transition-colors"
          >
            {isEditing ? "Save Changes" : "Add to Library"}
          </button>
          {isEditing && (
            <button
              onClick={onCancelEdit}
              className="px-4 py-2.5 rounded-lg border border-white/10 text-slate-400 hover:text-[#e8e6f0] hover:border-white/20 text-sm transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Bar Chart ───────────────────────────────────────────────────────────────
function BarChart({ data, color = "amber" }) {
  const max = Math.max(...Object.values(data), 1);
  const colorMap = {
    amber: "bg-amber-500",
    violet: "bg-violet-500",
  };
  return (
    <div className="flex flex-col gap-2">
      {Object.entries(data)
        .sort((a, b) => b[1] - a[1])
        .map(([label, count]) => (
          <div key={label} className="flex items-center gap-3">
            <span className="text-xs text-slate-400 w-24 shrink-0 text-right">{label}</span>
            <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
              <div
                className={`${colorMap[color]} h-full rounded-full transition-all duration-500`}
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
            <span className="text-xs text-slate-500 w-4">{count}</span>
          </div>
        ))}
    </div>
  );
}

// ─── Achievements ────────────────────────────────────────────────────────────
const BADGES = [
  { id: "perfectionist", emoji: "⭐", label: "Perfectionist", desc: "Give a game 5 stars", check: (g) => g.some((x) => x.rating === 5) },
  { id: "builder", emoji: "🗂️", label: "Library Builder", desc: "Log 10+ games", check: (g) => g.length >= 10 },
  { id: "centurion", emoji: "⏱️", label: "100-Hour Club", desc: "100+ total hours", check: (g) => g.reduce((s, x) => s + x.hoursPlayed, 0) >= 100 },
  { id: "explorer", emoji: "🌍", label: "Genre Explorer", desc: "5+ different genres", check: (g) => new Set(g.map((x) => x.genre)).size >= 5 },
  { id: "hopper", emoji: "🎮", label: "Platform Hopper", desc: "3+ platforms", check: (g) => new Set(g.map((x) => x.platform)).size >= 3 },
  { id: "devoted", emoji: "🔥", label: "Devoted Fan", desc: "80+ hours on one game", check: (g) => g.some((x) => x.hoursPlayed >= 80) },
  { id: "critic", emoji: "🎯", label: "Sharp Critic", desc: "Avg rating 4.5+ (3+ games)", check: (g) => g.length >= 3 && g.reduce((s, x) => s + x.rating, 0) / g.length >= 4.5 },
  { id: "completionist", emoji: "📚", label: "Completionist", desc: "Log 20+ games", check: (g) => g.length >= 20 },
  { id: "heartbreaker", emoji: "💔", label: "Hard Critic", desc: "Rate 3 games below 2 stars", check: (g) => g.filter((x) => x.rating <= 2).length >= 3 },
  { id: "favourites", emoji: "♥", label: "Curator", desc: "Add 5 favourites", check: (g) => g.filter((x) => x.favourite).length >= 5 },
];

// ─── Stats ───────────────────────────────────────────────────────────────────
function Stats({ games }) {
  const profile = getTasteProfile(games);

  const exportLibrary = () => {
    const blob = new Blob([JSON.stringify(games, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "gamemind-library.json";
    a.click();
  };

  if (!profile) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">📊</p>
        <p className="text-slate-400">Log a few games to see your taste profile.</p>
      </div>
    );
  }

  const earned = BADGES.filter((b) => b.check(games));
  const totalHours = games.reduce((s, g) => s + g.hoursPlayed, 0);

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      {/* Profile summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Gamer Style", value: profile.gamerStyle },
          { label: "Top Genre", value: profile.topGenre },
          { label: "Avg Rating", value: `${profile.avgRating} ★` },
          { label: "Total Hours", value: `${totalHours}h` },
        ].map((s) => (
          <div key={s.label} className="bg-[#1a1a24] border border-white/5 rounded-xl p-4 text-center">
            <p className="text-amber-400 font-bold text-xl">{s.value}</p>
            <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-[#1a1a24] border border-white/5 rounded-xl p-5">
          <h3 className="text-[#e8e6f0] font-semibold text-sm mb-4 uppercase tracking-wider">Genre Breakdown</h3>
          <BarChart data={profile.genreCount} color="amber" />
        </div>
        <div className="bg-[#1a1a24] border border-white/5 rounded-xl p-5">
          <h3 className="text-[#e8e6f0] font-semibold text-sm mb-4 uppercase tracking-wider">Platforms</h3>
          <BarChart data={profile.platformCount} color="violet" />
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-[#1a1a24] border border-white/5 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#e8e6f0] font-semibold text-sm uppercase tracking-wider">Achievements</h3>
          <span className="text-xs text-slate-500">{earned.length}/{BADGES.length} earned</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {BADGES.map((badge) => {
            const isEarned = badge.check(games);
            return (
              <div
                key={badge.id}
                className={`rounded-lg p-3 border transition-all duration-200 ${
                  isEarned
                    ? "border-amber-500/30 bg-amber-500/5"
                    : "border-white/5 opacity-40"
                }`}
              >
                <div className="text-xl mb-1">{badge.emoji}</div>
                <p className={`text-xs font-semibold ${isEarned ? "text-amber-400" : "text-slate-400"}`}>
                  {badge.label}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export */}
      <div className="flex justify-center">
        <button
          onClick={exportLibrary}
          className="px-5 py-2.5 rounded-lg border border-white/10 text-slate-400 hover:text-[#e8e6f0] hover:border-amber-500/30 text-sm transition-colors"
        >
          ↓ Export Library as JSON
        </button>
      </div>
    </div>
  );
}

// ─── Recommendations ─────────────────────────────────────────────────────────
function Recommendations({ games }) {
  const recs = getRecommendations(games);

  if (games.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">🎮</p>
        <p className="text-slate-400">Log some games first — your recommendations will be based on your taste.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-slate-500 text-sm mb-6">Based on your top genre and platform preferences.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {recs.map((rec) => (
          <div
            key={rec.title}
            className="bg-[#1a1a24] border border-white/5 rounded-xl p-4 hover:border-amber-500/20 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[#e8e6f0] font-semibold text-sm">{rec.title}</h3>
                <div className="flex gap-2 mt-1.5">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400">{rec.genre}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-slate-400">{rec.platform}</span>
                </div>
              </div>
              <div className="flex">
                {[...Array(rec.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-xs">★</span>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2">~{rec.avgHours}h avg playtime</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Library ─────────────────────────────────────────────────────────────────
function Library({ games, onDelete, onEdit, onToggleFavourite, onImport }) {
  const [search, setSearch] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [filterPlatform, setFilterPlatform] = useState("All");
  const [filterFavourites, setFilterFavourites] = useState(false);
  const [sort, setSort] = useState("Recent");
  const [importError, setImportError] = useState("");

  const genres = ["All", ...new Set(games.map((g) => g.genre))];
  const platforms = ["All", ...new Set(games.map((g) => g.platform))];

  const filtered = games
    .filter((g) => {
      const q = search.toLowerCase();
      const matchSearch = !q || g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q) || g.platform.toLowerCase().includes(q);
      const matchGenre = filterGenre === "All" || g.genre === filterGenre;
      const matchPlatform = filterPlatform === "All" || g.platform === filterPlatform;
      const matchFav = !filterFavourites || g.favourite;
      return matchSearch && matchGenre && matchPlatform && matchFav;
    })
    .sort((a, b) => {
      if (sort === "Recent") return new Date(b.dateAdded) - new Date(a.dateAdded);
      if (sort === "Rating") return b.rating - a.rating;
      if (sort === "Hours") return b.hoursPlayed - a.hoursPlayed;
      if (sort === "Title") return a.title.localeCompare(b.title);
      return 0;
    });

  const hasFilters = search || filterGenre !== "All" || filterPlatform !== "All" || filterFavourites;

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) throw new Error("Invalid format");
        onImport(parsed);
        setImportError("");
      } catch {
        setImportError("Invalid JSON file — make sure it's a GameMind export.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  if (games.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">📚</p>
        <p className="text-slate-400">Your library is empty — log your first game!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-3 flex-wrap">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search games…"
            className="flex-1 min-w-[180px] bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2 text-[#e8e6f0] placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
          />
          <select
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
            className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-400 focus:outline-none focus:border-amber-500/50 transition-colors"
          >
            {genres.map((g) => <option key={g}>{g}</option>)}
          </select>
          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-400 focus:outline-none focus:border-amber-500/50 transition-colors"
          >
            {platforms.map((p) => <option key={p}>{p}</option>)}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-400 focus:outline-none focus:border-amber-500/50 transition-colors"
          >
            {["Recent", "Rating", "Hours", "Title"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        {/* Second row: favourites toggle + import */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => setFilterFavourites((f) => !f)}
            className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border transition-colors ${
              filterFavourites
                ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                : "border-white/10 text-slate-500 hover:text-slate-300"
            }`}
          >
            ♥ {filterFavourites ? "Showing favourites" : "Favourites"}
          </button>

          {hasFilters && (
            <button
              onClick={() => { setSearch(""); setFilterGenre("All"); setFilterPlatform("All"); setFilterFavourites(false); }}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Clear filters
            </button>
          )}

          <div className="ml-auto">
            <label className="cursor-pointer text-xs text-slate-500 hover:text-slate-300 transition-colors border border-white/10 px-3 py-1.5 rounded-lg">
              ↑ Import JSON
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
          </div>
        </div>

        {importError && <p className="text-red-400 text-xs">{importError}</p>}
      </div>

      {/* Game count */}
      <p className="text-slate-500 text-xs">
        {filtered.length} {filtered.length === 1 ? "game" : "games"}{hasFilters ? " matched" : " logged"}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500 text-sm">No games match your filters.</p>
          <button
            onClick={() => { setSearch(""); setFilterGenre("All"); setFilterPlatform("All"); setFilterFavourites(false); }}
            className="text-amber-400 text-xs mt-2 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onDelete={onDelete}
              onEdit={onEdit}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
const TABS = ["Add Game", "Library", "Recommendations", "Stats"];

export default function App() {
  const [games, setGames] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gamemind-games")) || []; }
    catch { return []; }
  });
  const [tab, setTab] = useState("Library");
  const [editingGame, setEditingGame] = useState(null);

  useEffect(() => {
    localStorage.setItem("gamemind-games", JSON.stringify(games));
  }, [games]);

  const addGame = (game) => {
    setGames((prev) => [game, ...prev]);
    setTab("Library");
  };

  const updateGame = (updated) => {
    setGames((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    setEditingGame(null);
    setTab("Library");
  };

  const deleteGame = (id) => setGames((prev) => prev.filter((g) => g.id !== id));

  const startEdit = (game) => {
    setEditingGame(game);
    setTab("Add Game");
  };

  const cancelEdit = () => {
    setEditingGame(null);
    setTab("Library");
  };

  const toggleFavourite = (id) => {
    setGames((prev) => prev.map((g) => g.id === id ? { ...g, favourite: !g.favourite } : g));
  };

  const importGames = (imported) => {
    const existingTitles = new Set(games.map((g) => g.title.toLowerCase()));
    const newGames = imported.filter((g) => !existingTitles.has(g.title?.toLowerCase()));
    setGames((prev) => [...newGames, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0f0f14] text-[#e8e6f0]">
      {/* Header */}
      <header className="border-b border-white/5 sticky top-0 bg-[#0f0f14]/95 backdrop-blur-sm z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-xl">◆</span>
              <span className="font-bold text-[#e8e6f0] tracking-tight">GameMind</span>
            </div>
            <span className="text-xs text-slate-600">{games.length} {games.length === 1 ? "game" : "games"} logged</span>
          </div>

          {/* Nav */}
          <nav className="flex gap-0">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => {
                  if (t !== "Add Game") setEditingGame(null);
                  setTab(t);
                }}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                  tab === t ? "text-amber-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {t}
                {tab === t && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-t-full" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {tab === "Add Game" && (
          <AddGameForm
            key={editingGame?.id ?? "new"}
            onAdd={addGame}
            onUpdate={updateGame}
            onCancelEdit={cancelEdit}
            editingGame={editingGame}
            existingGames={games}
          />
        )}
        {tab === "Library" && (
          <Library
            games={games}
            onDelete={deleteGame}
            onEdit={startEdit}
            onToggleFavourite={toggleFavourite}
            onImport={importGames}
          />
        )}
        {tab === "Recommendations" && <Recommendations games={games} />}
        {tab === "Stats" && <Stats games={games} />}
      </main>
    </div>
  );
}
