// Hollow Descent: The Depths of Ruin play counter.
// POST /api/plays  {id, ev:'start'|'lv', hero, lv, mode, vr}  -> counts a play / a level reached
// GET  /api/plays?key=STATS_KEY                              -> the totals (only with the right key)
import { getStore } from "@netlify/blobs";

const HEROES = ["barbarian", "valkyrie", "elf", "wizard"];
const MODES = ["solo", "couch", "online"];
const blank = () => ({ players: 0, plays: 0, deepest: 0, vrPlays: 0, days: {}, newPlayers: {}, heroes: {}, modes: {}, levels: {}, since: new Date().toISOString(), last: null });
const trimDays = (o) => { const k = Object.keys(o).sort(); while (k.length > 180) delete o[k.shift()]; };

export default async (req) => {
  const store = getStore({ name: "sgvr-plays", consistency: "strong" });
  const url = new URL(req.url);

  if (req.method === "GET") {
    const key = process.env.STATS_KEY;
    if (!key) return new Response("The STATS_KEY setting has not been added on Netlify yet.", { status: 503 });
    if (url.searchParams.get("key") !== key) return new Response("Wrong key.", { status: 403 });
    const s = (await store.get("stats", { type: "json" })) || blank();
    return Response.json(s, { headers: { "cache-control": "no-store" } });
  }
  if (req.method !== "POST") return new Response("", { status: 405 });

  let b;
  try { b = await req.json(); } catch { return new Response("bad", { status: 400 }); }
  const id = String(b.id || "");
  if (!/^[a-f0-9]{16,40}$/.test(id)) return new Response("bad", { status: 400 });
  const lv = Math.max(1, Math.min(999, b.lv | 0));
  const day = new Date().toISOString().slice(0, 10);

  const s = (await store.get("stats", { type: "json" })) || blank();
  if (b.ev === "start") {
    if (!(await store.get("p/" + id))) {
      await store.set("p/" + id, day);
      s.players++;
      s.newPlayers[day] = (s.newPlayers[day] || 0) + 1;
    }
    s.plays++;
    s.days[day] = (s.days[day] || 0) + 1;
    if (HEROES.includes(b.hero)) s.heroes[b.hero] = (s.heroes[b.hero] || 0) + 1;
    if (MODES.includes(b.mode)) s.modes[b.mode] = (s.modes[b.mode] || 0) + 1;
    if (b.vr) s.vrPlays++;
    s.last = new Date().toISOString();
  } else if (b.ev === "lv") {
    s.levels[lv] = (s.levels[lv] || 0) + 1;
  } else return new Response("bad", { status: 400 });
  if (lv > s.deepest) s.deepest = lv;
  trimDays(s.days); trimDays(s.newPlayers);
  await store.setJSON("stats", s);
  return new Response("ok");
};

export const config = { path: "/api/plays" };
