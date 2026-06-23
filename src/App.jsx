import { useState, useEffect, useCallback } from "react";
import { getTasteProfile, getRecommendations } from "./utils/recommender";

// ─── Toast System ─────────────────────────────────────────────────────────────
function ToastContainer({ toasts }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-2.5 rounded-lg text-sm font-medium shadow-lg transition-all duration-300 animate-fadeIn ${
            t.type === "error"
              ? "bg-red-500/20 border border-red-500/30 text-red-400"
              : t.type === "warning"
              ? "bg-amber-500/20 border border-amber-500/30 text-amber-400"
              : "bg-[#1a1a24] border border-white/10 text-[#e8e6f0]"
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

function useToast() {
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);
  return { toasts, addToast };
}

// ─── Star Rating ──────────────────────────────────────────────────────────────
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

// ─── Status Badge ─────────────────────────────────────────────────────────────
const STATUS_STYLES = {
  Completed: "bg-emerald-500/10 text-emerald-400",
  Playing:   "bg-blue-500/10 text-blue-400",
  Backlog:   "bg-slate-500/10 text-slate-400",
  Dropped:   "bg-red-500/10 text-red-400",
};

function StatusBadge({ status }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_STYLES[status] || "bg-white/5 text-slate-400"}`}>
      {status}
    </span>
  );
}

// ─── Game Card ────────────────────────────────────────────────────────────────
function GameCard({ game, onDelete, onEdit, onToggleFavourite }) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="group relative bg-[#1a1a24] border border-white/5 rounded-xl p-4 flex flex-col gap-3 hover:border-amber-500/30 transition-all duration-200 animate-fadeIn">
      {/* Favourite */}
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
          {game.status && <StatusBadge status={game.status} />}
        </div>
      </div>

      <StarRating value={game.rating} readOnly />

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
            >Yes</button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs px-3 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 transition-colors"
            >No</button>
          </div>
        ) : (
          <>
            <button
              onClick={() => onEdit(game)}
              className="text-xs px-3 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-amber-500/10 hover:text-amber-400 transition-colors"
            >Edit</button>
            <button
              onClick={() => setConfirmDelete(true)}
              className="text-xs px-3 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
            >Remove</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Add/Edit Form ────────────────────────────────────────────────────────────
const GENRES = ["Action", "Adventure", "FPS", "Horror", "Platformer", "Racing", "RPG", "Simulation", "Sports", "Strategy", "Other"];
const PLATFORMS = ["PC", "PS5", "PS4", "Xbox", "Switch", "Mobile", "Other"];
const STATUSES = ["Playing", "Completed", "Backlog", "Dropped"];
const DEFAULT_FORM = { title: "", genre: "RPG", platform: "PC", status: "Completed", rating: 3, hoursPlayed: "", notes: "" };

function AddGameForm({ onAdd, onUpdate, onCancelEdit, editingGame, existingGames }) {
  const [form, setForm] = useState(editingGame ? { ...editingGame } : DEFAULT_FORM);
  const [error, setError] = useState("");
  const [dupWarning, setDupWarning] = useState(null);
  const isEditing = !!editingGame;

  const set = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (field === "title") { setError(""); setDupWarning(null); }
  };

  const handleSubmit = () => {
    const title = form.title.trim();
    if (!title) { setError("Game title is required."); return; }
    const dup = existingGames.find(
      (g) => g.title.toLowerCase() === title.toLowerCase() && (!isEditing || g.id !== editingGame.id)
    );
    if (dup && !dupWarning) { setDupWarning(dup); return; }

    const entry = { ...form, title, hoursPlayed: parseFloat(form.hoursPlayed) || 0 };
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
            <select value={form.genre} onChange={(e) => set("genre", e.target.value)}
              className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] focus:outline-none focus:border-amber-500/50 transition-colors text-sm appearance-none">
              {GENRES.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Platform</label>
            <select value={form.platform} onChange={(e) => set("platform", e.target.value)}
              className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] focus:outline-none focus:border-amber-500/50 transition-colors text-sm appearance-none">
              {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">Status</label>
          <div className="flex gap-2 flex-wrap">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => set("status", s)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                  form.status === s
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                    : "border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20"
                }`}
              >{s}</button>
            ))}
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
            type="number" min="0"
            value={form.hoursPlayed}
            onChange={(e) => set("hoursPlayed", e.target.value)}
            placeholder="e.g. 42"
            className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2.5 text-[#e8e6f0] placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-medium uppercase tracking-wider">
            Notes <span className="normal-case text-slate-600">(optional)</span>
          </label>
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
              <button onClick={handleSubmit} className="text-xs px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors">Add Anyway</button>
              <button onClick={() => setDupWarning(null)} className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 transition-colors">Cancel</button>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-1">
          <button onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0f0f14] font-semibold text-sm transition-colors">
            {isEditing ? "Save Changes" : "Add to Library"}
          </button>
          {isEditing && (
            <button onClick={onCancelEdit}
              className="px-4 py-2.5 rounded-lg border border-white/10 text-slate-400 hover:text-[#e8e6f0] hover:border-white/20 text-sm transition-colors">
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────
function BarChart({ data, color = "amber" }) {
  const max = Math.max(...Object.values(data), 1);
  const colorMap = { amber: "bg-amber-500", violet: "bg-violet-500" };
  return (
    <div className="flex flex-col gap-2">
      {Object.entries(data).sort((a, b) => b[1] - a[1]).map(([label, count]) => (
        <div key={label} className="flex items-center gap-3">
          <span className="text-xs text-slate-400 w-24 shrink-0 text-right">{label}</span>
          <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
            <div className={`${colorMap[color]} h-full rounded-full transition-all duration-500`}
              style={{ width: `${(count / max) * 100}%` }} />
          </div>
          <span className="text-xs text-slate-500 w-4">{count}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Achievements ─────────────────────────────────────────────────────────────
const BADGES = [
  { id: "perfectionist", emoji: "⭐", label: "Perfectionist",  desc: "Give a game 5 stars",          check: (g) => g.some((x) => x.rating === 5) },
  { id: "builder",       emoji: "🗂️", label: "Library Builder", desc: "Log 10+ games",                check: (g) => g.length >= 10 },
  { id: "centurion",     emoji: "⏱️", label: "100-Hour Club",   desc: "100+ total hours",              check: (g) => g.reduce((s, x) => s + x.hoursPlayed, 0) >= 100 },
  { id: "explorer",      emoji: "🌍", label: "Genre Explorer",  desc: "5+ different genres",           check: (g) => new Set(g.map((x) => x.genre)).size >= 5 },
  { id: "hopper",        emoji: "🎮", label: "Platform Hopper", desc: "3+ platforms",                  check: (g) => new Set(g.map((x) => x.platform)).size >= 3 },
  { id: "devoted",       emoji: "🔥", label: "Devoted Fan",     desc: "80+ hours on one game",         check: (g) => g.some((x) => x.hoursPlayed >= 80) },
  { id: "critic",        emoji: "🎯", label: "Sharp Critic",    desc: "Avg rating 4.5+ (3+ games)",   check: (g) => g.length >= 3 && g.reduce((s, x) => s + x.rating, 0) / g.length >= 4.5 },
  { id: "completionist", emoji: "📚", label: "Completionist",   desc: "Log 20+ games",                 check: (g) => g.length >= 20 },
  { id: "hardcritic",    emoji: "💔", label: "Hard Critic",     desc: "Rate 3 games below 2 stars",   check: (g) => g.filter((x) => x.rating <= 2).length >= 3 },
  { id: "curator",       emoji: "♥",  label: "Curator",         desc: "Add 5 favourites",              check: (g) => g.filter((x) => x.favourite).length >= 5 },
];

// ─── Stats ────────────────────────────────────────────────────────────────────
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

  // Status breakdown
  const statusCount = games.reduce((acc, g) => {
    acc[g.status || "Completed"] = (acc[g.status || "Completed"] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      {/* Profile summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Gamer Style", value: profile.gamerStyle },
          { label: "Top Genre",   value: profile.topGenre },
          { label: "Avg Rating",  value: `${profile.avgRating} ★` },
          { label: "Total Hours", value: `${totalHours}h` },
        ].map((s) => (
          <div key={s.label} className="bg-[#1a1a24] border border-white/5 rounded-xl p-4 text-center">
            <p className="text-amber-400 font-bold text-xl">{s.value}</p>
            <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Status overview */}
      <div className="flex gap-3 flex-wrap">
        {Object.entries(statusCount).map(([status, count]) => (
          <div key={status} className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${STATUS_STYLES[status] ? `border-current/20` : "border-white/5"} bg-white/5`}>
            <StatusBadge status={status} />
            <span className="text-xs text-slate-500">{count}</span>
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
              <div key={badge.id}
                className={`rounded-lg p-3 border transition-all duration-200 ${isEarned ? "border-amber-500/30 bg-amber-500/5" : "border-white/5 opacity-40"}`}>
                <div className="text-xl mb-1">{badge.emoji}</div>
                <p className={`text-xs font-semibold ${isEarned ? "text-amber-400" : "text-slate-400"}`}>{badge.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <button onClick={exportLibrary}
          className="px-5 py-2.5 rounded-lg border border-white/10 text-slate-400 hover:text-[#e8e6f0] hover:border-amber-500/30 text-sm transition-colors">
          ↓ Export Library as JSON
        </button>
      </div>
    </div>
  );
}

// ─── AI Recommendations ───────────────────────────────────────────────────────
function Recommendations({ games }) {
  const [aiRecs, setAiRecs] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const ruleRecs = getRecommendations(games);

  const getAiRecommendations = async () => {
    setLoading(true);
    setError("");
    const profile = getTasteProfile(games);
    const topGames = [...games]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5)
      .map((g) => `${g.title} (${g.genre}, ${g.rating}★, ${g.hoursPlayed}h)`);

    const prompt = `You are a game recommendation expert. Based on this player's taste profile, recommend 6 games they'd love.

Player Profile:
- Gamer Style: ${profile.gamerStyle} (avg ${profile.avgHours}h per game)
- Top Genre: ${profile.topGenre}
- Preferred Platform: ${profile.topPlatform}
- Average Rating: ${profile.avgRating}/5
- Top Rated Games: ${topGames.join(", ")}
- Total Games Logged: ${games.length}

Return ONLY a JSON array of 6 objects, no markdown, no explanation. Each object must have:
{ "title": string, "genre": string, "platform": string, "reason": string (1 sentence why they'd love it), "hours": number (estimated playtime) }

Pick games not already in their library. Be specific and personal in the reason — reference their actual taste patterns.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
  "Content-Type": "application/json",
  "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true",
},
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      console.log("API response:", data);
      const text = data.content?.map((c) => c.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setAiRecs(parsed);
    } catch (err) {
  console.log("API Error:", err);
  if (!data) {
    setError("Couldn't get AI recommendations right now. Add your API key to use this feature.");
  } else {
    setError(`API error: ${JSON.stringify(data)}`);
  }
    } finally {
      setLoading(false);
    }
  };

  if (games.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">🎮</p>
        <p className="text-slate-400">Log some games first — your recommendations will be based on your taste.</p>
      </div>
    );
  }

  if (games.length < 3) {
    return (
      <div className="text-center py-24">
        <p className="text-4xl mb-4">📈</p>
        <p className="text-slate-400 mb-1">Log at least 3 games for personalised picks.</p>
        <p className="text-slate-600 text-sm">You have {games.length} so far — {3 - games.length} more to go.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      {/* AI Section */}
      <div className="bg-[#1a1a24] border border-white/5 rounded-xl p-5">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-[#e8e6f0] font-semibold text-sm uppercase tracking-wider">AI Picks</h3>
            <p className="text-slate-500 text-xs mt-0.5">Claude analyses your taste profile and explains why you'd love each game</p>
          </div>
          <button
            onClick={getAiRecommendations}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-[#0f0f14] font-semibold text-xs transition-colors shrink-0"
          >
            {loading ? "Thinking…" : aiRecs ? "Refresh" : "Get AI Picks"}
          </button>
        </div>

        {error && (
          <div className="mt-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
            <p className="text-red-400 text-xs">{error}</p>
            <p className="text-slate-500 text-xs mt-1">
              To enable: add <code className="text-amber-400">VITE_ANTHROPIC_API_KEY=your_key</code> to a <code className="text-amber-400">.env</code> file in your project root, then update the fetch header to include{" "}
              <code className="text-amber-400">"x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY</code>
            </p>
          </div>
        )}

        {aiRecs && (
          <div className="mt-4 flex flex-col gap-3">
            {aiRecs.map((rec, i) => (
              <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5 hover:border-amber-500/20 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-[#e8e6f0] font-semibold text-sm">{rec.title}</h4>
                  <div className="flex gap-2 shrink-0">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400">{rec.genre}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-slate-400">{rec.platform}</span>
                  </div>
                </div>
                <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">{rec.reason}</p>
                <p className="text-slate-600 text-xs mt-1">~{rec.hours}h estimated playtime</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rule-based fallback */}
      <div>
        <h3 className="text-slate-500 text-xs uppercase tracking-wider mb-4">Also worth checking out</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {ruleRecs.map((rec) => (
            <div key={rec.title}
              className="bg-[#1a1a24] border border-white/5 rounded-xl p-4 hover:border-amber-500/20 transition-all duration-200">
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
    </div>
  );
}

// ─── Library ──────────────────────────────────────────────────────────────────
function Library({ games, onDelete, onEdit, onToggleFavourite, onImport, addToast }) {
  const [search, setSearch] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [filterPlatform, setFilterPlatform] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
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
      const matchStatus = filterStatus === "All" || (g.status || "Completed") === filterStatus;
      const matchFav = !filterFavourites || g.favourite;
      return matchSearch && matchGenre && matchPlatform && matchStatus && matchFav;
    })
    .sort((a, b) => {
      if (sort === "Recent") return new Date(b.dateAdded) - new Date(a.dateAdded);
      if (sort === "Rating") return b.rating - a.rating;
      if (sort === "Hours") return b.hoursPlayed - a.hoursPlayed;
      if (sort === "Title") return a.title.localeCompare(b.title);
      return 0;
    });

  const hasFilters = search || filterGenre !== "All" || filterPlatform !== "All" || filterStatus !== "All" || filterFavourites;
  const clearFilters = () => { setSearch(""); setFilterGenre("All"); setFilterPlatform("All"); setFilterStatus("All"); setFilterFavourites(false); };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) throw new Error("Invalid format");
        const result = onImport(parsed);
        setImportError("");
        addToast(`Imported ${result.added} game${result.added !== 1 ? "s" : ""}${result.skipped ? ` · ${result.skipped} duplicate${result.skipped !== 1 ? "s" : ""} skipped` : ""}`, result.skipped ? "warning" : "success");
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
      <div className="flex flex-col gap-3">
        {/* Row 1: search + dropdowns */}
        <div className="flex gap-3 flex-wrap">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search games…"
            className="flex-1 min-w-[180px] bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-2 text-[#e8e6f0] placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
          />
          <select value={filterGenre} onChange={(e) => setFilterGenre(e.target.value)}
            className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-400 focus:outline-none focus:border-amber-500/50 transition-colors">
            {genres.map((g) => <option key={g}>{g}</option>)}
          </select>
          <select value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)}
            className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-400 focus:outline-none focus:border-amber-500/50 transition-colors">
            {platforms.map((p) => <option key={p}>{p}</option>)}
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-400 focus:outline-none focus:border-amber-500/50 transition-colors">
            {["All", ...STATUSES].map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="bg-[#1a1a24] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-400 focus:outline-none focus:border-amber-500/50 transition-colors">
            {["Recent", "Rating", "Hours", "Title"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        {/* Row 2: favourites + clear + import */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => setFilterFavourites((f) => !f)}
            className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border transition-colors ${
              filterFavourites ? "border-amber-500/40 bg-amber-500/10 text-amber-400" : "border-white/10 text-slate-500 hover:text-slate-300"
            }`}
          >
            ♥ {filterFavourites ? "Showing favourites" : "Favourites"}
          </button>
          {hasFilters && (
            <button onClick={clearFilters} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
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

      <p className="text-slate-500 text-xs">
        {filtered.length} {filtered.length === 1 ? "game" : "games"}{hasFilters ? " matched" : " logged"}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500 text-sm">No games match your filters.</p>
          <button onClick={clearFilters} className="text-amber-400 text-xs mt-2 hover:underline">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((game) => (
            <GameCard key={game.id} game={game} onDelete={onDelete} onEdit={onEdit} onToggleFavourite={onToggleFavourite} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
const TABS = ["Add Game", "Library", "Recommendations", "Stats"];

export default function App() {
  const [games, setGames] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gamemind-games")) || []; }
    catch { return []; }
  });
  const [tab, setTab] = useState("Library");
  const [editingGame, setEditingGame] = useState(null);
  const { toasts, addToast } = useToast();

  useEffect(() => {
    localStorage.setItem("gamemind-games", JSON.stringify(games));
  }, [games]);

  const addGame = (game) => {
    setGames((prev) => [game, ...prev]);
    setTab("Library");
    addToast(`✓ ${game.title} added to library`);
  };

  const updateGame = (updated) => {
    setGames((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    setEditingGame(null);
    setTab("Library");
    addToast(`✓ ${updated.title} updated`);
  };

  const deleteGame = (id) => {
    const game = games.find((g) => g.id === id);
    setGames((prev) => prev.filter((g) => g.id !== id));
    addToast(`Removed ${game?.title || "game"}`, "error");
  };

  const startEdit = (game) => { setEditingGame(game); setTab("Add Game"); };
  const cancelEdit = () => { setEditingGame(null); setTab("Library"); };

  const toggleFavourite = (id) => {
    const game = games.find((g) => g.id === id);
    setGames((prev) => prev.map((g) => g.id === id ? { ...g, favourite: !g.favourite } : g));
    addToast(game?.favourite ? `Removed from favourites` : `♥ Added to favourites`);
  };

  const importGames = (imported) => {
    const existingTitles = new Set(games.map((g) => g.title.toLowerCase()));
    const newGames = imported.filter((g) => !existingTitles.has(g.title?.toLowerCase()));
    const skipped = imported.length - newGames.length;
    setGames((prev) => [...newGames, ...prev]);
    return { added: newGames.length, skipped };
  };

  return (
    <div className="min-h-screen bg-[#0f0f14] text-[#e8e6f0]">
      <ToastContainer toasts={toasts} />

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
          <nav className="flex gap-0">
            {TABS.map((t) => (
              <button key={t}
                onClick={() => { if (t !== "Add Game") setEditingGame(null); setTab(t); }}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${tab === t ? "text-amber-400" : "text-slate-500 hover:text-slate-300"}`}
              >
                {t}
                {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-t-full" />}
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
            addToast={addToast}
          />
        )}
        {tab === "Recommendations" && <Recommendations games={games} />}
        {tab === "Stats" && <Stats games={games} />}
      </main>
    </div>
  );
}