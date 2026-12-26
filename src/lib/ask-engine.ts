// Rule-based matching for the website's question helper. No AI and no network:
// the visitor's question is normalised, compared with each topic's keywords
// (in both languages, with small typos allowed), and turned into one or more
// replies. Tests: node scripts/assistant/test.ts

import type { SmallTalk, Topic, TopicId } from "../content/assistant";

export type Reply =
  | { t: "topic"; id: TopicId }
  | { t: "plan"; n: number }
  | { t: "method"; name: string; listed: boolean }
  | { t: "small"; k: SmallTalk; ids?: TopicId[] }
  | { t: "miss"; q: string };

type Method = { name: string; listed: boolean; keys: string[] };

const STOP = new Set(
  (
    "a an the is are am be do does did can could will would should i me my we our you your it its this that these those to of for in on at by with and or " +
    "how what which who when where why there here have has had any some please tell know want like about get just also more much many really " +
    "ma waa iyo ka ku u la oo ah aan ayaan ayuu ayay baa buu bay sidee maxaa maxay waxaan waxay waxuu haddii hadii mise sow yaa ii kuu noo idin " +
    "si wax kale miyaa miyuu karaa kartaa karaan karo"
  ).split(" "),
);

/** Lower case, no accents or apostrophes, punctuation to spaces. */
export function normalise(s: string) {
  return ` ${s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/['’`ʼ]/g, "")
    .replace(/(\d),(\d)/g, "$1$2")
    .replace(/[^\p{L}\p{N}$]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
}

/** One form per word: doubled vowels squashed (Somali spelling varies), simple English plurals dropped. */
function stem(w: string) {
  let x = w.replace(/([aeiou])\1+/g, "$1");
  if (x.length > 4) x = x.replace(/ies$/, "y").replace(/(?<=[^s])s$/, "");
  return x;
}
const phrase = (s: string) => normalise(s).trim().split(" ").map(stem).join(" ");

/** Edit distance with transpositions, stopping early once it exceeds max. */
function close(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let best = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      best = Math.min(best, d[i][j]);
    }
    if (best > max) return false;
  }
  return d[a.length][b.length] <= max;
}

type Prepared = { id: TopicId; phrases: string[]; words: string[] };
const cache = new WeakMap<object, Prepared[]>();

function prepare(topicSets: Record<TopicId, Topic>[]): Prepared[] {
  const hit = cache.get(topicSets[0]);
  if (hit) return hit;
  const ids = Object.keys(topicSets[0]) as TopicId[];
  const out = ids.map((id) => {
    const keys = new Set(topicSets.flatMap((s) => s[id].keys).map(phrase).filter(Boolean));
    const all = [...keys];
    return { id, phrases: all.filter((k) => k.includes(" ") || k === "$"), words: all.filter((k) => !k.includes(" ") && k !== "$") };
  });
  cache.set(topicSets[0], out);
  return out;
}

function scoreAll(text: string, topics: Prepared[]) {
  // "Do you support schools?" asks about schools, not about our support.
  const flat = ` ${normalise(text).replace(" you support ", " you ").trim().split(" ").map(stem).join(" ")} `;
  const words = flat.trim().split(" ").filter((w) => w && !STOP.has(w));
  return topics
    .map(({ id, phrases, words: keys }) => {
      let s = 0;
      for (const p of phrases) if (p === "$" ? flat.includes("$") : flat.includes(` ${p} `)) s += 3;
      for (const w of words) {
        let best = 0;
        for (const k of keys) {
          if (w === k) best = Math.max(best, 2);
          else if (w.length >= 5 && k.length >= 5 && close(w, k, w.length >= 8 ? 2 : 1)) best = Math.max(best, 1.3);
          else if (k.length >= 5 && w.startsWith(k)) best = Math.max(best, 1);
        }
        s += best;
      }
      return { id, s };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
}

/** Scores for each topic, best first. For tests and tuning. */
export const rank = (q: string, topicSets: Record<TopicId, Topic>[]) => scoreAll(q, prepare(topicSets));

const has = (flat: string, list: string[]) => list.some((p) => flat.includes(` ${p} `));

const GREET = ["hi", "hello", "hey", "salaan", "salam", "asc", "assalamu alaikum", "asalamu alaykum", "nabad", "good morning", "good afternoon", "good evening", "subax wanaagsan", "galab wanaagsan"];
const THANKS = ["thanks", "thank you", "thx", "mahadsanid", "mahadsantahay", "mahadsan", "waad mahadsantahay", "great", "ok thanks", "perfect"];
const BYE = ["bye", "goodbye", "see you", "nabadgelyo", "nabad gelyo", "ciao"];
const WHO = ["who are you", "are you a bot", "are you human", "are you real", "are you ai", "is this ai", "adigu yaad tahay", "yaad tahay", "ma qof baad tahay", "ma bot baad tahay"];
const HELP = ["help", "menu", "options", "topics", "what can you do", "what can i ask", "caawi", "i caawi", "maxaan weydiin karaa"];
const MORE = ["more", "tell me more", "and then", "what else", "go on", "faahfaahin", "intaas ka badan", "wax kale", "sii wad"];
const PEOPLE = ["staff", "staffs", "employee", "employees", "people", "person", "persons", "user", "users", "worker", "workers", "team", "member", "members", "cashier", "cashiers", "waiter", "waiters", "shaqaale", "shaqaalaha", "qof", "qofood", "xubnood", "xubin", "dad", "nin", "ruux"];
const PAY_CONTEXT = ["pay", "payment", "payments", "accept", "take", "support", "supports", "record", "lacag", "bixin", "aqbal", "qaadan", "qaadataan"];
const JOIN = [" and ", " also ", " plus ", " iyo ", " sidoo kale ", "?", ",", " & "];

/** Turns one question into replies. `last` is the last topic answered, for follow-ups. */
export function answer(question: string, topicSets: Record<TopicId, Topic>[], methods: Method[], last?: TopicId): Reply[] {
  const q = question.trim();
  if (!q) return [];
  const flat = normalise(q);
  const ranked = scoreAll(q, prepare(topicSets));
  const top = ranked[0];
  const strong = top && top.s >= 2;

  // A team size gets a plan recommendation: "we are 30 staff", "12 shaqaale".
  const team = flat.match(/ (\d{1,4}) (?:\w+ )?(\w+) /);
  if (team && PEOPLE.includes(team[2])) {
    const n = Number(team[1]);
    if (n > 0) return [{ t: "plan", n }];
  }
  const nb = flat.match(/ (\d{1,4}) /);
  if (nb && Number(nb[1]) > 0 && (top?.id === "price" || top?.id === "staff") && has(flat, PEOPLE)) return [{ t: "plan", n: Number(nb[1]) }];

  // "Can I pay for Hiilsan with ZAAD?" is about paying us, not about the till.
  const ours = ranked.find((r) => r.id === "paysub")?.s ?? 0;
  if (ours >= 5 || (top?.id === "paysub" && ours >= 3)) return [{ t: "topic", id: "paysub" }];

  // A named payment method gets a direct yes or no.
  const named = methods.find((m) => has(flat, m.keys.map((k) => normalise(k).trim())));
  if (named && (has(flat, PAY_CONTEXT) || flat.trim().split(" ").length <= 4 || !strong || top?.id === "payments")) {
    return [{ t: "method", name: named.name, listed: named.listed }];
  }

  // "Are you a bot?" is about this helper, not the AI assistant in the app.
  if (has(flat, WHO)) return [{ t: "small", k: "who" }];
  // Other small talk only when the message is not also a real question.
  if (!strong) {
    if (has(flat, THANKS)) return [{ t: "small", k: "thanks" }];
    if (has(flat, BYE)) return [{ t: "small", k: "bye" }];
    if (has(flat, HELP)) return [{ t: "small", k: "help" }];
    if (has(flat, MORE) && last) return [{ t: "small", k: "more", ids: topicSets[0][last].next }];
    if (has(flat, GREET)) return [{ t: "small", k: "hi" }];
  }

  if (!top || top.s < 1.3) return [{ t: "miss", q }];

  const second = ranked[1];
  // Two questions in one message: answer both.
  if (second && second.s >= 2 && second.s >= top.s * 0.6 && JOIN.some((j) => flat.includes(j) || (/[?,&]/.test(j) && q.replace(/[?!.,\s]+$/, "").includes(j.trim())))) {
    const words = flat.trim().split(" ").filter((w) => !STOP.has(w)).length;
    if (words >= 2) return [{ t: "topic", id: top.id }, { t: "topic", id: second.id }];
  }
  // Too close to call on a weak match: let the visitor choose.
  if (second && top.s < 3 && second.s >= top.s * 0.85) {
    return [{ t: "small", k: "pick", ids: ranked.slice(0, 3).map((r) => r.id) }];
  }
  return [{ t: "topic", id: top.id }];
}
