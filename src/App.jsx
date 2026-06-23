import { useState, useEffect, useCallback } from "react";
import { getTasteProfile, getRecommendations } from "./utils/recommender";

// ─── Toast ────────────────────────────────────────────────────────────────────
function ToastContainer({ toasts }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className={`px-4 py-2.5 rounded-lg text-sm font-medium shadow-xl border backdrop-blur-sm transition-all duration-300 ${
          t.type === "error" ? "bg-red-950/80 border-red-500/20 text-red-300"
          : t.type === "warning" ? "bg-amber-950/80 border-amber-500/20 text-amber-300"
          : "bg-[#1e1e2e]/90 border-amber-500/20 text-[#e8e6f0]"
        }`}>{t.message}</div>
      ))}
    </div>
  );
}
function useToast() {
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3000);
  }, []);
  return { toasts, addToast };
}

// ─── Star Rating ──────────────────────────────────────────────────────────────
function StarRating({ value, onChange, readOnly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <button key={s} type="button" disabled={readOnly}
          onClick={() => !readOnly && onChange(s)}
          onMouseEnter={() => !readOnly && setHovered(s)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          className={`text-lg transition-all duration-100 ${readOnly ? "cursor-default" : "cursor-pointer hover:scale-125"} ${s <= (hovered || value) ? "text-amber-400" : "text-white/10"}`}
        >★</button>
      ))}
    </div>
  );
}

// ─── Status ───────────────────────────────────────────────────────────────────
const STATUS_CFG = {
  Playing:   { dot: "bg-sky-400",     text: "text-sky-400",     bg: "bg-sky-400/10",     border: "border-sky-400/20"     },
  Completed: { dot: "bg-emerald-400", text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  Backlog:   { dot: "bg-slate-400",   text: "text-slate-400",   bg: "bg-slate-400/10",   border: "border-slate-400/20"   },
  Dropped:   { dot: "bg-red-400",     text: "text-red-400",     bg: "bg-red-400/10",     border: "border-red-400/20"     },
};
const STATUSES = Object.keys(STATUS_CFG);

function StatusBadge({ status }) {
  const c = STATUS_CFG[status] || STATUS_CFG.Backlog;
  return (
    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-medium ${c.bg} ${c.text} ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {status}
    </span>
  );
}

// ─── Game Card ────────────────────────────────────────────────────────────────
function GameCard({ game, onDelete, onEdit, onToggleFavourite }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  return (
    <div className="group relative flex flex-col gap-3 rounded-2xl p-4 bg-[#13131c] border border-white/[0.06] hover:border-amber-400/25 transition-all duration-200 hover:shadow-[0_0_20px_rgba(251,191,36,0.04)]">
      {/* Fav */}
      <button onClick={() => onToggleFavourite(game.id)}
        className={`absolute top-3.5 right-3.5 text-base transition-all duration-150 ${game.favourite ? "text-amber-400" : "text-white/15 group-hover:text-white/30 hover:!text-amber-400"}`}>
        ♥
      </button>

      {/* Title */}
      <div className="pr-7">
        <h3 className="text-[#f0eeff] font-semibold text-[15px] leading-snug">{game.title}</h3>
        <div className="flex gap-1.5 mt-2 flex-wrap">
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 font-medium border border-amber-400/10">{game.genre}</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/5">{game.platform}</span>
          {game.status && <StatusBadge status={game.status} />}
        </div>
      </div>

      <StarRating value={game.rating} readOnly />

      <div className="flex flex-col gap-0.5 text-xs">
        <span className="text-slate-400 font-medium">⏱ {game.hoursPlayed}h played</span>
        {game.notes && <p className="text-white/30 italic line-clamp-2 leading-snug mt-0.5">"{game.notes}"</p>}
      </div>

      <div className="flex gap-2 pt-2 border-t border-white/[0.05] mt-auto">
        {confirmDelete ? (
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-white/30 flex-1">Remove this?</span>
            <button onClick={() => onDelete(game.id)} className="text-xs px-2.5 py-1 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors">Yes</button>
            <button onClick={() => setConfirmDelete(false)} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 transition-colors">No</button>
          </div>
        ) : (
          <>
            <button onClick={() => onEdit(game)} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-amber-400/10 hover:text-amber-400 transition-colors">Edit</button>
            <button onClick={() => setConfirmDelete(true)} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors">Remove</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Form ─────────────────────────────────────────────────────────────────────
const GENRES = ["Action","Adventure","FPS","Horror","Platformer","Racing","RPG","Simulation","Sports","Strategy","Other"];
const PLATFORMS = ["PC","PS5","PS4","Xbox","Switch","Mobile","Other"];
const DEFAULT_FORM = { title:"", genre:"RPG", platform:"PC", status:"Completed", rating:3, hoursPlayed:"", notes:"" };

const inputCls = "w-full bg-[#13131c] border border-white/[0.08] rounded-xl px-4 py-2.5 text-[#f0eeff] placeholder-white/20 focus:outline-none focus:border-amber-400/40 transition-colors text-sm";

function AddGameForm({ onAdd, onUpdate, onCancelEdit, editingGame, existingGames }) {
  const [form, setForm] = useState(editingGame ? { ...editingGame } : DEFAULT_FORM);
  const [error, setError] = useState("");
  const [dup, setDup] = useState(null);
  const isEditing = !!editingGame;

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); if (k === "title") { setError(""); setDup(null); } };

  const handleSubmit = () => {
    const title = form.title.trim();
    if (!title) { setError("Title is required."); return; }
    const found = existingGames.find((g) => g.title.toLowerCase() === title.toLowerCase() && (!isEditing || g.id !== editingGame.id));
    if (found && !dup) { setDup(found); return; }
    const entry = { ...form, title, hoursPlayed: parseFloat(form.hoursPlayed) || 0 };
    if (isEditing) { onUpdate({ ...editingGame, ...entry }); }
    else { onAdd({ ...entry, id: Date.now(), dateAdded: new Date().toISOString(), favourite: false }); }
    setForm(DEFAULT_FORM); setDup(null);
  };

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-[#f0eeff] text-xl font-bold mb-1">{isEditing ? "Edit Game" : "Log a Game"}</h2>
      <p className="text-white/30 text-sm mb-7">{isEditing ? "Update your entry" : "Add it to your library"}</p>

      <div className="flex flex-col gap-5">
        <div>
          <label className="block text-xs text-white/40 mb-2 uppercase tracking-widest font-semibold">Title</label>
          <input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Elden Ring" className={inputCls} />
          {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-white/40 mb-2 uppercase tracking-widest font-semibold">Genre</label>
            <select value={form.genre} onChange={(e) => set("genre", e.target.value)} className={inputCls + " appearance-none"}>
              {GENRES.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-white/40 mb-2 uppercase tracking-widest font-semibold">Platform</label>
            <select value={form.platform} onChange={(e) => set("platform", e.target.value)} className={inputCls + " appearance-none"}>
              {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs text-white/40 mb-2 uppercase tracking-widest font-semibold">Status</label>
          <div className="flex gap-2 flex-wrap">
            {STATUSES.map((s) => {
              const c = STATUS_CFG[s];
              const active = form.status === s;
              return (
                <button key={s} type="button" onClick={() => set("status", s)}
                  className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all duration-150 ${active ? `${c.bg} ${c.text} ${c.border}` : "border-white/[0.08] text-white/30 hover:text-white/60 hover:border-white/15"}`}>
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs text-white/40 mb-2 uppercase tracking-widest font-semibold">Rating</label>
          <StarRating value={form.rating} onChange={(v) => set("rating", v)} />
        </div>

        <div>
          <label className="block text-xs text-white/40 mb-2 uppercase tracking-widest font-semibold">Hours Played</label>
          <input type="number" min="0" value={form.hoursPlayed} onChange={(e) => set("hoursPlayed", e.target.value)} placeholder="e.g. 42" className={inputCls} />
        </div>

        <div>
          <label className="block text-xs text-white/40 mb-2 uppercase tracking-widest font-semibold">Notes <span className="normal-case text-white/20 font-normal">(optional)</span></label>
          <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="What made it memorable?" rows={2} className={inputCls + " resize-none"} />
        </div>

        {dup && (
          <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3.5">
            <p className="text-amber-400 font-semibold text-xs mb-1">Already in library</p>
            <p className="text-white/40 text-xs">{dup.title} · {dup.platform} · {dup.hoursPlayed}h · {dup.rating}★</p>
            <div className="flex gap-2 mt-2.5">
              <button onClick={handleSubmit} className="text-xs px-3 py-1.5 rounded-lg bg-amber-400/15 text-amber-400 hover:bg-amber-400/25 transition-colors">Add Anyway</button>
              <button onClick={() => setDup(null)} className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-white/40 hover:bg-white/10 transition-colors">Cancel</button>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-1">
          <button onClick={handleSubmit} className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0a0a12] font-bold text-sm transition-colors">
            {isEditing ? "Save Changes" : "Add to Library"}
          </button>
          {isEditing && (
            <button onClick={onCancelEdit} className="px-4 py-2.5 rounded-xl border border-white/[0.08] text-white/40 hover:text-white/70 text-sm transition-colors">Cancel</button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────
function BarChart({ data, accent = "amber" }) {
  const max = Math.max(...Object.values(data), 1);
  const barCls = accent === "amber" ? "bg-amber-400" : "bg-violet-400";
  return (
    <div className="flex flex-col gap-2.5">
      {Object.entries(data).sort((a, b) => b[1] - a[1]).map(([label, count]) => (
        <div key={label} className="flex items-center gap-3">
          <span className="text-xs text-white/30 w-24 shrink-0 text-right truncate">{label}</span>
          <div className="flex-1 bg-white/[0.04] rounded-full h-1.5 overflow-hidden">
            <div className={`${barCls} h-full rounded-full transition-all duration-700`} style={{ width: `${(count / max) * 100}%` }} />
          </div>
          <span className="text-xs text-white/20 w-3 text-right">{count}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Achievements ─────────────────────────────────────────────────────────────
const BADGES = [
  { id: "perfectionist", emoji: "⭐", label: "Perfectionist",  desc: "Give a game 5 stars",        check: (g) => g.some((x) => x.rating === 5) },
  { id: "builder",       emoji: "🗂️", label: "Library Builder", desc: "Log 10+ games",              check: (g) => g.length >= 10 },
  { id: "centurion",     emoji: "⏱️", label: "100-Hour Club",   desc: "100+ total hours",            check: (g) => g.reduce((s,x) => s+x.hoursPlayed, 0) >= 100 },
  { id: "explorer",      emoji: "🌍", label: "Genre Explorer",  desc: "5+ different genres",         check: (g) => new Set(g.map((x) => x.genre)).size >= 5 },
  { id: "hopper",        emoji: "🎮", label: "Platform Hopper", desc: "3+ platforms",                check: (g) => new Set(g.map((x) => x.platform)).size >= 3 },
  { id: "devoted",       emoji: "🔥", label: "Devoted Fan",     desc: "80+ hours on one game",       check: (g) => g.some((x) => x.hoursPlayed >= 80) },
  { id: "critic",        emoji: "🎯", label: "Sharp Critic",    desc: "Avg rating 4.5+ (3+ games)",  check: (g) => g.length >= 3 && g.reduce((s,x) => s+x.rating, 0)/g.length >= 4.5 },
  { id: "completionist", emoji: "📚", label: "Completionist",   desc: "Log 20+ games",               check: (g) => g.length >= 20 },
  { id: "hardcritic",    emoji: "💔", label: "Hard Critic",     desc: "Rate 3 games below 2 stars",  check: (g) => g.filter((x) => x.rating <= 2).length >= 3 },
  { id: "curator",       emoji: "♥",  label: "Curator",         desc: "Add 5 favourites",            check: (g) => g.filter((x) => x.favourite).length >= 5 },
];

// ─── Stats ────────────────────────────────────────────────────────────────────
function Stats({ games }) {
  const profile = getTasteProfile(games);

  const exportLibrary = () => {
    const blob = new Blob([JSON.stringify(games, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "gamemind-library.json"; a.click();
  };

  if (!profile) return (
    <div className="text-center py-28">
      <p className="text-5xl mb-4">📊</p>
      <p className="text-white/30 text-sm">Log a few games to see your taste profile.</p>
    </div>
  );

  const earned = BADGES.filter((b) => b.check(games));
  const totalHours = games.reduce((s, g) => s + g.hoursPlayed, 0);

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Gamer Style", value: profile.gamerStyle, icon: "🧬" },
          { label: "Top Genre",   value: profile.topGenre,   icon: "🎯" },
          { label: "Avg Rating",  value: `${profile.avgRating}★`, icon: "⭐" },
          { label: "Total Hours", value: `${totalHours}h`,   icon: "⏱️" },
        ].map((s) => (
          <div key={s.label} className="bg-[#13131c] border border-white/[0.06] rounded-2xl p-4 text-center">
            <p className="text-2xl mb-2">{s.icon}</p>
            <p className="text-amber-400 font-bold text-base leading-tight">{s.value}</p>
            <p className="text-white/25 text-[11px] mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Status overview */}
      {profile.statusCount && (
        <div className="flex gap-2 flex-wrap">
          {Object.entries(profile.statusCount).map(([status, count]) => {
            const c = STATUS_CFG[status] || STATUS_CFG.Backlog;
            return (
              <div key={status} className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${c.bg} ${c.border}`}>
                <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                <span className={`text-xs font-medium ${c.text}`}>{status}</span>
                <span className="text-xs text-white/25">{count}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Charts */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-[#13131c] border border-white/[0.06] rounded-2xl p-5">
          <h3 className="text-white/50 font-semibold text-[11px] mb-5 uppercase tracking-widest">Genre Breakdown</h3>
          <BarChart data={profile.genreCount} accent="amber" />
        </div>
        <div className="bg-[#13131c] border border-white/[0.06] rounded-2xl p-5">
          <h3 className="text-white/50 font-semibold text-[11px] mb-5 uppercase tracking-widest">Platforms</h3>
          <BarChart data={profile.platformCount} accent="violet" />
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-[#13131c] border border-white/[0.06] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white/50 font-semibold text-[11px] uppercase tracking-widest">Achievements</h3>
          <span className="text-[11px] text-white/20">{earned.length}/{BADGES.length}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {BADGES.map((badge) => {
            const isEarned = badge.check(games);
            return (
              <div key={badge.id} className={`rounded-xl p-3 border transition-all ${isEarned ? "border-amber-400/20 bg-amber-400/5" : "border-white/[0.04] opacity-35"}`}>
                <div className="text-xl mb-1.5">{badge.emoji}</div>
                <p className={`text-xs font-semibold ${isEarned ? "text-amber-400" : "text-white/40"}`}>{badge.label}</p>
                <p className="text-[11px] text-white/25 mt-0.5 leading-snug">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <button onClick={exportLibrary} className="px-5 py-2.5 rounded-xl border border-white/[0.08] text-white/30 hover:text-white/60 hover:border-amber-400/20 text-sm transition-colors">
          ↓ Export Library as JSON
        </button>
      </div>
    </div>
  );
}

// ─── Recommendations ──────────────────────────────────────────────────────────
function Recommendations({ games }) {
  const [aiRecs, setAiRecs] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const ruleRecs = getRecommendations(games);

  const getAiRecommendations = async () => {
    setLoading(true); setError("");
    const profile = getTasteProfile(games);
    const topGames = [...games].sort((a, b) => b.rating - a.rating).slice(0, 5)
      .map((g) => `${g.title} (${g.genre}, ${g.rating}★, ${g.hoursPlayed}h)`);

    const prompt = `You are a game recommendation expert. Based on this player's taste profile, recommend 6 games they'd love.

Player Profile:
- Gamer Style: ${profile.gamerStyle} (avg ${profile.avgHours}h per game)
- Top Genre: ${profile.topGenre}
- Preferred Platform: ${profile.topPlatform}
- Average Rating: ${profile.avgRating}/5
- Top Rated Games: ${topGames.join(", ")}
- Total Games Logged: ${games.length}

Return ONLY a JSON array of 6 objects, no markdown, no preamble. Each object:
{ "title": string, "genre": string, "platform": string, "reason": string (1 sentence, personal and specific), "hours": number }`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }),
      });
      const data = await response.json();
      const text = data.content?.map((c) => c.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      setAiRecs(JSON.parse(clean));
    } catch {
      setError("Couldn't fetch AI picks — add API credits to your Anthropic account to enable this.");
    } finally { setLoading(false); }
  };

  if (games.length === 0) return (
    <div className="text-center py-28"><p className="text-5xl mb-4">🎮</p><p className="text-white/30 text-sm">Log some games first.</p></div>
  );

  if (games.length < 3) return (
    <div className="text-center py-28">
      <p className="text-5xl mb-4">📈</p>
      <p className="text-white/40 mb-1">Log at least 3 games for personalised picks.</p>
      <p className="text-white/20 text-sm">{3 - games.length} more to go.</p>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      {/* AI block */}
      <div className="bg-[#13131c] border border-white/[0.06] rounded-2xl p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-[#f0eeff] font-bold text-sm">AI Picks</h3>
            <p className="text-white/25 text-xs mt-0.5">Claude reads your taste profile and explains each pick</p>
          </div>
          <button onClick={getAiRecommendations} disabled={loading}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed text-[#0a0a12] font-bold text-xs transition-colors shrink-0">
            {loading ? "Thinking…" : aiRecs ? "Refresh" : "Get AI Picks"}
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-400/5 border border-red-400/10">
            <p className="text-red-400 text-xs">{error}</p>
          </div>
        )}

        {aiRecs && (
          <div className="flex flex-col gap-2.5 mt-1">
            {aiRecs.map((rec, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-amber-400/15 transition-colors">
                <div className="flex items-start gap-2 justify-between">
                  <h4 className="text-[#f0eeff] font-semibold text-sm">{rec.title}</h4>
                  <div className="flex gap-1.5 shrink-0">
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/10">{rec.genre}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-white/30 border border-white/5">{rec.platform}</span>
                  </div>
                </div>
                <p className="text-white/35 text-xs mt-1.5 leading-relaxed">{rec.reason}</p>
                <p className="text-white/15 text-xs mt-1">~{rec.hours}h</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rule-based */}
      <div>
        <p className="text-white/20 text-xs uppercase tracking-widest font-semibold mb-4">Also worth checking out</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {ruleRecs.map((rec) => (
            <div key={rec.title} className="bg-[#13131c] border border-white/[0.06] rounded-2xl p-4 hover:border-amber-400/15 transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[#f0eeff] font-semibold text-sm">{rec.title}</h3>
                  <div className="flex gap-1.5 mt-1.5">
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/10">{rec.genre}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-white/30 border border-white/5">{rec.platform}</span>
                  </div>
                </div>
                <div className="flex shrink-0">{[...Array(rec.rating)].map((_, i) => <span key={i} className="text-amber-400 text-xs">★</span>)}</div>
              </div>
              <p className="text-white/20 text-xs mt-2">~{rec.avgHours}h avg</p>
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
  const [filterFav, setFilterFav] = useState(false);
  const [sort, setSort] = useState("Recent");
  const [importError, setImportError] = useState("");

  const genres = ["All", ...new Set(games.map((g) => g.genre))];
  const platforms = ["All", ...new Set(games.map((g) => g.platform))];

  const filtered = games.filter((g) => {
    const q = search.toLowerCase();
    return (!q || g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q) || g.platform.toLowerCase().includes(q))
      && (filterGenre === "All" || g.genre === filterGenre)
      && (filterPlatform === "All" || g.platform === filterPlatform)
      && (filterStatus === "All" || (g.status || "Completed") === filterStatus)
      && (!filterFav || g.favourite);
  }).sort((a, b) => {
    if (sort === "Recent") return new Date(b.dateAdded) - new Date(a.dateAdded);
    if (sort === "Rating") return b.rating - a.rating;
    if (sort === "Hours") return b.hoursPlayed - a.hoursPlayed;
    if (sort === "Title") return a.title.localeCompare(b.title);
    return 0;
  });

  const hasFilters = search || filterGenre !== "All" || filterPlatform !== "All" || filterStatus !== "All" || filterFav;
  const clearFilters = () => { setSearch(""); setFilterGenre("All"); setFilterPlatform("All"); setFilterStatus("All"); setFilterFav(false); };

  const handleImport = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) throw new Error();
        const result = onImport(parsed);
        setImportError("");
        addToast(`Imported ${result.added} game${result.added !== 1 ? "s" : ""}${result.skipped ? ` · ${result.skipped} skipped` : ""}`, result.skipped ? "warning" : "success");
      } catch { setImportError("Invalid JSON — must be a GameMind export."); }
    };
    reader.readAsText(file); e.target.value = "";
  };

  const selectCls = "bg-[#13131c] border border-white/[0.08] rounded-xl px-3 py-2 text-sm text-white/40 focus:outline-none focus:border-amber-400/30 transition-colors";

  if (games.length === 0) return (
    <div className="text-center py-28"><p className="text-5xl mb-4">📚</p><p className="text-white/30 text-sm">Your library is empty — log your first game!</p></div>
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex gap-2.5 flex-wrap">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…"
            className="flex-1 min-w-[160px] bg-[#13131c] border border-white/[0.08] rounded-xl px-4 py-2 text-[#f0eeff] placeholder-white/20 focus:outline-none focus:border-amber-400/30 transition-colors text-sm" />
          <select value={filterGenre} onChange={(e) => setFilterGenre(e.target.value)} className={selectCls}>
            {genres.map((g) => <option key={g}>{g}</option>)}
          </select>
          <select value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)} className={selectCls}>
            {platforms.map((p) => <option key={p}>{p}</option>)}
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={selectCls}>
            {["All", ...STATUSES].map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectCls}>
            {["Recent","Rating","Hours","Title"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button onClick={() => setFilterFav((f) => !f)}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border font-medium transition-colors ${filterFav ? "border-amber-400/30 bg-amber-400/10 text-amber-400" : "border-white/[0.08] text-white/30 hover:text-white/50"}`}>
            ♥ {filterFav ? "Favourites" : "Favourites"}
          </button>
          {hasFilters && <button onClick={clearFilters} className="text-xs text-white/25 hover:text-white/50 transition-colors">Clear filters</button>}
          <div className="ml-auto">
            <label className="cursor-pointer text-xs text-white/25 hover:text-white/50 transition-colors border border-white/[0.08] px-3 py-1.5 rounded-xl">
              ↑ Import JSON
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
          </div>
        </div>
        {importError && <p className="text-red-400 text-xs">{importError}</p>}
      </div>

      <p className="text-white/20 text-xs">{filtered.length} {filtered.length === 1 ? "game" : "games"}{hasFilters ? " matched" : ""}</p>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-white/25 text-sm mb-2">No games match.</p>
          <button onClick={clearFilters} className="text-amber-400 text-xs hover:underline">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((game) => (
            <GameCard key={game.id} game={game} onDelete={onDelete} onEdit={onEdit} onToggleFavourite={onToggleFavourite} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Steam Section ────────────────────────────────────────────────────────────
function SteamConnect() {
  const [steamId, setSteamId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const steamUrl = steamId ? `https://steamcommunity.com/id/${steamId}/games?tab=all` : "";

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-[#f0eeff] text-xl font-bold mb-1">Steam Library</h2>
      <p className="text-white/30 text-sm mb-7">View your Steam games and manually log them into GameMind.</p>

      <div className="bg-[#13131c] border border-white/[0.06] rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1b2838] border border-white/[0.06] flex items-center justify-center text-xl">🎮</div>
          <div>
            <p className="text-[#f0eeff] font-semibold text-sm">Connect via Steam ID</p>
            <p className="text-white/25 text-xs">Enter your Steam vanity URL or 17-digit Steam ID</p>
          </div>
        </div>

        <div className="flex gap-2">
          <input value={steamId} onChange={(e) => { setSteamId(e.target.value); setSubmitted(false); }}
            placeholder="e.g. yoursteamname or 76561198..."
            className="flex-1 bg-[#0f0f18] border border-white/[0.08] rounded-xl px-4 py-2.5 text-[#f0eeff] placeholder-white/20 focus:outline-none focus:border-amber-400/40 transition-colors text-sm" />
          <button onClick={() => { if (steamId.trim()) { setSubmitted(true); window.open(steamUrl, "_blank"); } }}
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0a0a12] font-bold text-sm transition-colors shrink-0">
            Open
          </button>
        </div>

        {submitted && steamId && (
          <div className="rounded-xl bg-sky-400/5 border border-sky-400/15 p-3.5">
            <p className="text-sky-400 font-semibold text-xs mb-1">Steam library opened ↗</p>
            <p className="text-white/30 text-xs leading-relaxed">
              Browse your Steam games and use the <span className="text-amber-400">Add Game</span> tab to log the ones you want to track. GameMind stores everything locally in your browser.
            </p>
          </div>
        )}

        <div className="border-t border-white/[0.05] pt-4">
          <p className="text-white/20 text-xs leading-relaxed">
            <span className="text-white/40 font-medium">Why can't it import automatically?</span><br />
            Steam's API requires a server-side backend due to CORS restrictions. GameMind is a pure frontend app — your data never leaves your browser. Full Steam sync would need a backend, which is a planned future feature.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "Add Game",        label: "Add Game" },
  { id: "Library",         label: "Library" },
  { id: "Recommendations", label: "Picks" },
  { id: "Stats",           label: "Stats" },
  { id: "Steam",           label: "Steam" },
];

export default function App() {
  const [games, setGames] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gamemind-games")) || []; } catch { return []; }
  });
  const [tab, setTab] = useState("Library");
  const [editingGame, setEditingGame] = useState(null);
  const { toasts, addToast } = useToast();

  useEffect(() => { localStorage.setItem("gamemind-games", JSON.stringify(games)); }, [games]);

  const addGame = (game) => { setGames((p) => [game, ...p]); setTab("Library"); addToast(`✓ ${game.title} added`); };
  const updateGame = (u) => { setGames((p) => p.map((g) => g.id === u.id ? u : g)); setEditingGame(null); setTab("Library"); addToast(`✓ ${u.title} updated`); };
  const deleteGame = (id) => { const g = games.find((x) => x.id === id); setGames((p) => p.filter((x) => x.id !== id)); addToast(`Removed ${g?.title || "game"}`, "error"); };
  const startEdit = (game) => { setEditingGame(game); setTab("Add Game"); };
  const cancelEdit = () => { setEditingGame(null); setTab("Library"); };
  const toggleFav = (id) => {
    const g = games.find((x) => x.id === id);
    setGames((p) => p.map((x) => x.id === id ? { ...x, favourite: !x.favourite } : x));
    addToast(g?.favourite ? "Removed from favourites" : "♥ Added to favourites");
  };
  const importGames = (imported) => {
    const existing = new Set(games.map((g) => g.title.toLowerCase()));
    const fresh = imported.filter((g) => !existing.has(g.title?.toLowerCase()));
    setGames((p) => [...fresh, ...p]);
    return { added: fresh.length, skipped: imported.length - fresh.length };
  };

  return (
    <div className="min-h-screen bg-[#0a0a12] text-[#f0eeff]" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <ToastContainer toasts={toasts} />

      {/* Header */}
      <header className="border-b border-white/[0.05] sticky top-0 z-20 bg-[#0a0a12]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-400 flex items-center justify-center">
                <span className="text-[#0a0a12] text-xs font-black">G</span>
              </div>
              <span className="font-bold text-[#f0eeff] tracking-tight">GameMind</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-white/15 tabular-nums">{games.length} logged</span>
            </div>
          </div>

          <nav className="flex">
            {TABS.map((t) => (
              <button key={t.id}
                onClick={() => { if (t.id !== "Add Game") setEditingGame(null); setTab(t.id); }}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${tab === t.id ? "text-amber-400" : "text-white/25 hover:text-white/50"}`}>
                {t.label}
                {tab === t.id && <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-amber-400 rounded-full" />}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
        {tab === "Add Game" && <AddGameForm key={editingGame?.id ?? "new"} onAdd={addGame} onUpdate={updateGame} onCancelEdit={cancelEdit} editingGame={editingGame} existingGames={games} />}
        {tab === "Library" && <Library games={games} onDelete={deleteGame} onEdit={startEdit} onToggleFavourite={toggleFav} onImport={importGames} addToast={addToast} />}
        {tab === "Recommendations" && <Recommendations games={games} />}
        {tab === "Stats" && <Stats games={games} />}
        {tab === "Steam" && <SteamConnect />}
      </main>
    </div>
  );
}