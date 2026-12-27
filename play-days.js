// The daily challenge: number, theme and plan of every day, and makeGame, which builds 10 rounds.
// The account page of play.apmlabs.dev loads this file alone, so the top level uses nothing from the other files.
// The daily challenge is the same for everyone, new at midnight UTC. #1 was 22 December 2026, a Tuesday.
const today = () => Math.floor((Date.now() - Date.UTC(2026, 11, 22)) / 864e5) + 1;
// By weekday, Sunday first. "types" are the screens that fit the theme: six of them play, four others join.
const DAYS = [
  { icon: "📖", name: "Story Sunday", text: "One person. One very bad day. Ten screens.", story: true, types: ["cam", "lock", "mail", "team", "web", "cal", "tabs", "slide", "err", "callchat", "hotel", "fridge", "desk", "stream"] },
  { icon: "📅", name: "Meeting Monday", text: "Slides, budgets and calendars. Somebody forgot to hide something.", types: ["slide", "cal", "sheet", "mail", "desk", "settings", "callchat", "web", "badge"] },
  { icon: "⌨️", name: "Terminal Tuesday", text: "Code, commands and config files. Read before you click.", types: ["term", "code", "env", "example", "pr", "commits", "net", "book", "cloud"] },
  { icon: "📷", name: "Webcam Wednesday", text: "The leak is behind you. Or on the fridge.", types: ["cam", "fridge", "hotel", "badge", "lock", "ticket", "stream", "callchat"] },
  { icon: "💬", name: "Talkative Thursday", text: "Messages, inboxes and chats. People say too much.", types: ["lock", "team", "mail", "callchat", "ai", "clip", "tabs", "desk"] },
  { icon: "🔥", name: "Friday Deploy", text: "Everything goes wrong at the same time. More surprises than on any other day.", twists: 8, types: ["logs", "err", "cloud", "commits", "team", "term", "net", "pr", "env"] },
  { icon: "🏠", name: "Home Saturday", text: "No work today. The leaks came home with you.", types: ["home", "stream", "ticket", "fridge", "hotel", "vault", "lock", "clip"] },
];
const themeOf = (n) => DAYS[new Date(Date.UTC(2026, 11, 21 + n)).getUTCDay()];
const daySeed = (n) => Math.imul(n, 0x9e3779b1) >>> 0;

const REST = 14; // a leak does not come back for this many days
const EASY = ["env", "code", "web", "sheet", "slide", "cal", "home", "ticket", "lock", "mail", "hotel", "badge", "fridge", "stream"]; // fine for the first two rounds
const DOUBLE = ["env", "example", "logs", "commits", "clip", "settings", "err", "team", "mail", "callchat", "stream", "home", "fridge", "badge", "hotel", "vault", "tabs", "cloud", "net", "book"]; // can hold two leaks

// Which screens and leaks a day has. It plays all days since #1 in order, so it knows what was used before: every browser gets the same answer.
// ponytail: this is O(days), about 0.1 ms a day. Fine for years.
function planOf(day) {
  const seen = {}, used = {}, all = Object.keys(MAKERS);
  let yesterday = [], plan;
  for (let d = 1; d <= day; d++) {
    rand = mulberry32(daySeed(d) ^ 0x5bd1e995);
    const fresh = (type) => POOLS[type].map((_, i) => i).filter((i) => d - (used[type + i] ?? -99) > REST);
    const oldest = (list, n) => shuffle(list).sort((a, b) => (seen[a] ?? 0) - (seen[b] ?? 0)).slice(0, n);
    const free = all.filter((t) => !yesterday.includes(t) && fresh(t).length), theme = oldest(themeOf(d).types.filter((t) => free.includes(t)), 6);
    const others = oldest(free.filter((t) => !theme.includes(t)), 99), later = themeOf(d + 1).types; // tomorrow's theme keeps its screens for tomorrow
    const types = [...theme, ...others.filter((t) => !later.includes(t)), ...others.filter((t) => later.includes(t))].slice(0, 10);
    // The last round has two leaks. If no chosen screen can hold them, another one takes the place of the last pick.
    const two = (t) => DOUBLE.includes(t) && fresh(t).length > 1;
    if (!types.some(two)) types[9] = oldest(free.filter((t) => two(t) && !types.includes(t)), 1)[0];
    const end = pickOne(types.filter(two)), rest = shuffle(types.filter((t) => t !== end)), easy = rest.filter((t) => EASY.includes(t)).slice(0, 2);
    const order = [...easy, ...rest.filter((t) => !easy.includes(t)), end], clean = some([2, 3, 4, 5, 6, 7, 8], 2);
    const picks = order.map((t, i) => {
      const n = i === 9 ? 2 : clean.includes(i) ? 0 : 1, got = shuffle(fresh(t)).sort((a, b) => (used[t + a] ?? 0) - (used[t + b] ?? 0)).slice(0, n);
      for (const k of got) used[t + k] = d;
      seen[t] = d; return got;
    });
    yesterday = order; plan = { order, picks };
  }
  return plan;
}

// Twists: "flash" (wrong window, seen for a moment), "type" (written live), "lag" (bad connection), "popup" (something covers the screen),
// "dark" (the light goes out), "spill" (coffee), "lies" (somebody in the chat lies), "drift" (the window moves), "refresh" (everything changes place).
const TWISTS = {
  flash: ["env", "code", "term", "sheet", "commits", "example", "settings", "clip", "err", "pr", "cloud", "vault", "tabs", "stream"], type: ["env", "code", "term", "commits", "example", "ai", "err", "pr", "book", "team", "callchat"], lag: null,
  popup: ["env", "code", "web", "sheet", "cam", "term", "pr", "cal", "commits", "ai", "example", "settings", "err", "mail", "team", "home", "cloud", "net", "book", "stream"], dark: null, spill: null, lies: null, drift: null,
  refresh: ["env", "example", "settings", "clip", "err", "cal", "commits", "mail", "team", "stream", "home", "vault", "tabs", "cloud", "net", "ticket"],
};

// Ten rounds that get harder. Two of them have nothing to find, and the last one has two leaks. With a day it is the plan of that day.
function makeGame(isHard = false, day = 0) {
  const theme = day ? themeOf(day) : {}, plan = day ? planOf(day) : null;
  if (day) rand = mulberry32(daySeed(day)); // planOf used rand
  hard = isHard;
  let order = plan?.order;
  if (!order) {
    const all = shuffle(Object.keys(MAKERS)), easy = all.filter((t) => EASY.includes(t)).slice(0, 2), end = all.find((t) => DOUBLE.includes(t) && !easy.includes(t));
    order = [...easy, ...all.filter((t) => t !== end && !easy.includes(t)).slice(0, 7), end];
  }
  const clean = some([2, 3, 4, 5, 6, 7, 8], 2), people = shuffle(PEOPLE), twists = {};
  let bag = [];
  for (const i of hard ? [1, 2, 3, 4, 5, 6, 7, 8] : some([1, 2, 3, 4, 5, 6, 7, 8], theme.twists ?? 6).sort()) {
    if (!bag.length) bag = shuffle(Object.keys(TWISTS));
    const t = bag.find((x) => !TWISTS[x] || TWISTS[x].includes(order[i]));
    if (t) { twists[i] = t; bag.splice(bag.indexOf(t), 1); }
  }
  const hero = theme.story ? makePerson(people[0]) : null;
  return order.map((type, i) => {
    const pool = POOLS[type], got = plan ? plan.picks[i].map((k) => pool[k]) : some(pool, i === 9 ? 2 : clean.includes(i) ? 0 : 1), count = got.length;
    const r = MAKERS[type](count, got.map((f) => f())), base = i === 9 ? 11 : i < 2 ? 9 : i < 6 ? 8 : 7, slow = ["logs", "tabs", "net", "cloud", "book"].includes(type) || ["dark", "spill"].includes(twists[i]);
    const at = 7 * 60 + i * 85, story = hero && `${String(Math.floor(at / 60)).padStart(2, "0")}:${String(at % 60).padStart(2, "0")} ${STORY[type].replace(/\bN\b/g, hero.name)}`;
    return { ...r, type, count, twist: twists[i], person: hero ?? makePerson(people[i]), clean: !count, story, seconds: (base + (slow ? 1 : 0)) * (hard ? .7 : 1) };
  });
}
