// Geo Buddy — the whole app: screens, state, quiz modes, map explorer, parent zone.
// Loaded as an ES module after geo-data.js / geo-flags.js / *-map-data.js globals.

import { panorama, clues } from "./journey.js";
import { privacy, privacyHTML } from "./privacy.js";
import { catalogue, matches, layers, atlasParams, atlasKind } from "./atlas.js";
import { bands, ageLabel, agePicker, expedition, scene } from "./adventure.js";
import { GEO } from "../geo-data.js";
import { flagUrl } from "../geo-flags.js";

/* ================= data refs ================= */
const DIVS = GEO.divisions; // 8 divisions
const CTRY = GEO.countries; // 194 countries
const REGIONS = GEO.regions; // 5 regions
const DISTS = GEO.districts; // 64 districts
const EXTRAS = GEO.extras || []; // v2.1: territories & non-UN places (Explore only)
const LANDMARKS = GEO.landmarks || []; // v2.3: 100 world + 18 Bangladesh landmarks
const lmIdx = Object.fromEntries(LANDMARKS.map((l) => [l.id, l]));
const lname = (l) => (_lang === "bn" ? l.bn : l.en);
const lfact = (l) => (_lang === "bn" ? l.factBn : l.factEn);
/* where a landmark is, as a child would say it: country (world) or district · division (BD) */
function lmPlace(l) {
  if (l.scope === "world") { const c = ctryIdx[l.country]; return c ? cname(c) : ""; }
  const d = distIdx[l.dist], dv = divIdx[l.div];
  return [d && dname(d), dv && name(dv)].filter(Boolean).join(" · ");
}
const NATIONAL = GEO.national;

const BD_MAP = window.BD_MAP || {};
const BD_LABELS = window.BD_LABELS || {};
const BD_MAP_D = window.BD_MAP_D || {};
const BD_LABELS_D = window.BD_LABELS_D || {};
const BD_RIVERS = window.BD_RIVERS || []; // v2.1: Padma, Jamuna, Meghna, Teesta, Karnaphuli, Surma, Rupsha
const WORLD_MAP = window.WORLD_MAP || {};
const WORLD_LABELS = window.WORLD_LABELS || {};
// v2.1 atlas layers (assets/world-map-data.js): marker dots for countries too
// small to tap, sphere outline, graticule, rivers, lakes, ocean/continent names
const WORLD_DOTS = window.WORLD_DOTS || {};
const WORLD_SPHERE = window.WORLD_SPHERE || "";
const WORLD_GRAT = window.WORLD_GRAT || "";
const WORLD_RIVERS = window.WORLD_RIVERS || [];
const WORLD_LAKES = window.WORLD_LAKES || [];
const WORLD_TEXT = window.WORLD_TEXT || [];

const divIdx = {};
for (const d of DIVS) divIdx[d.id] = d;
const divByEn = {};
for (const d of DIVS) divByEn[d.en] = d;
const distIdx = {};
for (const d of DISTS) distIdx[d.id] = d;
const distByEn = {};
for (const d of DISTS) distByEn[d.en] = d;
const ctryIdx = {}; // by id (iso3/did-use numeric)
for (const c of CTRY) ctryIdx[c.id] = c;
const ctryByFlag = {};
for (const c of CTRY) ctryByFlag[c.flagCode] = c;

const AVATARS = [
  { icon: "🐯", color: "#E5281E", name: "Tiger" },
  { icon: "🦊", color: "#F49B1F", name: "Fox" },
  { icon: "🐨", color: "#6A5ACD", name: "Koala" },
  { icon: "🐼", color: "#2C6E8A", name: "Panda" },
  { icon: "🦜", color: "#2FA56A", name: "Parrot" },
  { icon: "🐬", color: "#189AB4", name: "Dolphin" },
  { icon: "🐘", color: "#8D6E63", name: "Elephant" },
  { icon: "🦁", color: "#C0392B", name: "Lion" },
];

/* ================= i18n ================= */
const L = {
  en: {
    brand: "Geo Buddy", brandSub: "Bangladesh • World",
    tagline: "Learn countries, flags, capitals & maps!",
    "welcome.start": "Start exploring",
    langSwitch: "বাংলা",
    hello: "Hello", helloDone: "Great job",
    navHome: "Home", navPlay: "Play", navExplore: "Explore", navParent: "Parents", navMap: "Atlas", navJourney: "Journey",
    journeyStars: "{n} of {total} stars", journeyHint: "Earn a star on each stop to open the next one",
    tipDaily: "Today's challenge is waiting!", tipWeak: "Let's fix a weak spot today!", tipExplore: "Let's explore somewhere new!",
    explore: "Explore", exploreSub: "Browse divisions & countries, see photos and fun facts",
    play: "Play", playSub: "Quizzes, flags, find-on-map & daily challenge",
    map: "Map Explorer", mapSub: "Tap divisions and countries on the map",
    daily: "Daily Challenge", dailySub: "Fresh 10 questions every day — build your streak!",
    clock: "Beat the Clock", clockSub: "Answer as many as you can in 60 seconds",
    custom: "Custom Quiz", customSub: "Pick your own scope, types and length",
    profile: "Choose who is playing",
    newProfile: "New player",
    addName: "What's the player's name?",
    pickAvatar: "Pick an avatar",
    start: "Start", create: "Create", cancel: "Cancel", close: "Close",
    "wrong.try": "Try again", "wrong.next": "Nice try",
    correct: "Correct!", wrong: "Oops!",
    score: "Score", answered: "Answered", best: "Best",
    "results.great": "Amazing!", "results.good": "Well done!", "results.keep": "Keep practising!",
    again: "Play again", home: "Home", share: "Share result",
    streakFlame: "day streak", dailyDone: "Daily done today!",
    "daily.title": "Daily Challenge",
    "daily.notyet": "Finish today's challenge to earn today's streak.",
    findPromptBD: "Tap {X} on the map", findPromptWorld: "Tap {X} on the map",
    "map.hint.bd": "Tap a division to explore",
    "map.hint.bdd": "Tap a district to explore",
    licNeeded: "Ask a parent to activate a key for this section",
    updateReady: "New version ready — tap to update",
    homeDailyDone: "Come back tomorrow to keep your {n}-day streak",
    theme: "Appearance", themeSub: "Light, dark, or follow the phone", theme_auto: "Auto", theme_light: "Light", theme_dark: "Dark",
    licenceSubLocked: "Quizzes need an activated key. Explore and the maps are always free.",
    shareProgress: "Share progress with your school", shareProgressSub: "Optional. Sends all profiles’ names, scores, weak spots and last practice date with your email and device ID to Geo Buddy for the licence holder’s class dashboard. Switching off stops future uploads.",
    deleteShared: "Delete shared progress", deleteSharedSub: "Removes the names and scores this phone sent for the class dashboard and turns sharing off. Progress on this phone stays.",
    confirmDeleteShared: "Delete the shared progress of every player on this phone from our server?", deletedShared: "Shared progress deleted", deleteSharedFail: "Not deleted yet. Sharing is off. Go online and try again.",
    privacy: "Privacy",
    continueQuiz: "Got it", answerIs: "Correct answer",
    classProgress: "Class progress", classEmpty: "No pupil has played on this key yet.", classCount: "{n} pupils", loading: "Loading…",
    reportMistake: "Report a mistake", reportPlaceholder: "What is wrong? (name, spelling, fact, map…)", reportEmail: "Your email (optional)", send: "Send", reportThanks: "Thank you — we will check it",
    teacher: "Teacher", teacherCode: "Teacher code", teacherCodeSub: "Optional — given with school and coaching plans.", save: "Save", saved: "Saved",
    buyTitle: "Get the full app", buyStep1: "Send the amount by bKash to {bkash} (Send Money)",
    buyStep2: "Message us the bKash number you paid from and your email", buyStep3: "You get your key within a day — type it above",
    buyWa1: "Tap WhatsApp below and send us your email address", buyWa2: "We reply with the bKash payment details", buyWa3: "After payment you get your key within a day — type it above",
    buyMsgWa: "Hello! I would like to buy Geo Buddy ({price}).\nEmail: \nDevice: {dev}",
    buyMsg: "Hello! I would like to buy Geo Buddy ({price}).\nEmail: \nbKash number paid from: \nDevice: {dev}",
    sugWeak: "Practise your weak spot", sugNew: "Try something new", sugStart: "Start here",
    sugDivisions: "Bangladesh divisions", sugDistricts: "Bangladesh districts", sugWorld: "World flags, capitals & map",
    learned: "You got these right:", xpGained: "+{n} XP", levelUpTitle: "Level {n}!",
    "map.hint.world": "Tap a country to explore",
    mapCountBD: "{d} divisions · {z} districts", mapCountWorld: "{c} countries on the map",
    extrasChip: "Territories & others", extrasNote: "{n} places that are not UN member countries — islands, territories and special regions. Just for exploring; they never come up in quizzes.",
    extraTerritory: "Territory or dependency", extraIndependent: "Independent, not a UN member", partOf: "Region",
    currency: "Money", languages: "Languages", dial: "Phone code", demonym: "People are called", tld: "Web address", moreFacts: "More facts",
    landmarks: "Landmarks", lmSub: "Famous places of Bangladesh and the world", lmWorld: "World", lmBD: "Bangladesh",
    lmKind_built: "Building", lmKind_natural: "Nature", lmKind_ancient: "Ancient",
    deckLandmarksWorld: "World landmarks", deckLandmarksBD: "Bangladesh landmarks", whereIs: "Where is it?",
    packsTitle: "Offline packs", packsSub: "Optional downloads so pictures and voices work without internet",
    packPhotos: "Pictures", packPhotosSub: "A photo for every country and district", packAudio: "Bangla voice", packAudioSub: "Real spoken names instead of the phone's robot voice",
    packGet: "Download", packRemove: "Remove", packDone: "Downloaded", packBusy: "{n} of {total}…", packNeedNet: "Connect to the internet to download", packNotReady: "Coming soon", packFail: "Download stopped — try again",
    "map.hint.quiz": "Tap the correct place on the map",
    back: "Back",
    search: "Search…",
    regionAll: "All", region: "Region",
    sectionBD: "Bangladesh", sectionWorld: "World",
    worldCount: "{n} countries",
    division: "Division", hq: "Headquarters", area: "Area", pop: "Population", density: "Density/km²",
    districts: "Districts", upazilas: "Upazilas", unions: "Unions", est: "Established", rivers: "Rivers",
    listen: "Listen", favorite: "Favorite", starsEarned: "Stars earned",
    favorites: "Favorites", favoriteRemoved: "Removed from favorites",
    noResults: "Nothing found", subRegion: "Sub-region", neighbors: "Neighbours",
    capital: "Capital", flag: "Flag",
    qtypes: {
      "lm-clue": "Postcard clues",
      "bd-hq": "Two district clues", "bd-fact": "Division from fact", "bd-find": "Find division on map",
      "d-div": "Division → District", "div-d": "District → Division", "d-find": "Find district on map",
      "wf": "Flag → Country", "wc": "Country → Flag", "wh": "Country → Capital", "hc": "Capital → Country",
      "world-find": "Find country on map", "wn": "Neighbours", "wb": "Which is bigger?", "wt": "Type the country",
      "bd-type": "Type the division", "wsh": "Guess the shape", "wr": "Which continent?",
      "lm-c": "Landmark → Country", "lm-name": "Name the landmark", "lm-find": "Where is this photo?", "lm-div": "Landmark → Division",
    },
    qprompts: {
      "bd-hq": "Which division includes both {X}?",
      "bd-fact": "Which division is this?",
      "d-div": "Which district is in {X}?",
      "div-d": "Which division is {X} in?",
      "wf": "Which country's flag is this?",
      "wc": "Which flag belongs to {X}?",
      "wh": "What is the capital of {X}?",
      "hc": "Which country has the capital {X}?",
      "wn": "Which country shares a border with {X}?",
      "wb": "Which country is bigger?",
      "wt": "Type the name of this country",
      "bd-type": "Which division includes {X}? Type its name.",
      "wsh": "Which country has this shape?",
      "wr": "Which continent is {X} in?",
      "lm-c": "Which country is this landmark in?",
      "lm-name": "What is this place called?",
      "lm-find": "Where is this photo? Tap the map",
      "lm-div": "Which division is this landmark in?",
    },
    typeHere: "Type your answer…", check: "Check", showMe: "Show me",
    learn: "Learn", learnSub: "Flip cards first, then quiz yourself", learnPick: "What do you want to learn?",
    deckDivisions: "Bangladesh divisions", deckDistrictsOf: "Districts of {X}", deckRegion: "Countries of {X}",
    cardOf: "Card {n} of {total}", tapToFlip: "Tap to flip", quizMe: "Quiz me on these", deckDone: "Deck finished!",
    dueToday: "{n} to review today",
    setupScope: "Where to play?", setupTypes: "Question types", setupCount: "How many?",
    scopeBD: "Bangladesh", scopeWorld: "World", scopeBDWorld: "Bangladesh + World",
    typeCount: "{n} questions", adaptive: "Focus on my mistakes",
    playBtn: "Let's play!", parentZone: "Parent Zone",
    pinTitle: "Parent PIN", pinEnter: "Enter the 4-digit PIN", pinSetTitle: "Set a parent PIN",
    pinNew: "Choose a 4-digit PIN", pinConfirm: "Enter it again to confirm", pinWrong: "Incorrect PIN",
    pinUnlocked: "Parent zone",
    settings: "Settings", langLock: "Lock the language", langLockSub: "Keep English or Bangla fixed",
    clearData: "Erase all progress", clearDataSub: "Remove profiles, stars and stats",
    confirmClear: "Really erase everything?", export: "Save a backup file",
    exportSub: "Save your child's progress as a file", exportDone: "Backup downloaded",
    about: "About & sources", aboutSub: "Data sources and credits",
    profileStats: "Progress", totalAsked: "Questions asked", totalCorrect: "Correct answers",
    noProfilesYet: "No players yet — create one!",
    off: "Offline", online: "Online", placeholder: "Photo needs the internet 📶",
    confirmDelProfile: "Delete this player?",
    justDeleted: "Player deleted", changedLang: "Language changed",
    photoCredits: "Photo: {a} · CC licensed · Wikimedia Commons",
    dataSources: "Facts: mledoze/countries (ODbL) · Flags: lipis/flag-icons (MIT) · Maps, rivers & lakes: Natural Earth (public domain; borders drawn as they are on the ground, without taking sides in disputes) · Photos: Wikidata & Wikimedia Commons, credited on each page · Bangladesh census: BBS 2022 · Some Bangladesh river lines are simplified schoolbook courses.",
    made: "Made with ❤ for curious kids.",
    wrongList: "Review what you missed:", tryAgainBtn: "Practise mistakes",
    soundEff: "Sound effects", soundEffSub: "Correct, wrong & celebration sounds",
    badgeTitle: "Badges", badgeNone: "Complete quizzes to earn badges!",
    level: "Level",
    levelDivisions: "Divisions", levelDistricts: "Districts",
    inDivision: "In {X}", district: "District", districts_: "districts",
    density: "Density", districtPractise: "Practice the district {d} — it is in the {dv} division.",
    licence: "Licence", licenceSub: "Activate a Geo Buddy key (optional)",
    licEmail: "Buyer email", licKey: "Activation key", licActivate: "Activate", licRemove: "Remove key",
    licOpen: "App is fully open", licNoKey: "No key yet",
    licFull: "Bundled licence active", licScope: "Content licence active",
    licRevoked: "This key was revoked.", licRemoved: "Key removed",
    licErrFields: "Enter an email and a key.", licErrNetwork: "Couldn't reach the licence server — try again online.",
    licErrMatch: "That email + key don't match.", licPlan: "Plan: {plan}", licOffline: "Offline — using the last checked status.",
    licDevices: "{n} of {limit} devices",
  },
  bn: {
    brand: "জিও বাডি", brandSub: "বাংলাদেশ • বিশ্ব",
    tagline: "দেশ, পতাকা, রাজধানী ও মানচিত্র শিখি!",
    "welcome.start": "শুরু করি",
    langSwitch: "English",
    hello: "হ্যালো", helloDone: "দারুণ!",
    navHome: "হোম", navPlay: "খেলা", navExplore: "ঘুরে দেখি", navParent: "অভিভাবক", navMap: "অ্যাটলাস", navJourney: "যাত্রা",
    journeyStars: "{total}টির মধ্যে {n} তারা", journeyHint: "প্রতিটি ধাপে একটি তারা পেলে পরেরটি খুলবে",
    tipDaily: "আজকের চ্যালেঞ্জ অপেক্ষা করছে!", tipWeak: "চলো আজ একটা দুর্বল জায়গা ঠিক করি!", tipExplore: "চলো নতুন কোথাও ঘুরে আসি!",
    explore: "ঘুরে দেখি", exploreSub: "বিভাগ ও দেশ ঘুরে দেখো, ছবি এবং মজার তথ্য",
    play: "খেলা", playSub: "কুইজ, পতাকা, মানচিত্র ও দৈনিক চ্যালেঞ্জ",
    map: "মানচিত্র", mapSub: "মানচিত্রে বিভাগ ও দেশ স্পর্শ করো",
    daily: "দৈনিক চ্যালেঞ্জ", dailySub: "প্রতিদিন নতুন ১০ প্রশ্ন — ধারাবাহিকতা ধরে রাখো!",
    clock: "আরও দ্রুত", clockSub: "৬০ সেকেন্ডে যত পারো উত্তর দাও",
    custom: "নিজের কুইজ", customSub: "নিজের পছন্দের বিষয়, ধরন ও প্রশ্নসংখ্যা",
    profile: "কে খেলবে?",
    newProfile: "নতুন খেলোয়াড়",
    addName: "খেলোয়াড়ের নাম কী?",
    pickAvatar: "ছবি বেছে নাও",
    start: "শুরু", create: "তৈরি", cancel: "বাতিল", close: "বন্ধ",
    "wrong.try": "আবার চেষ্টা", "wrong.next": "ঠিক আছে",
    correct: "সঠিক!", wrong: "উফ!",
    score: "স্কোর", answered: "উত্তর", best: "সেরা",
    "results.great": "অসাধারণ!", "results.good": "সাবাশ!", "results.keep": "আরও অনুশীলন করো!",
    again: "আবার খেলি", home: "হোম", share: "ফলাফল শেয়ার",
    streakFlame: "দিনের ধারা", dailyDone: "আজকের চ্যালেঞ্জ শেষ!",
    "daily.title": "দৈনিক চ্যালেঞ্জ",
    "daily.notyet": "আজকের চ্যালেঞ্জ শেষ করো, ধারা গড়তে।",
    findPromptBD: "মানচিত্রে {X} স্পর্শ করো", findPromptWorld: "মানচিত্রে {X} স্পর্শ করো",
    "map.hint.bd": "বিভাগে স্পর্শ করো",
    "map.hint.bdd": "জেলায় স্পর্শ করো",
    licNeeded: "এই অংশের জন্য অভিভাবককে কী চালু করতে বলো",
    updateReady: "নতুন সংস্করণ প্রস্তুত — আপডেট করতে স্পর্শ করো",
    homeDailyDone: "{n} দিনের ধারা ধরে রাখতে কাল আবার এসো",
    theme: "চেহারা", themeSub: "হালকা, গাঢ়, বা ফোনের মতো", theme_auto: "স্বয়ং", theme_light: "হালকা", theme_dark: "গাঢ়",
    licenceSubLocked: "কুইজের জন্য চালু করা কী দরকার। ঘুরে দেখা ও মানচিত্র সবসময় বিনামূল্যে।",
    shareProgress: "স্কুলের সাথে অগ্রগতি শেয়ার", shareProgressSub: "ঐচ্ছিক। লাইসেন্সধারীর ক্লাস ড্যাশবোর্ডের জন্য সব শিশুর নাম, স্কোর, দুর্বল বিষয় ও শেষ অনুশীলনের তারিখ আপনার ইমেইল ও ডিভাইস আইডিসহ জিও বাডিতে পাঠানো হয়। বন্ধ করলে নতুন তথ্য পাঠানো হবে না।",
    deleteShared: "শেয়ার করা অগ্রগতি মুছুন", deleteSharedSub: "ক্লাস ড্যাশবোর্ডের জন্য এই ফোন থেকে পাঠানো নাম ও স্কোর মুছে যাবে এবং শেয়ার বন্ধ হবে। ফোনের অগ্রগতি থাকবে।",
    confirmDeleteShared: "এই ফোনের সব খেলোয়াড়ের শেয়ার করা অগ্রগতি আমাদের সার্ভার থেকে মুছবেন?", deletedShared: "শেয়ার করা অগ্রগতি মুছে গেছে", deleteSharedFail: "এখনো মোছা যায়নি। শেয়ার বন্ধ আছে। অনলাইনে গিয়ে আবার চেষ্টা করুন।",
    privacy: "গোপনীয়তা",
    continueQuiz: "বুঝেছি", answerIs: "সঠিক উত্তর",
    classProgress: "ক্লাসের অগ্রগতি", classEmpty: "এই কী-তে এখনো কোনো শিক্ষার্থী খেলেনি।", classCount: "{n} জন শিক্ষার্থী", loading: "লোড হচ্ছে…",
    reportMistake: "ভুল জানাও", reportPlaceholder: "কী ভুল আছে? (নাম, বানান, তথ্য, মানচিত্র…)", reportEmail: "আপনার ইমেইল (ঐচ্ছিক)", send: "পাঠাও", reportThanks: "ধন্যবাদ — আমরা দেখব",
    teacher: "শিক্ষক", teacherCode: "শিক্ষক কোড", teacherCodeSub: "ঐচ্ছিক — স্কুল ও কোচিং প্ল্যানের সাথে দেওয়া হয়।", save: "সংরক্ষণ", saved: "সংরক্ষিত",
    buyTitle: "পূর্ণ অ্যাপ নিন", buyStep1: "বিকাশে {bkash} নম্বরে টাকা পাঠান (Send Money)",
    buyStep2: "যে বিকাশ নম্বর থেকে পাঠালেন সেটি ও আপনার ইমেইল আমাদের মেসেজ করুন", buyStep3: "এক দিনের মধ্যে কী পাবেন — উপরে টাইপ করুন",
    buyMsg: "হ্যালো! আমি Geo Buddy কিনতে চাই ({price})।\nইমেইল: \nযে বিকাশ নম্বর থেকে পাঠিয়েছি: \nডিভাইস: {dev}",
    buyWa1: "নিচের WhatsApp বোতামে চাপ দিয়ে আপনার ইমেইল ঠিকানা পাঠান", buyWa2: "আমরা বিকাশে টাকা পাঠানোর নিয়ম জানিয়ে দেব", buyWa3: "টাকা পাঠানোর পর এক দিনের মধ্যে কী পাবেন — উপরে টাইপ করুন",
    buyMsgWa: "হ্যালো! আমি Geo Buddy কিনতে চাই ({price})।\nইমেইল: \nডিভাইস: {dev}",
    sugWeak: "দুর্বল জায়গায় অনুশীলন করো", sugNew: "নতুন কিছু চেষ্টা করো", sugStart: "এখান থেকে শুরু",
    sugDivisions: "বাংলাদেশের বিভাগ", sugDistricts: "বাংলাদেশের জেলা", sugWorld: "বিশ্বের পতাকা, রাজধানী ও মানচিত্র",
    learned: "এগুলো ঠিক হয়েছে:", xpGained: "+{n} XP", levelUpTitle: "স্তর {n}!",
    "map.hint.world": "দেশে স্পর্শ করো",
    mapCountBD: "{d}টি বিভাগ · {z}টি জেলা", mapCountWorld: "মানচিত্রে {c}টি দেশ",
    extrasChip: "অঞ্চল ও অন্যান্য", extrasNote: "{n}টি জায়গা যারা জাতিসংঘের সদস্য দেশ নয় — দ্বীপ, অঞ্চল ও বিশেষ এলাকা। শুধু ঘুরে দেখার জন্য; কুইজে আসবে না।",
    extraTerritory: "অঞ্চল বা অধীনস্থ এলাকা", extraIndependent: "স্বাধীন, জাতিসংঘের সদস্য নয়", partOf: "অঞ্চল",
    currency: "মুদ্রা", languages: "ভাষা", dial: "ফোন কোড", demonym: "মানুষকে বলা হয়", tld: "ওয়েব ঠিকানা", moreFacts: "আরও তথ্য",
    landmarks: "দর্শনীয় স্থান", lmSub: "বাংলাদেশ ও বিশ্বের বিখ্যাত জায়গা", lmWorld: "বিশ্ব", lmBD: "বাংলাদেশ",
    lmKind_built: "স্থাপনা", lmKind_natural: "প্রকৃতি", lmKind_ancient: "প্রাচীন",
    deckLandmarksWorld: "বিশ্বের দর্শনীয় স্থান", deckLandmarksBD: "বাংলাদেশের দর্শনীয় স্থান", whereIs: "কোথায়?",
    packsTitle: "অফলাইন প্যাক", packsSub: "ইন্টারনেট ছাড়াও ছবি ও কণ্ঠ কাজ করার জন্য ঐচ্ছিক ডাউনলোড",
    packPhotos: "ছবি", packPhotosSub: "প্রতিটি দেশ ও জেলার একটি ছবি", packAudio: "বাংলা কণ্ঠ", packAudioSub: "ফোনের যান্ত্রিক কণ্ঠের বদলে আসল উচ্চারণ",
    packGet: "ডাউনলোড", packRemove: "সরাও", packDone: "ডাউনলোড হয়েছে", packBusy: "{total}টির মধ্যে {n}…", packNeedNet: "ডাউনলোডের জন্য ইন্টারনেটে যুক্ত হোন", packNotReady: "শিগগিরই আসছে", packFail: "ডাউনলোড থেমে গেছে — আবার চেষ্টা করুন",
    "map.hint.quiz": "সঠিক স্থানে স্পর্শ করো",
    back: "ফিরে যাও",
    search: "খোঁজো…",
    regionAll: "সব", region: "অঞ্চল",
    sectionBD: "বাংলাদেশ", sectionWorld: "বিশ্ব",
    worldCount: "{n} টি দেশ",
    division: "বিভাগ", hq: "সদর দপ্তর", area: "আয়তন", pop: "জনসংখ্যা", density: "ঘনত্ব/বর্গকিমি",
    districts: "জেলা", upazilas: "উপজেলা", unions: "ইউনিয়ন", est: "প্রতিষ্ঠা", rivers: "নদী",
    listen: "শোনো", favorite: "পছন্দ", starsEarned: "অর্জিত তারা",
    favorites: "পছন্দের তালিকা", favoriteRemoved: "পছন্দের তালিকা থেকে সরানো হয়েছে",
    noResults: "কিছু পাওয়া যায়নি", subRegion: "উপ-অঞ্চল", neighbors: "প্রতিবেশী",
    capital: "রাজধানী", flag: "পতাকা",
    qtypes: {
      "lm-clue": "পোস্টকার্ডের সূত্র",
      "bd-hq": "দুই জেলা থেকে বিভাগ", "bd-fact": "তথ্য থেকে বিভাগ", "bd-find": "মানচিত্রে বিভাগ খুঁজো",
      "d-div": "বিভাগ → জেলা", "div-d": "জেলা → বিভাগ", "d-find": "মানচিত্রে জেলা খুঁজো",
      "wf": "পতাকা → দেশ", "wc": "দেশ → পতাকা", "wh": "দেশ → রাজধানী", "hc": "রাজধানী → দেশ",
      "world-find": "মানচিত্রে দেশ খুঁজো", "wn": "প্রতিবেশী", "wb": "কোনটি বড়?", "wt": "দেশের নাম লেখো", "wsh": "আকার দেখে বলো", "wr": "কোন মহাদেশে?", "lm-c": "দর্শনীয় স্থান → দেশ", "lm-name": "জায়গার নাম বলো", "lm-find": "ছবিটি কোথায়?", "lm-div": "দর্শনীয় স্থান → বিভাগ",
      "bd-type": "বিভাগের নাম লেখো",
    },
    qprompts: {
      "bd-hq": "{X} কোন বিভাগের জেলা?",
      "bd-fact": "কোন বিভাগের কথা বলা হয়েছে?",
      "d-div": "কোন জেলা {X} বিভাগে আছে?",
      "div-d": "{X} কোন বিভাগে?",
      "wf": "এটি কোন দেশের পতাকা?",
      "wc": "কোনটি {X}-এর পতাকা?",
      "wh": "{X}-এর রাজধানী কী?",
      "hc": "রাজধানী {X} কোন দেশের?",
      "wn": "{X}-এর সাথে কোন দেশের সীমান্ত আছে?",
      "wb": "কোন দেশটি বড়?",
      "wt": "এই দেশের নাম লেখো",
      "wsh": "এই আকারটি কোন দেশের?",
      "wr": "{X} কোন মহাদেশে?",
      "lm-c": "এই দর্শনীয় স্থানটি কোন দেশে?",
      "lm-name": "এই জায়গার নাম কী?",
      "lm-find": "এই ছবিটি কোথায়? মানচিত্রে স্পর্শ করো",
      "lm-div": "এই দর্শনীয় স্থানটি কোন বিভাগে?",
      "bd-type": "{X} কোন বিভাগের জেলা? বিভাগের নাম লেখো।",
    },
    typeHere: "উত্তর লেখো…", check: "যাচাই", showMe: "দেখাও",
    learn: "শেখা", learnSub: "আগে কার্ড উল্টে দেখো, তারপর কুইজ", learnPick: "কী শিখতে চাও?",
    deckDivisions: "বাংলাদেশের বিভাগ", deckDistrictsOf: "{X}-এর জেলাগুলো", deckRegion: "{X}-এর দেশগুলো",
    cardOf: "কার্ড {n}/{total}", tapToFlip: "উল্টাতে স্পর্শ করো", quizMe: "এগুলো নিয়ে কুইজ", deckDone: "ডেক শেষ!",
    dueToday: "আজ {n}টি পুনরায় দেখার আছে",
    setupScope: "কোথায় খেলবে?", setupTypes: "কোন ধরনের প্রশ্ন?", setupCount: "কতগুলো প্রশ্ন?",
    scopeBD: "বাংলাদেশ", scopeWorld: "বিশ্ব", scopeBDWorld: "বাংলাদেশ + বিশ্ব",
    typeCount: "{n} প্রশ্ন", adaptive: "ভুলগুলোতেই বেশি অনুশীলন",
    playBtn: "খেলি!", parentZone: "অভিভাবকের এলাকা",
    pinTitle: "অভিভাবক PIN", pinEnter: "৪ ডিজিটের PIN দিন", pinSetTitle: "PIN ঠিক করো",
    pinNew: "৪ ডিজিটের PIN বেছে নাও", pinConfirm: "আবার লিখে নিশ্চিত করো", pinWrong: "PIN সঠিক নয়",
    pinUnlocked: "অভিভাবকের এলাকা",
    settings: "সেটিংস", langLock: "ভাষা আটকে রাখো", langLockSub: "শিশুর সামনে ভাষা বদল বন্ধ",
    clearData: "সব মুছে ফেলো", clearDataSub: "প্রোফাইল, তারা ও স্কোর মুছে যাবে",
    confirmClear: "সত্যিই সব মুছে ফেলব?",
    export: "ব্যাকআপ ফাইল সংরক্ষণ", exportSub: "অগ্রগতি একটি ফাইলে সংরক্ষণ",
    exportDone: "ব্যাকআপ নেওয়া হয়েছে",
    about: "তথ্যসূত্র", aboutSub: "তথ্যের উৎস ও কৃতিত্ব",
    profileStats: "অগ্রগতি", totalAsked: "মোট প্রশ্ন", totalCorrect: "সঠিক উত্তর",
    noProfilesYet: "কোনো খেলোয়াড় নেই — একটি তৈরি করো!",
    off: "অফলাইন", online: "অনলাইন", placeholder: "ছবি ইন্টারনেট লাগে 📶",
    confirmDelProfile: "এই খেলোয়াড়টি মুছে ফেলব?",
    justDeleted: "খেলোয়াড় মুছে ফেলা হয়েছে", changedLang: "ভাষা বদলানো হয়েছে",
    photoCredits: "ছবি: {a} · CC লাইসেন্স · উইকিমিডিয়া কমন্স",
    dataSources: "তথ্য: mledoze/countries (ODbL) · পতাকা: lipis/flag-icons (MIT) · মানচিত্র, নদী ও হ্রদ: Natural Earth (পাবলিক ডোমেইন; সীমানা বাস্তবে যেমন আছে তেমনই আঁকা, কোনো বিরোধে পক্ষ না নিয়ে) · ছবি: উইকিডেটা ও উইকিমিডিয়া কমন্স, প্রতিটি পাতায় কৃতিত্ব দেওয়া · আদমশুমারি: বিবিএস ২০২২ · বাংলাদেশের কিছু নদীরেখা পাঠ্যবইয়ের মতো সরলীকৃত।",
    made: "জিজ্ঞাসু বাচ্চাদের জন্য ভালোবাসা দিয়ে তৈরি।",
    wrongList: "ভুলগুলো আবার দেখে নিই:", tryAgainBtn: "ভুলগুলো অনুশীলন করি",
    soundEff: "সাউন্ড ইফেক্ট", soundEffSub: "সঠিক, ভুল ও উল্লাসের সাউন্ড",
    badgeTitle: "ব্যাজ", badgeNone: "কুইজ সম্পন্ন করে ব্যাজ অর্জন করো!",
    level: "স্তর",
    levelDivisions: "বিভাগ", levelDistricts: "জেলা",
    inDivision: "{X} বিভাগে", district: "জেলা", districts_: "টি জেলা",
    density: "ঘনত্ব", districtPractise: "{dv} বিভাগের মধ্যে {d} জেলাটি চর্চা করো।",
    licence: "লাইসেন্স", licenceSub: "জিও বাডি কী সক্রিয় করো (ঐচ্ছিক)",
    licEmail: "ক্রেতার ইমেইল", licKey: "অ্যাক্টিভেশন কী", licActivate: "সক্রিয় করো", licRemove: "কী মুছো",
    licOpen: "অ্যাপ সম্পূর্ণ খোলা", licNoKey: "এখনো কী নেই",
    licFull: "বান্ডেল লাইসেন্স সক্রিয়", licScope: "কনটেন্ট লাইসেন্স সক্রিয়",
    licRevoked: "এই কী বাতিল করা হয়েছে।", licRemoved: "কী মুছে ফেলা হয়েছে",
    licErrFields: "ইমেইল ও কী দাও।", licErrNetwork: "লাইসেন্স সার্ভারে পৌঁছানো গেল না — অনলাইনে আবার চেষ্টা করো।",
    licErrMatch: "ইমেইল + কী মিলছে না।", licPlan: "প্ল্যান: {plan}", licOffline: "অফলাইন — শেষ জানা অবস্থা ব্যবহার হচ্ছে।",
    licDevices: "{n}/{limit}টি ডিভাইস",
  },
};
let _lang = "en";
function lookup(tbl, k) {
  if (!tbl) return undefined;
  if (tbl[k] !== undefined) return tbl[k];
  const dot = k.indexOf(".");
  if (dot < 0) return undefined;
  const head = tbl[k.slice(0, dot)];
  return head && typeof head === "object" ? head[k.slice(dot + 1)] : undefined;
}
function t(k) { const v = lookup(L[_lang], k); if (v !== undefined) return v; const e = lookup(L.en, k); return e !== undefined ? e : k; }
/* Bangla genitive: ঢাকা → ঢাকার, সিলেট → সিলেটের, ব্রুনাই → ব্রুনাইয়ের */
function bnOf(w) {
  if (/[\u09BE-\u09CC\u0981]$/.test(w)) return w + "র";
  if (/[ইউং]$/.test(w)) return w + "য়ের";
  if (/[\u0995-\u09B9\u09BC\u09DC-\u09DF]$/.test(w)) return w + "ের";
  return w + "-এর";
}
function tvar(k, map) {
  let s = t(k);
  for (const [a, b] of Object.entries(map)) s = s.split("{" + a + "}-এর").join(bnOf(String(b))).split("{" + a + "}").join(String(b));
  return s;
}
function name(div) { return _lang === "bn" ? div.bn : div.en; }
function cname(c) { return _lang === "bn" ? c.bn : c.en; }
function cap(c) { return _lang === "bn" ? c.capitalBn : c.capitalEn; }
function dname(d) { return _lang === "bn" ? d.bn : d.en; }
function regionBn(r) { const rr = REGIONS.find((x) => x.en === r); return rr && _lang === "bn" ? rr.bn : r; }

/* ================= store ================= */
const DB_KEY = "geobuddy.v1";
let D = null;
function defaultStore() {
  return {
    v: 2, lang: "en", active: null,
    profiles: {},
    settings: { pin: "", lockLang: false, soundEnabled: true },
  };
}
function load() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    D = raw ? JSON.parse(raw) : defaultStore();
  } catch { D = defaultStore(); }
  if (!D.profiles) D.profiles = {};
  if (!D.settings) D.settings = {};
  if (D.settings.soundEnabled === undefined) D.settings.soundEnabled = true;
  if (!["auto", "light", "dark"].includes(D.settings.theme)) D.settings.theme = "auto";
  APP_LOCKED = !!(D.settings.sale && D.settings.sale.locked);
  soundOn = D.settings.soundEnabled;
  applyTheme();
  const active = D.active && D.profiles[D.active] ? D.active : null;
  _lang = D.lang === "bn" ? "bn" : "en";
  if (active) D.active = active;
  else D.active = null;
  return D;
}
function save() {
  D.lang = _lang;
  try { localStorage.setItem(DB_KEY, JSON.stringify(D)); } catch {}
}
function profile() {
  return D.active ? D.profiles[D.active] : null;
}
function newProfile(id) {
  const p = {
    id, name: "", avatar: AVATARS[0], created: Date.now(),
    stars: {}, itemStats: {}, stats: { asked: 0, correct: 0 },
    daily: { streak: 0, last: "", done: [] },
    favs: {},
  };
  D.profiles[id] = p; D.active = id; save(); return p;
}
function itemKey(type, id) { return type + "|" + id; }
function isFav(p, type, id) { return !!(p && p.favs && p.favs[itemKey(type, id)]); }
function toggleFav(p, type, id) {
  if (!p) return false;
  if (!p.favs) p.favs = {};
  const k = itemKey(type, id);
  const v = !p.favs[k];
  p.favs[k] = v;
  if (!v) delete p.favs[k];
  save();
  return v;
}

/* ================= licence (activation key) =================
   Mirrors the Spelling Buddy scheme: the key formula lives server-side
   (functions/, env LICENCE_SECRET), so it is never shipped to the phone.
   Right now the whole app is open; when sales start, set APP_LOCKED = true
   and only activated keys unlock content. */
const LICENCE_SCOPES = ["bd", "wr"];
/* The lock and the "how to buy" details come from /sale.json (edited by the
   owner, no rebuild). The last copy fetched is kept in settings so the rule
   holds offline; before any fetch the app is open. */
const SALE_DEFAULT = { locked: false, selling: false, price: "", priceNote: "", bkash: "", nagad: "", whatsapp: "", email: "" };
let APP_LOCKED = false;
function sale() { return (D && D.settings && D.settings.sale) || SALE_DEFAULT; }
async function refreshSale() {
  if (!navigator.onLine) return;
  try {
    const res = await fetch("/sale.json", { cache: "no-store" });
    if (!res.ok) return;
    const j = await res.json();
    if (!j || typeof j !== "object") return;
    D.settings.sale = { ...SALE_DEFAULT, ...j };
    APP_LOCKED = !!D.settings.sale.locked;
    save();
    const cur = stack[stack.length - 1];
    if (cur && ["home", "play", "parent"].includes(cur.name)) render(cur.name, cur.params || {});
  } catch {}
}

function deviceId() {
  if (!D.settings.deviceId)
    D.settings.deviceId = "gb-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-6);
  save();
  return D.settings.deviceId;
}
function licence() {
  if (!D.settings.licence)
    D.settings.licence = { email: "", key: "", status: "free", plan: "Home", packages: [], deviceLimit: 0, deviceCount: 0, checkedAt: 0, tc: "", isTeacher: false };
  return D.settings.licence;
}
function licenceLabel() {
  const l = licence();
  if (!APP_LOCKED) return t("licOpen");
  if (!l.key) return t("licNoKey");
  if (l.status === "revoked") return t("licRevoked");
  if (l.status === "full" || l.status === "grace") return l.packages.includes("bundle") ? t("licFull") : t("licScope");
  return t("licNoKey");
}
function hasScope(scope) {
  if (!APP_LOCKED) return true;
  const l = licence();
  if (!l.key || l.status === "revoked") return false;
  if (l.status === "full") return true;
  return (l.packages || []).includes("bundle") || (l.packages || []).includes(scope) || !LICENCE_SCOPES.includes(scope);
}
async function activateLicence(email, key) {
  const e = String(email || "").trim().toLowerCase();
  const k = String(key || "").trim();
  if (!e || e.indexOf("@") < 0 || !k) return { ok: false, error: "fields" };
  let r;
  try {
    const res = await fetch("/api/activate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: e, key: k, device: deviceId(), appVersion: GEO.version || "", bot: false }),
    });
    r = res.ok ? await res.json() : { ok: false, error: "http " + res.status };
  } catch { return { ok: false, error: "network" }; }
  if (r.ok) {
    const l = licence();
    if (l.email !== e || l.key !== k) D.settings.shareProgress = false;
    l.email = e; l.key = k;
    l.packages = r.packages || [];
    l.plan = r.plan || "Home";
    l.deviceLimit = r.deviceLimit || 0;
    l.deviceCount = r.deviceCount || 0;
    l.status = "full";
    l.checkedAt = Date.now();
    save();
  }
  return r;
}
async function refreshLicence(silent) {
  const l = licence();
  if (!l.key) return;
  if (!navigator.onLine) { if (!silent) toast(t("licOffline")); return; }
  const url = "/api/licence?email=" + encodeURIComponent(l.email) + "&device=" + encodeURIComponent(deviceId()) +
    "&ak=" + encodeURIComponent(l.key) + "&tc=" + encodeURIComponent(l.tc || "");
  try {
    const res = await fetch(url, { cache: "no-store", headers: { "cache-control": "no-cache" } });
    const r = res.ok ? await res.json() : null;
    if (r && r.ok) {
      l.status = r.status || l.status;
      l.plan = r.plan || l.plan;
      l.deviceLimit = r.deviceLimit || 0;
      l.deviceCount = r.deviceCount || 0;
      const akPkg = r.akValid ? (r.packages || []).filter((x) => x === "bundle" || x === "bd" || x === "wr") : [];
      if (akPkg.length) l.packages = akPkg;
      if (r.revoked) l.status = "revoked";
      l.isTeacher = !!r.isTeacher;
      l.checkedAt = Date.now();
      save();
    }
  } catch { if (!silent) toast(t("licOffline")); }
}
/* true when the licence covers this play scope; otherwise explains and
   sends the parent to the Licence card */
function scopeAllowed(scope) {
  const need = scope === "both" ? ["bd", "wr"] : [scope === "world" ? "wr" : "bd"];
  if (need.every(hasScope)) return true;
  toast("🔒 " + t("licNeeded"));
  go("pin");
  return false;
}
/* 🔒 marker for a section the current licence does not cover */
function lockMark(scope) {
  const need = scope === "both" ? ["bd", "wr"] : [scope === "world" ? "wr" : "bd"];
  return need.every(hasScope) ? "" : `<span class="lock-mark" title="${t("licNeeded")}">🔒</span>`;
}
/* ---- progress telemetry for the class dashboard ----
   Only when a key is active and the parent has not switched sharing off.
   One row per child; throttled to every 10 minutes and only online. */
function childSummary(p) {
  const st = areaStats(p);
  const acc = p.stats.asked ? Math.round((p.stats.correct / p.stats.asked) * 100) : 0;
  // weakest items: most misses, at least 2 attempts
  const weak = Object.entries(p.itemStats || {})
    .filter(([, v]) => v.a >= 2 && v.a - v.ok >= 1)
    .sort((a, b) => (b[1].a - b[1].ok) - (a[1].a - a[1].ok)).slice(0, 8)
    .map(([k]) => { const [ty, id] = k.split("|"); const o = ty === "d" ? divIdx[id] : ty === "z" ? distIdx[id] : ctryIdx[id]; return o ? (ty === "c" ? cname(o) : ty === "z" ? dname(o) : name(o)) : id; });
  return {
    hash: "p" + Math.abs(hashStr(p.id + "|" + p.name)).toString(36), name: p.name,
    level: getLevel(p), xp: getXP(p), stars: totalStars(p), streak: p.daily.streak || 0, accuracy: acc,
    asked: p.stats.asked, correct: p.stats.correct,
    areas: { d: st.d, z: st.z, c: st.c }, weak, badges: Object.keys(p.badges || {}).length,
    lastPractised: p.lastPlayed || "",
  };
}
let progressUpload = null;
async function pushProgress(force) {
  const l = licence();
  if (!l.key || !l.email || l.status !== "full" || D.settings.shareProgress !== true || !navigator.onLine) return;
  const now = Date.now();
  if (!force && now - (D.settings.progressSentAt || 0) < 10 * 60 * 1000) return;
  D.settings.progressSentAt = now; save();
  try {
    await (progressUpload = fetch("/api/progress", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: l.email, device: deviceId(), appVersion: GEO.version || "", children: Object.values(D.profiles).map(childSummary) }) }));
  } catch {}
}
/* Remove everything this phone sent. Other phones on a shared school key keep theirs. */
async function deleteSharedProgress() {
  const l = licence();
  D.settings.shareProgress = false; save();
  try { await progressUpload; } catch {} // an upload still in flight must not land after the delete
  try {
    const res = await fetch("/api/progress", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "delete", email: l.email, key: l.key, device: deviceId() }) });
    const r = await res.json();
    if (!res.ok || typeof r.deleted !== "number") return false;
    D.settings.progressSentAt = 0; save();
    return true;
  } catch { return false; }
}
function clearLicence() {
  D.settings.shareProgress = false;
  D.settings.licence = { email: "", key: "", status: "free", plan: "Home", packages: [], deviceLimit: 0, deviceCount: 0, checkedAt: Date.now() };
  save();
}
/* Per-item stats + SM-2-lite spaced repetition.
   { a, ok }        attempts / correct (kept for accuracy stats)
   { reps, ivl, ef, due }  streak of correct answers, interval (days), ease,
                            day-number when the item is due again */
const DAY = 86400000;
const dayNum = () => Math.floor(Date.now() / DAY);
function bumpItem(p, type, id, correct) {
  const k = itemKey(type, id);
  const s = (p.itemStats[k] = p.itemStats[k] || { a: 0, ok: 0 });
  updateRecall(s, correct);
}
function updateRecall(s, correct) {
  s.a++; if (correct) s.ok++;
  if (s.ef === undefined) { s.reps = 0; s.ivl = 0; s.ef = 2.3; }
  if (correct) {
    s.reps++;
    s.ivl = s.reps === 1 ? 1 : s.reps === 2 ? 3 : Math.round(s.ivl * s.ef);
    s.ef = Math.min(2.7, s.ef + 0.08);
  } else {
    s.reps = 0; s.ivl = 0;
    s.ef = Math.max(1.3, s.ef - 0.2);
  }
  s.due = dayNum() + s.ivl;
}
/* how much a question wants to be asked now: due/overdue items first, then
   never-seen ones, then a trickle of everything else; recent misses weigh more */
function srsWeight(p, q) {
  const place = p.itemStats[itemKey(entTypeOf(q), q.itemId || q.answerId)];
  const st = place?.skills ? place.skills[q.type] : place;
  if (!st) return 3;
  const today = dayNum();
  const overdue = st.due === undefined ? 0 : today - st.due;
  let w = overdue >= 0 ? 5 + Math.min(5, overdue) : 0.35;
  w += Math.min(6, Math.pow(st.a - st.ok, 1.5));
  return w;
}
function dueCount(p) {
  const today = dayNum();
  return Object.values(p.itemStats || {}).filter(st => Object.values(st.skills || {place:st}).some(s => s.due !== undefined && s.due <= today)).length;
}
function addStars(p, type, id, correct) {
  const k = itemKey(type, id);
  if (correct) p.stars[k] = Math.min(3, (p.stars[k] || 0) + 1);
  else p.stars[k] = Math.max(0, (p.stars[k] || 0) - 1);
}
function starShown(p, type, id) { return p.stars[itemKey(type, id)] || 0; }

/* ================= tiny utils ================= */
const $id = (i) => document.getElementById(i);
function html(str) {
  const tpl = document.createElement("template");
  tpl.innerHTML = str.trim();
  return tpl.content;
}
function htmlStr(node) {
  if (!node) return "";
  if (node.nodeType === 11) {
    let s = "";
    for (const c of node.childNodes) s += c.nodeType === 1 ? c.outerHTML : "";
    return s;
  }
  return node.innerHTML;
}
function shuffle(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
let soundOn = true;
/* theme: "auto" follows the system; "light"/"dark" force. Stored in settings. */
function applyTheme() {
  const th = (D && D.settings && D.settings.theme) || "auto";
  const root = document.documentElement;
  if (!root || !root.setAttribute) return; // headless smoke test
  if (th === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", th);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark() ? "#0F1D18" : "#0E3B2E");
}
function isDark() {
  const th = (D && D.settings && D.settings.theme) || "auto";
  if (th !== "auto") return th === "dark";
  try { return window.matchMedia("(prefers-color-scheme: dark)").matches; } catch { return false; }
}
try { window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { applyTheme(); const cur = stack[stack.length - 1]; if (cur) render(cur.name, cur.params || {}); }); } catch {}
let _audioCtx = null;
function getAudio() {
  if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (_audioCtx.state === "suspended") _audioCtx.resume();
  return _audioCtx;
}
function sfx(type) {
  if (!soundOn || !D.settings || !D.settings.soundEnabled) return;
  try {
    const ctx = getAudio();
    const now = ctx.currentTime;
    const play = (freq, start, dur, wave = "sine", gain = 0.18) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = wave;
      o.frequency.setValueAtTime(freq, now + start);
      g.gain.setValueAtTime(gain, now + start);
      g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + start);
      o.stop(now + start + dur);
    };
    switch (type) {
      case "correct":  play(660, 0, 0.1); play(880, 0.1, 0.15); break;
      case "wrong":    play(400, 0, 0.12, "sawtooth", 0.1); play(260, 0.12, 0.18, "sawtooth", 0.08); break;
      case "finish":   play(523, 0, 0.12); play(659, 0.12, 0.12); play(784, 0.24, 0.2); break;
      case "levelUp":  play(523, 0, 0.08); play(659, 0.08, 0.08); play(784, 0.16, 0.08); play(1047, 0.24, 0.25); break;
      case "badge":    play(784, 0, 0.1); play(988, 0.1, 0.1); play(1175, 0.2, 0.1); play(1568, 0.3, 0.3); break;
      case "streak":   play(600, 0, 0.08); play(800, 0.08, 0.08); play(1000, 0.16, 0.15); break;
      case "tap":      play(880, 0, 0.05, "sine", 0.08); break;
    }
  } catch {}
}
function sfxInit() { try { getAudio(); } catch {} }

/* ================= badges & levels ================= */
const BADGES = [
  { id: "first-play",   icon: "🎯",  en: "First Shot",       bn: "প্রথম প্রয়াস",  descEn: "Complete your first quiz",                descBn: "প্রথম কুইজ সম্পন্ন করো",               test: (p) => p.stats.asked >= 1, prog: (p) => [Math.min(1, p.stats.asked), 1] },
  { id: "perfect-10",   icon: "💯",  en: "Perfect!",         bn: "দারুণ!",         descEn: "Get 10/10 in a quiz",                     descBn: "কুইজে ১০/১০ পাও",                      test: (p) => p._best10 },
  { id: "streak-3",     icon: "🔥",  en: "Streak Keeper",    bn: "ধারাবাহিক",      descEn: "3-day streak",                            descBn: "৩ দিনের ধারা",                          test: (p) => (p.daily.streak || 0) >= 3, prog: (p) => [p.daily.streak || 0, 3] },
  { id: "streak-7",     icon: "🌋",  en: "Unstoppable",       bn: "অবরোধ্য",       descEn: "7-day streak",                            descBn: "৭ দিনের ধারা",                          test: (p) => (p.daily.streak || 0) >= 7, prog: (p) => [p.daily.streak || 0, 7] },
  { id: "flag-master",  icon: "🏁",  en: "Flag Master",      bn: "পতাকা মাস্টার",  descEn: "100% on a flag quiz",                     descBn: "পতাকা কুইজে ১০০%",                      test: (p) => !!p._flagMaster },
  { id: "map-master",   icon: "🗺️",  en: "Map Master",       bn: "মানচিত্র মাস্টার",descEn: "100% on a find-on-map quiz",               descBn: "মানচিত্র কুইজে ১০০%",                    test: (p) => !!p._mapMaster },
  { id: "century",      icon: "💯",  en: "Century Club",     bn: "শতক",            descEn: "Answer 100 questions total",               descBn: "১০০টি প্রশ্নের উত্তর দাও",               test: (p) => p.stats.asked >= 100, prog: (p) => [p.stats.asked, 100] },
  { id: "star-30",      icon: "⭐",  en: "Star Collector",   bn: "তারা সংগ্রাহক",  descEn: "Earn 30 total stars",                     descBn: "৩০টি তারা অর্জন করো",                    test: (p) => totalStars(p) >= 30, prog: (p) => [totalStars(p), 30] },
  { id: "star-100",     icon: "🌟",  en: "Constellation",    bn: "তারামণ্ডল",      descEn: "Earn 100 total stars",                    descBn: "১০০টি তারা অর্জন করো",                   test: (p) => totalStars(p) >= 100, prog: (p) => [totalStars(p), 100] },
  { id: "explorer-20",  icon: "🌍",  en: "World Explorer",   bn: "বিশ্ব অনুসন্ধানী",descEn: "Favourite 20 countries",                  descBn: "২০টি দেশ পছন্দের তালিকায় যোগ করো",     test: (p) => countFavs(p, "c") >= 20, prog: (p) => [countFavs(p, "c"), 20] },
];
function totalStars(p) { return Object.values(p.stars || {}).reduce((s, v) => s + v, 0); }
function countFavs(p, kind) {
  return Object.keys(p.favs || {}).filter((k) => k.startsWith(kind + "|")).length;
}
function checkBadges(p) {
  if (!p.badges) p.badges = {};
  const newBadges = [];
  for (const b of BADGES) {
    if (!p.badges[b.id] && b.test(p)) {
      p.badges[b.id] = Date.now();
      newBadges.push(b);
    }
  }
  return newBadges;
}
function getXP(p) { return (p.stats.correct || 0) * 10 + (p.bonusXP || 0); }
function levelForXP(xp) { let lv = 1; while (xp >= lv * lv * 50) lv++; return lv; }
/* the unearned badge the child is closest to, with its progress */
function nextBadge(p) {
  let best = null;
  for (const b of BADGES) {
    if (!b.prog || (p.badges && p.badges[b.id]) || b.test(p)) continue;
    const [cur, tot] = b.prog(p);
    const r = Math.min(1, cur / tot);
    if (!best || r > best.r) best = { b, cur, tot, r };
  }
  return best;
}
/* accuracy per content area (divisions / districts / countries) from item stats */
function areaStats(p) {
  const out = { d: { a: 0, ok: 0 }, z: { a: 0, ok: 0 }, c: { a: 0, ok: 0 } };
  for (const [k, v] of Object.entries(p.itemStats || {})) {
    const ty = k.split("|")[0];
    if (out[ty]) { out[ty].a += v.a; out[ty].ok += v.ok; }
  }
  return out;
}
/* what to practise next: the weakest area with enough attempts, else the
   area least played. Returns { scope, types, key } for a one-tap session. */
function suggestPractice(p) {
  const st = areaStats(p);
  const areas = [
    { ty: "d", scope: "bd", types: ["bd-hq", "bd-fact", "bd-find"], key: "sugDivisions" },
    { ty: "z", scope: "bd", types: ["d-div", "div-d", "d-find"], key: "sugDistricts" },
    { ty: "c", scope: "world", types: ["wf", "wh", "world-find"], key: "sugWorld" },
  ];
  const tried = areas.filter((a) => st[a.ty].a >= 5).map((a) => ({ ...a, acc: st[a.ty].ok / st[a.ty].a }));
  const weak = tried.filter((a) => a.acc < 0.75).sort((a, b) => a.acc - b.acc)[0];
  if (weak) return { ...weak, weak: true };
  return areas.sort((a, b) => st[a.ty].a - st[b.ty].a)[0];
}
function getLevel(p) { const xp = getXP(p); let lv = 1; while (xp >= lv * lv * 50) lv++; return lv; }
function xpForNext(p) { const lv = getLevel(p); return lv * lv * 50; }

/* ================= mascot: Bagha the tiger cub =================
   Inline SVG so it works offline and scales anywhere. Moods: happy, wow,
   sad, think, sleepy. */
function mascot(mood = "happy", size = 96, cls = "") {
  const eyes = {
    happy: `<path d="M34 46q5-6 10 0" class="ln"/><path d="M56 46q5-6 10 0" class="ln"/>`,
    wow:   `<circle cx="39" cy="45" r="5.5" fill="#1B1B1B"/><circle cx="61" cy="45" r="5.5" fill="#1B1B1B"/><circle cx="41" cy="43" r="1.8" fill="#fff"/><circle cx="63" cy="43" r="1.8" fill="#fff"/>`,
    sad:   `<circle cx="39" cy="46" r="4" fill="#1B1B1B"/><circle cx="61" cy="46" r="4" fill="#1B1B1B"/><path d="M32 38l10 4M68 38l-10 4" class="ln"/>`,
    think: `<circle cx="39" cy="46" r="4" fill="#1B1B1B"/><path d="M56 46q5-4 10 0" class="ln"/><path d="M54 37l12-3" class="ln"/>`,
    sleepy:`<path d="M34 47q5 3 10 0" class="ln"/><path d="M56 47q5 3 10 0" class="ln"/>`,
  }[mood] || "";
  const mouth = {
    happy: `<path d="M42 62q8 8 16 0" class="ln"/>`,
    wow:   `<ellipse cx="50" cy="64" rx="5" ry="6.5" fill="#1B1B1B"/><ellipse cx="50" cy="62" rx="3" ry="2" fill="#F48FB1"/>`,
    sad:   `<path d="M42 66q8-7 16 0" class="ln"/><ellipse cx="70" cy="56" rx="2.2" ry="3.5" fill="#7FC8F8"/>`,
    think: `<path d="M44 63h12" class="ln"/>`,
    sleepy:`<ellipse cx="50" cy="63" rx="4" ry="2.5" fill="#1B1B1B"/><text x="72" y="30" font-size="12" font-weight="800" fill="#1B1B1B">z</text>`,
  }[mood] || "";
  return `<svg class="mascot ${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
    <style>.ln{fill:none;stroke:#1B1B1B;stroke-width:3;stroke-linecap:round}</style>
    <ellipse cx="22" cy="24" rx="12" ry="12" fill="#F28C1E"/><ellipse cx="78" cy="24" rx="12" ry="12" fill="#F28C1E"/>
    <ellipse cx="22" cy="25" rx="6.5" ry="6.5" fill="#F9C0C6"/><ellipse cx="78" cy="25" rx="6.5" ry="6.5" fill="#F9C0C6"/>
    <circle cx="50" cy="52" r="36" fill="#F7A23B"/>
    <path d="M40 18l4 12M50 15v12M60 18l-4 12" class="ln" stroke="#2B1B0E" stroke-width="4"/>
    <path d="M17 50l10 3M17 58l10-1M83 50l-10 3M83 58l-10-1" class="ln" stroke="#2B1B0E" stroke-width="3.5"/>
    <ellipse cx="50" cy="63" rx="17" ry="12" fill="#FFF3E0"/>
    <circle cx="36" cy="54" r="5" fill="#F9C0C6" opacity=".7"/><circle cx="64" cy="54" r="5" fill="#F9C0C6" opacity=".7"/>
    ${eyes}
    <path d="M45 56q5-4 10 0q-2 5-5 5q-3 0-5-5z" fill="#1B1B1B"/>
    ${mouth}
  </svg>`;
}

/* ================= feedback ================= */
function toast(msg) {
  const box = $id("toasts");
  const el = html(`<div class="toast">${msg}</div>`).firstElementChild;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}
function vibrate(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch {} }
function confetti() {
  const colors = ["#E5281E", "#F49B1F", "#0E3B2E", "#E9C46A", "#2FA56A", "#189AB4"];
  for (let i = 0; i < 70; i++) {
    const c = html(`<div class="confetti" style="left:${Math.random() * 100}vw;background:${colors[i % colors.length]};animation-duration:${1.6 + Math.random() * 1.6}s;animation-delay:${Math.random() * 0.5}s;transform:rotate(${Math.random() * 360}deg)"></div>`).firstElementChild;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3600);
  }
}
/* ================= offline packs (v2.2) =================
   Optional downloads kept in their own Cache Storage buckets (gb-pack-*), which
   the service worker leaves alone on updates. A pack's manifest lists its files;
   D.settings.packs[id] = { files, bytes } once installed. */
const PACKS = {
  photos: { cache: "gb-pack-photos", base: "assets/photos/", manifest: "assets/photos/manifest.json", list: (m) => m.files.map((k) => k + ".webp") },
  audio: { cache: "gb-pack-audio", base: "assets/audio/bn/", manifest: "assets/audio/bn/manifest.json", list: (m) => [...new Set(Object.values(m.files))] },
};
function packInfo(id) { return (D.settings.packs || {})[id] || null; }
function packHas(id, file) { const i = packInfo(id); return !!(i && i.set && i.set.has(file)); }
function hydratePacks() { for (const i of Object.values(D.settings.packs || {})) if (i && Array.isArray(i.files) && !i.set) i.set = new Set(i.files); }
async function packManifest(id) {
  const res = await fetch(PACKS[id].manifest, { cache: "no-cache" });
  if (!res.ok) throw new Error("manifest " + res.status);
  return res.json();
}
async function installPack(id, onProgress) {
  const def = PACKS[id];
  const m = await packManifest(id);
  const files = def.list(m);
  const c = await caches.open(def.cache);
  let done = 0;
  const failed = [];
  for (let i = 0; i < files.length; i += 6) {
    await Promise.all(files.slice(i, i + 6).map(async (f) => {
      const url = def.base + f;
      try {
        if (!(await c.match(url))) { const r = await fetch(url); if (!r.ok) throw new Error(r.status); await c.put(url, r); }
      } catch { failed.push(f); }
      done++;
    }));
    if (onProgress) onProgress(done, files.length);
  }
  if (failed.length > files.length * 0.1) throw new Error("too many failed: " + failed.length);
  const ok = files.filter((f) => !failed.includes(f));
  D.settings.packs = D.settings.packs || {};
  D.settings.packs[id] = { files: ok, bytes: m.bytes || 0, v: m.v || 1, audioMap: id === "audio" ? m.files : undefined };
  save(); hydratePacks();
  return ok.length;
}
async function removePack(id) {
  try { await caches.delete(PACKS[id].cache); } catch {}
  if (D.settings.packs) delete D.settings.packs[id];
  save();
}
/* the photo to show for an entity: the offline pack copy when installed, else
   the Commons thumbnail when online */
function photoSrc(ph, key) {
  if (key && packHas("photos", key + ".webp")) return PACKS.photos.base + key + ".webp";
  return ph && navigator.onLine ? ph.url : "";
}
/* a pre-recorded Bangla clip for this exact text, if the voice pack has it
   (or we are online and the clip exists on the server) */
let AUDIO_MAP = null; // text → file, from the manifest (loaded lazily when online)
function audioFile(text) {
  const key = String(text || "").normalize("NFC").trim();
  const i = packInfo("audio");
  if (i && i.audioMap && i.audioMap[key]) return PACKS.audio.base + i.audioMap[key];
  if (AUDIO_MAP && AUDIO_MAP[key] && navigator.onLine) return PACKS.audio.base + AUDIO_MAP[key];
  return null;
}
let _clip = null;
function playClip(url, cb) {
  try {
    if (_clip) { _clip.pause(); _clip = null; }
    const a = new Audio(url);
    _clip = a;
    if (cb) a.onended = cb;
    return a.play().then(() => true).catch(() => false);
  } catch { return Promise.resolve(false); }
}
function speak(text, lang, cb) {
  if (lang === "bn") {
    const url = audioFile(text);
    if (url) { playClip(url, cb).then((ok) => { if (!ok) speakTTS(text, lang, cb); }); return; }
  }
  speakTTS(text, lang, cb);
}
function speakTTS(text, lang, cb) {
  try {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "bn" ? "bn-BD" : "en-US";
    try {
      const voices = speechSynthesis.getVoices();
      const v = voices.find((x) => x.lang && x.lang.toLowerCase().startsWith(lang === "bn" ? "bn" : "en")) || speechSynthesis.getVoices().find((x) => x.default);
      if (v) u.voice = v;
    } catch {}
    if (cb) u.onend = cb;
    speechSynthesis.speak(u);
  } catch {}
}

/* ================= routing ================= */
const stack = [];
let ctx = null; // current screen context (extra params)
function go(name, params) {
  stack.push({ name, params });
  render(name, params);
}
function back() {
  if (stack.length > 1) {
    stack.pop();
    const prev = stack[stack.length - 1];
    render(prev.name, prev.params);
  } else {
    go("home");
  }
}
function replace(name, params) {
  stack[stack.length - 1] = { name, params };
  render(name, params);
}

function siteTag() {
  return `<span class="site-tag"><b>geobuddy.nifraworld.com</b><small>v${GEO.version || ""}</small></span>`;
}

function fillTopbar(homeable) {
  const act = profile();
  const child = act
    ? `<button class="chip-child" data-nav="who" title="${t("profile")}"><span class="av" style="background:${act.avatar.color}">${act.avatar.icon}</span><span class="nm">${act.name.split(" ")[0]}</span><span class="lv" title="${t("level")}">Lv${getLevel(act)}</span></button>`
    : "";
  const lock = D.settings.lockLang;
  /* domain + version stay on welcome/PIN (siteTag) and in About; the child-facing
     bar only holds back · brand · profile · language so it fits a 360px phone */
  return `<header class="topbar ${homeable && act ? "has-child" : ""}">
    ${stack.length > 1 ? `<button class="tb-btn" data-action="back" title="${t("back")}">←</button>` : ""}
    <a class="brand" href="#" data-nav="home">
      <img class="ico" src="assets/icons/icon-192.png" alt="">
      <span><h1>Geo Buddy</h1><small>${t("brandSub")}</small></span>
    </a>
    ${homeable ? child : ""}
    ${lock || (S && !S.over) ? "" : `<button class="tb-btn" data-tb="lang">${t("langSwitch")}</button>`}
  </header>`;
}

/* ================= screens ================= */
const APP = (() => {
  let a = $id("app");
  if (!a) { a = document.createElement("div"); a.id = "app"; document.body.appendChild(a); }
  return a;
})();

function render(name, params) {
  if (name !== "map") APP.classList.remove("atlas-wide");
  if (name === "home" && !profile()) return replace("who");
  if (name === "home" && !bands.includes(profile().ageBand)) return replace("age");
  const sub = {
    passport: screenPassport, age: screenAge, welcome: screenWelcome, who: screenWho, home: screenHome,
    explore: screenExplore, detail: screenDetail, map: screenMap,
    play: screenPlay, session: screenSession, results: screenResults,
    daily: screenDaily, parent: screenParent, pin: screenPin, about: screenAbout, privacy: screenPrivacy,
    custom: screenCustom, clock: screenClock, learn: screenLearn, cards: screenCards, class: screenClass, journey: screenJourney,
  }[name];
  // leaving the quiz screen abandons the session: its answer/next timers must
  // not append the next question onto whatever screen is shown now
  if (name !== "session" && S && !S.over) { S.over = true; clearInterval(_clockT); }
  const top = name === "welcome" || name === "pin" ? `<div class="site-tag-float">${siteTag()}</div>` : fillTopbar(name !== "who");
  document.title = name === "map" ? "Map — Geo Buddy" : "Geo Buddy";
  const node = sub(params);
  const navFor = { passport:"home", home: "home", journey: "journey", learn: "journey", cards: "journey", play: "play", custom: "play", daily: "play", clock: "play", results: "play",
    explore: "explore", detail: "explore", map: "map", parent: "home", about: "home", privacy: "home", class: "home" }[name];
  const nav = navFor && profile() ? `<nav class="bnav">${[
    ["home", "🏠", t("navHome")], ["journey", "🗺️", t("navJourney")], ["play", "🎯", t("navPlay")], ["explore", "📚", t("navExplore")], ["map", "🧭", t("navMap")],
  ].map(([id, ic, lb]) => `<button class="${navFor === id ? "on" : ""}" data-bnav="${id}"><span class="ic">${ic}</span><span class="lb">${lb}</span></button>`).join("")}</nav>` : "";
  APP.innerHTML = top + `<div class="screen-in">${htmlStr(node)}</div>` + nav;
  window.scrollTo(0, 0);
  const hook = MOUNT[name];
  if (hook) hook(params);
}

const MOUNT = {};

/* ---------- welcome ---------- */
function screenWelcome() {
  return html(`
    <section class="welcome">
      <div class="hero-mascot">${mascot("happy", 150, "bob")}</div>
      <h1>Geo Buddy</h1>
      <p class="tag">${t("tagline")}</p>
      <div class="langp">
        <button class="btn btn-primary" data-action="picklang" data-lang="en">English</button>
        <button class="btn btn-primary" data-action="picklang" data-lang="bn">বাংলা</button>
      </div>
      <button class="btn btn-sun" data-nav="who" onclick="sfx('tap')">${t("welcome.start")} ➜</button>
    </section>`);
}
MOUNT.welcome = () => {
  if (Object.keys(D.profiles).length && D.active) replace("home");
};

/* ---------- who (profile pick) ---------- */
function screenWho() {
  const rows = Object.values(D.profiles).length
    ? Object.values(D.profiles).map((p) => `
      <button class="p-card" data-action="pick" data-id="${p.id}">
        <span class="avatar" style="background:${p.avatar.color}">${p.avatar.icon}</span>
        <span class="nm">${p.name}</span>
        <small>${p.stats.correct}/${p.stats.asked} ✓ · 🔥${p.daily.streak}</small>
        <span class="stars">${bands.includes(p.ageBand) ? ageLabel(p.ageBand, _lang) : ""}</span>
      </button>`).join("")
    : `<div class="empty">${mascot("think", 80)}<p>${t("noProfilesYet")}</p></div>`;
  return html(`
    <h2 class="sec-title" style="margin-top:16px"><span>${t("profile")}</span></h2>
    <div class="who-grid">
      ${rows}
      <button class="new-p" data-action="newp"><span class="icon-txt">+</span>${t("newProfile")}</button>
    </div>`);
}
MOUNT.who = (p) => {};

/* ---------- home ---------- */
/* Passport stamps use existing place keys, so earlier correct answers count. */
const stampTypes = { div:"d", dist:"z", c:"c", l:"l" };
const stampKey = row => itemKey(stampTypes[row.type], row.id);
const passportText = (en,bn) => _lang === "bn" ? bn : en;
function passportPlaces(p) {
  return atlasRows.filter(row => stampTypes[row.type] && (p.visits?.[stampKey(row)] || p.itemStats?.[stampKey(row)]?.ok));
}
function stampTitle() { return passportText("My passport","আমার পাসপোর্ট"); }
function passportLink(p) {
  return `<button class="pass-link" data-nav="passport"><span>▣　${stampTitle()}</span><b>${passportPlaces(p).length} ${passportText("stamps","স্ট্যাম্প")}　→</b></button>`;
}
function screenPassport(params = {}) {
  const p = profile(), tr = passportText;
  const places = passportPlaces(p).reverse().sort((a,b) => (p.visits?.[stampKey(b)] || 0) - (p.visits?.[stampKey(a)] || 0));
  const counts = type => places.filter(row => row.type === type).length;
  const gold = row => Object.values(p.itemStats?.[stampKey(row)]?.skills || {}).some(st => st.reps >= 3);
  const gifts = [
    ["⛵", tr("River boat","নৌকা"),"div",1], ["🐅",tr("Bengal tiger","বাংলার বাঘ"),"dist",3],
    ["🧭",tr("Compass","কম্পাস"),"c",5], ["📷",tr("Camera","ক্যামেরা"),"l",2]
  ];
  const labels = { all:tr("All","সব"), div:t("levelDivisions"), dist:t("levelDistricts"), c:tr("Countries","দেশ"), l:tr("Landmarks","দর্শনীয় স্থান") };
  const tab = params.tab || "all";
  const visible = places.filter(row => tab === "all" || row.type === tab);
  const title = document.createElement("span");
  title.textContent = p.name;
  const selected = visible.find(row => row.key === params.key);
  function skills(row) {
    const stats = p.itemStats?.[stampKey(row)]?.skills || {};
    const types = { div:["bd-find","bd-hq","bd-fact","bd-type"],dist:["d-find","d-div","div-d"],
      c:["wf","wc","wh","hc","world-find","wt","wr"], l:["lm-name","lm-find",row.scope === "bd" ? "lm-div" : "lm-c"] };
    return `<article class="pass-detail"><h2>${atlasTitle(row)}</h2>
      <p>${tr("Three correct in a row earns a gold seal for that skill.","একই দক্ষতায় টানা তিনটি সঠিক উত্তরে সোনালি সিল পাবে।")}</p>
      ${[...new Set([...types[row.type], ...Object.keys(stats)])].map(ty => {
        const st = stats[ty];
        return `<div><span>${t("qtypes."+ty)}</span><b>${!st ? tr("New","নতুন") : st.reps >= 3 ? tr("★ Mastered","★ আয়ত্তে") : st.reps + " / 3"}</b></div>`;
      }).join("")}
      <button class="btn btn-primary" data-revisit>${t("navExplore")} →</button></article>`;
  }
  return html(`<section class="passport">
    <header><small>GEO BUDDY　✦　${title.innerHTML}</small><h1>${stampTitle()}</h1>
    <p>${places.length} ${tr("stamps","স্ট্যাম্প")}　·　${places.filter(gold).length} ${tr("places with gold","স্থানে সোনালি সিল")}</p></header>
    <h3>${tr("Souvenirs","স্মারক")}</h3>
    <div class="souvenirs">${gifts.map(([icon,name,type,n]) => {
      const count = counts(type);
      return `<div class="${count >= n ? "earned" : ""}"><span>${icon}</span><b>${name}</b><small>${labels[type]}<br>${count >= n ? tr("✓ Collected","✓ পেয়েছ") : count+" / "+n}</small></div>`;
    }).join("")}</div>
    <h3>${tr("Travel stamps","ভ্রমণের স্ট্যাম্প")}</h3>
    <p>${tr("Open a place or answer correctly to collect a stamp. Tap a stamp to see your skills.","স্থান খুলে দেখো বা সঠিক উত্তর দিয়ে স্ট্যাম্প নাও। দক্ষতা দেখতে স্ট্যাম্পে চাপ দাও।")}</p>
    <div class="pass-tabs">${Object.entries(labels).map(([type,label]) => `<button data-filter="${type}" aria-pressed="${tab===type}">${label} ${type==="all"?places.length:counts(type)}</button>`).join("")}</div>
    ${selected ? skills(selected) : ""}
    <div class="stamp-grid">${visible.map(row => `<button data-stamp="${row.key}" aria-pressed="${row === selected}">
      <small>${gold(row) ? "★ " : ""}${labels[row.type]}</small>
      ${row.type === "c" ? `<img alt="" loading="lazy" src="${flagUrl(row.item.flagCode)}">` : `<span>${row.type==="l" ? "🏛️" : row.type==="dist" ? "📍" : "🗺️"}</span>`}
      <b>${atlasTitle(row)}</b></button>`).join("")}</div>
    ${visible.length ? "" : `<button class="btn btn-primary" data-nav="explore">${t("navExplore")} →</button>`}
  </section>`);
}
MOUNT.passport = (params = {}) => {
  APP.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => replace("passport", {tab:b.dataset.filter}));
  APP.querySelectorAll("[data-stamp]").forEach(b => b.onclick = () => replace("passport", {tab:params.tab,key:b.dataset.stamp === params.key ? null : b.dataset.stamp}));
  const visit = APP.querySelector("[data-revisit]");
  if (visit) {
    const row = atlasByKey.get(params.key);
    visit.onclick = () => go("detail", {kind:atlasKind(row),id:row.id});
    APP.querySelector(".pass-detail").scrollIntoView({block:"nearest"});
  }
};

function screenHome(params = {}) {
  const p = profile();
  const bn = _lang === "bn";
  const listen = bn ? "শোনো" : "Listen";
  const trip = expedition(p, _lang, params.replayIndex);
  const young = trip.band === bands[0], older = trip.band === bands[2];
  const done = p.daily.last === todayKey(), due = dueCount(p);
  const all = trip.done === trip.stops.length;
  const start = all ? (bn ? "আবার খেলি" : "Play again") : trip.done ? (bn ? "চালিয়ে যাই" : "Continue") :
    young ? (bn ? "চলো খেলি" : "Let’s play") : older ? (bn ? "চ্যালেঞ্জ শুরু" : "Start challenge") : (bn ? "অভিযান শুরু" : "Start adventure");
  const lv = getLevel(p), xp = getXP(p), next = lv * lv * 50;
  const accuracy = p.stats.asked ? Math.round(100 * p.stats.correct / p.stats.asked) + "%" : "—";
  if (checkBadges(p).length) save();
  const badge = nextBadge(p);
  const greeting = p.name.split(" ")[0].replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]);
  const stats = `<div class="trip-stats"><span>${t("level")} <b>${lv}</b></span><span>${xp} / ${next} XP</span><span>${bn ? "টানা দিন" : "Streak"} <b>${p.daily.streak || 0}</b></span></div>`;
  return html(`<section class="basecamp ${young ? "little" : older ? "senior" : "traveller"}">
    <div class="trip-heading"><h2>${t("hello")}, ${greeting}!</h2>
      <button data-nav="age">${trip.name} · ${ageLabel(trip.band, _lang)} <span aria-hidden="true">⌄</span></button>
    </div>
    ${older ? stats : ""}
    <article class="trip">
      ${scene(mascot, "🔊 " + listen)}
      <div class="trip-body">
        <div class="trip-meta"><span>${all ? (bn ? "অভিযান শেষ" : "Route complete") : (bn ? "ধাপ " : "Stop ") + (trip.index+1) + " / 3"} · ${trip.count} ${bn ? "প্রশ্ন" : "questions"}</span>
          <span class="trail" aria-hidden="true">${trip.stops.map((_, i) => `<i class="${i < trip.done ? "visited" : i === trip.index ? "here" : ""}"></i>`).join("")}</span>
        </div>
        <h1>${trip.title}</h1>
        ${all ? `<div class="stop-select">${trip.stops.map((s, i) => `<button data-stop="${i}" aria-label="${s.title}" aria-pressed="${i === trip.index}">${bn ? "ধাপ" : "Stop"} ${i+1}</button>`).join("")}</div>` : ""}
        <p class="trip-hint">${trip.hint}</p>
        <button class="btn depart" data-action="depart">${start} <span>→</span></button>
      </div>
    </article>
    <div class="trip-options">
      <button data-nav="${young ? "map" : "daily"}"><b>${young ? t("navMap") : done ? t("dailyDone") : t("daily")}</b>
        <span>${young ? (bn ? "বাংলাদেশ ঘুরি" : "See Bangladesh") : done ? "✓" : (bn ? "১০ প্রশ্ন" : "10 questions")}</span></button>
      <button ${young ? 'data-nav="learn"' : 'data-action="home-practise"'}><b>${young ? t("learn") : bn ? "অনুশীলন" : "Practise"}</b>
        <span>${young ? (bn ? "কার্ড উল্টাও" : "Flip a card") : older ? (bn ? "সঠিক উত্তর " : "Accuracy ") + accuracy : t(suggestPractice(p).key)}</span></button>
    </div>
    ${!older ? stats : ""}
    ${due ? `<button class="trip-link" data-nav="learn">${tvar("dueToday", { n: due })} →</button>` : ""}
    ${passportLink(p)}
    ${badge ? `<div class="trip-badge">${badge.b.icon} ${bn ? badge.b.descBn : badge.b.descEn} · ${badge.cur}/${badge.tot}</div>` : ""}
    <footer><button data-nav="parent">${t("parentZone")} →</button><small>Geo Buddy · v${GEO.version}</small></footer>
  </section>`);
}

function screenAge() {
  return html(`<div class="choose-age">${scene(mascot, _lang === "bn" ? "🔊 শোনো" : "🔊 Listen")}${agePicker(_lang, profile()?.ageBand)}</div>`);
}
MOUNT.age = () => {
  APP.querySelectorAll("[data-band]").forEach(btn => btn.addEventListener("click", () => {
    profile().ageBand = btn.dataset.band;
    save();
    stack.length = 0;
    go("home");
  }));
  bindAction(APP, "bagha-say", () => speak(APP.querySelector(".bands h2").textContent, _lang));
};

function startExpedition(route) {
  if (!scopeAllowed(route.scope)) return;
  const little = route.band === bands[0];
  let questions;
  if (little) {
    const flags = countryQuestions("wc");
    questions = route.ids.map(id => {
      const q = flags.find(x => x.answerId === id);
      const answer = q.choices.find(c => c.id === id);
      const other = q.choices.find(c => c.id !== id);
      return { ...q, choices: shuffle([answer, other]), listen: true };
    });
  } else {
    questions = buildQuestionList({ ...route, adaptive: true, items: route.ids && new Set(route.ids) });
  }
  if (questions.length) startSession({ title: route.title, questions, trip: { band: route.band, index: route.index } });
}

MOUNT.home = (params = {}) => {
  const trip = expedition(profile(), _lang, params.replayIndex);
  APP.querySelectorAll("[data-stop]").forEach(btn => btn.addEventListener("click", () => {
    replace("home", { replayIndex: Number(btn.dataset.stop) });
  }));
  bindAction(APP, "depart", () => startExpedition(trip));
  bindAction(APP, "bagha-say", (e, btn) => {
    btn.classList.remove("hop"); void btn.offsetWidth; btn.classList.add("hop");
    speak(trip.title + ". " + trip.hint, _lang);
  });
  bindAction(APP, "home-practise", () => {
    const sug = suggestPractice(profile());
    if (!scopeAllowed(sug.scope)) return;
    SETUP.scope = sug.scope; SETUP.types = sug.types.slice(); SETUP.count = 10; SETUP.adaptive = !!sug.weak;
    const qs = buildQuestionList({ scope: sug.scope, types: sug.types, count: 10, adaptive: !!sug.weak });
    if (qs.length) startSession({ title: t(sug.key), questions: qs, clock: false, daily: false });
  });
};

/* ---------- explore (library) ---------- */
function screenExplore(params = {}) {
  const scope = params.scope || "bd";
  const level = params.level || "div";
  const regionF = params.region || "all";
  const favF = params.fav || false;
  const q = params.q || "";
  const bdLevel = scope === "bd" ? `
    <div class="chips level-chips">
      <button class="chip ${level === "div" ? "on" : ""}" data-action="explore-level" data-level="div">🗺️ ${t("levelDivisions")}</button>
      <button class="chip ${level === "dist" ? "on" : ""}" data-action="explore-level" data-level="dist">🧩 ${t("levelDistricts")}</button>
    </div>` : "";
  const bdDivChips = scope === "bd" && level === "dist" ? `
    <button class="fchip ${regionF === "all" ? "on" : ""}" data-action="explore-region" data-region="all">${t("regionAll")}</button>
    ${DIVS.map((d) => `<button class="fchip ${regionF === d.id ? "on" : ""}" data-action="explore-region" data-region="${d.id}">${_lang === "bn" ? d.bn : d.en}</button>`).join("")}` : "";
  return html(`
    <div class="tabs">
      <button class="tab ${scope === "bd" ? "on" : ""}" data-action="explore-scope" data-scope="bd">${t("sectionBD")}</button>
      <button class="tab ${scope === "world" ? "on" : ""}" data-action="explore-scope" data-scope="world">${t("sectionWorld")}</button>
      <button class="tab ${scope === "lm" ? "on" : ""}" data-action="explore-scope" data-scope="lm">🏛️ ${t("landmarks")}</button>
    </div>
    ${bdLevel}
    <input class="search" data-q value="${q}" placeholder="${t("search")}">
    <div class="filter-row">
      <button class="fchip ${favF ? "on" : ""}" data-action="explore-fav" data-fav="1">⭐ ${t("favorites")}</button>
      ${scope === "lm"
        ? ["all", "bd", "world", "built", "natural", "ancient"].map((k) => `<button class="fchip ${regionF === k ? "on" : ""}" data-action="explore-region" data-region="${k}">${k === "all" ? t("regionAll") : k === "bd" ? "🇧🇩 " + t("lmBD") : k === "world" ? "🌍 " + t("lmWorld") : t("lmKind_" + k)}</button>`).join("")
        : scope === "world"
        ? `<button class="fchip ${regionF === "all" ? "on" : ""}" data-action="explore-region" data-region="all">${t("regionAll")}</button>
           ${REGIONS.map((r) => `<button class="fchip ${regionF === r.id ? "on" : ""}" data-action="explore-region" data-region="${r.id}">${_lang === "bn" ? r.bn : r.en}</button>`).join("")}
           <button class="fchip ${regionF === "extras" ? "on" : ""}" data-action="explore-region" data-region="extras">🏝️ ${t("extrasChip")}</button>`
        : bdDivChips}
    </div>
    <div id="explore-list"></div>`);
}
MOUNT.explore = (params = {}) => {
  const scope = params.scope || "bd";
  shell();
  function shell() {
    const list = APP.querySelector("#explore-list");
    const q = (APP.querySelector("[data-q]").value || "").trim().toLowerCase();
    const regionF = params.region || "all";
    const favF = !!params.fav;
    const level = params.level || "div";
    const p = profile();
    let items = [];
    if (scope === "bd" && level === "dist") {
      items = DISTS.filter((d) => regionF === "all" || d.div === regionF).map((d) => ({
        key: "z|" + d.id, kind: "z", id: d.id, img: null, ring: avatarEmoji(d.div),
        nm: dname(d), sb: `${t("inDivision", { X: name(divIdx[d.div]) })} · ${fmtNum(d.pop)} ${t("pop").toLowerCase()}`,
        st: starShown(p, "z", d.id),
        open: () => go("detail", { kind: "z", id: d.id }),
      }));
    } else if (scope === "bd") {
      items = DIVS.map((d) => ({
        key: "div|" + d.id, kind: "d", id: d.id, img: null, ring: avatarEmoji(d.id),
        nm: name(d), sb: `${d.districts} ${t("districts")} · ${t("hq")}: ${_lang === "bn" ? d.hqBn : d.hq}`, st: starShown(p, "d", d.id),
        open: () => go("detail", { kind: "div", id: d.id }),
      }));
    } else if (scope === "lm") {
      items = LANDMARKS.filter((l) => regionF === "all" || l.scope === regionF || l.kind === regionF).map((l) => ({
        key: "l|" + l.id, kind: "l", id: l.id, img: lmPhotoSrc(l) || null, ring: l.kind === "natural" ? "🌿" : l.kind === "ancient" ? "🏺" : "🏛️", photoRow: true,
        nm: lname(l), sb: lmPlace(l), st: starShown(p, "l", l.id),
        open: () => go("detail", { kind: "l", id: l.id }),
      }));
    } else if (regionF === "extras") {
      items = EXTRAS.map((x) => ({
        key: "x|" + x.id, kind: "x", id: x.id, img: flagUrl(x.flagCode), ring: null,
        nm: _lang === "bn" ? x.bn : x.en, sb: `${regionBn(x.region)}${x.capitalEn ? " · " + x.capitalEn : ""}`, st: "",
        open: () => openExtraModal(x),
      }));
    } else {
      items = CTRY.filter((c) => regionF === "all" || c.region.toLowerCase() === regionF)
        .map((c) => ({
          key: "c|" + c.id, kind: "c", id: c.id, img: flagUrl(c.flagCode), ring: null,
          nm: cname(c), sb: `${regionBn(c.region)} · ${cap(c)}${c.population ? " · 👥 " + fmtPop(c.population) : ""}`,
          st: starShown(p, "c", c.id),
          open: () => go("detail", { kind: "c", id: c.id }),
        }));
    }
    if (favF) items = items.filter((it) => isFav(p, it.kind, it.id));
    if (q) items = items.filter((it) => it.nm.toLowerCase().includes(q));
    if (scope === "world" && regionF === "extras" && !q) {
      list.innerHTML = `<div class="card" style="padding:10px 14px;color:var(--ink-soft);font-size:14px">${tvar("extrasNote", { n: EXTRAS.length })}</div>` + shellRows(items);
      list.querySelectorAll(".item").forEach((row, i) => row.addEventListener("click", (e) => { if (!e.target.closest("[data-fav]")) items[i].open(); }));
      return;
    }
    if (scope === "world" && !favF && !q && regionF === "all") {
      list.innerHTML = `<div class="card" style="padding:10px 14px;color:var(--ink-soft);font-size:14px">${t("worldCount", { n: items.length })}</div>`;
      list.innerHTML += shellRows(items);
      return;
    }
    if (!items.length) { list.innerHTML = `<div class="card">${t("noResults")}</div>`; return; }
    list.innerHTML = shellRows(items);
    list.querySelectorAll(".item").forEach((row, i) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-fav]")) return;
        items[i].open();
      });
      row.querySelector("[data-fav]").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFav(profile(), items[i].kind, items[i].id);
        shell();
      });
    });
  }
  function shellRows(items) {
    const p = profile();
    return items.map((it) => {
      const fav = isFav(p, it.kind, it.id);
      return `
      <button class="item" data-kind="${it.key.split("|")[0]}">
        ${it.img ? `<img class="${it.photoRow ? "thumb" : "flag"}" src="${it.img}" alt="" loading="lazy" onerror="this.outerHTML='<span class=ring style=background:var(--saffron-2)>${it.ring || "🏛️"}</span>'">` : `<span class="ring" style="background:${divColor(it.key.split("|")[1])}">${it.ring}</span>`}
        <span class="tx"><span class="nm">${it.nm}</span><br><span class="sb">${it.sb}</span></span>
        <span class="favbtn" data-fav role="button" aria-label="${t("favorite")}">${fav ? "⭐" : "☆"}</span>
        <span class="st">${it.st ? "★" : ""}</span>
      </button>`;
    }).join("");
  }
  const qin = APP.querySelector("[data-q]");
  qin.addEventListener("input", () => { params.q = qin.value; shell(); });
};
function avatarEmoji(id) {
  const map = { dhaka: "🕌", chattogram: "🏖️", rajshahi: "🏛️", khulna: "🐅", barishal: "⛵", sylhet: "🍵", rangpur: "🎡", mymensingh: "🎨" };
  return map[id] || "📍";
}
function divColor(id) {
  const pal = ["#E5281E", "#F49B1F", "#2FA56A", "#2C6E8A", "#8D6E63", "#6A5ACD", "#C0392B", "#189AB4"];
  let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return pal[Math.abs(h) % pal.length];
}

/* ---------- detail ---------- */
/* photo (online only, lazy) + placeholder; credit line goes in the card */
function photoBlock(ph, alt, key) {
  const src = photoSrc(ph, key);
  return src
    ? `<img class="detail-photo" loading="lazy" src="${src}" alt="${alt}" onerror="this.remove()">`
    : `<div class="photo-ph">${ph ? t("off") + " · " + ph.file : ""}${!ph ? "🖼️" : ""}</div>`;
}
function photoCredit(ph) {
  return ph ? `<p class="attr">${tvar("photoCredits", { a: ph.artist })} · <a href="${ph.page}" rel="noopener" target="_blank">${ph.license || "CC"}</a></p>` : "";
}
function screenDetail(params) {
  const { kind, id } = params;
  const p = profile();
  if (kind === "div") {
    const d = divIdx[id];
    const ph = d.photo;
    const stN = starShown(p, "d", id);
    const speakMe = () => speak(_lang === "bn" ? d.bn : d.en, _lang);
    const img = photoBlock(ph, name(d), "d-" + d.id);
    return html(`
      <button class="btn btn-paper btn-small" data-action="listen"><span class="icon-txt">🔊</span> ${t("listen")}</button>
      <div style="text-align:center;margin:6px 0"><h1 style="color:var(--green)">${name(d)}</h1><span class="stars">${"★".repeat(stN)}${"☆".repeat(3 - stN)}</span></div>
      ${img}
      <div class="card" style="margin-top:10px">
        <div class="stat-grid">
          <div class="stat"><b>${_lang === "bn" ? d.hqBn : d.hq}</b><small>${t("hq")}</small></div>
          <div class="stat"><b>${fmtNum(d.pop)}</b><small>${t("pop")}</small></div>
          <div class="stat"><b>${fmtNum(d.areaKm2)} km²</b><small>${t("area")}</small></div>
          <div class="stat"><b>${fmtNum(d.districts)}</b><small>${t("districts")}</small></div>
          <div class="stat"><b>${fmtNum(d.upazilas)}</b><small>${t("upazilas")}</small></div>
          <div class="stat"><b>${d.est}</b><small>${t("est")}</small></div>
        </div>
        <div class="factbox">${_lang === "bn" ? d.factBn : d.factEn}</div>
        <h3>${t("rivers")}</h3><ul class="rivers">${(d.rivers || []).map((r) => `<li>${_lang === "bn" ? r[1] : r[0]}</li>`).join("")}</ul>
        ${d.photo ? `<p class="attr">${tvar("photoCredits", { a: d.photo.artist }) } · <a href="${d.photo.page}" rel="noopener">CC</a></p>` : ""}
      </div>
      <div class="btn-row"><button class="btn btn-primary" data-nav="play" data-daily="1">▶ ${t("play")}</button></div>
      ${reportLink()}`);
  }
  if (kind === "z") {
    const d = distIdx[id];
    const stN = starShown(p, "z", id);
    const favH = isFav(p, "z", id);
    const div = divIdx[d.div];
    const speakMe = () => speak(_lang === "bn" ? d.bn : d.en, _lang);
    return html(`
      <div style="text-align:center;margin:6px 0">
        <h1 style="color:var(--green)">${dname(d)}</h1>
        <span class="stars">${"★".repeat(stN)}${"☆".repeat(3 - stN)}</span>
        <div class="official-txt">${t("district")} · ${name(div)}</div>
      </div>
      ${photoBlock(d.photo, dname(d), "z-" + d.id)}
      <div class="btn-row">
        <button class="btn btn-paper btn-small" data-action="listen"><span class="icon-txt">🔊</span> ${t("listen")}</button>
        <button class="btn btn-paper btn-small ${favH ? "fav-on" : ""}" data-action="fav"><span class="icon-txt">${favH ? "⭐" : "☆"}</span> ${t("favorite")}</button>
      </div>
      <div class="card" style="margin-top:10px">
        <div class="stat-grid">
          <div class="stat"><b>${name(div)}</b><small>${t("division")}</small></div>
          <div class="stat"><b>${fmtNum(d.pop)}</b><small>${t("pop")}</small></div>
          <div class="stat"><b>${fmtNum(d.areaKm2)} km²</b><small>${t("area")}</small></div>
          <div class="stat"><b>${fmtNum(d.density)}/km²</b><small>${t("density")}</small></div>
        </div>
        <div class="factbox">${tvar("districtPractise", { d: dname(d), dv: name(div) })}</div>
        ${photoCredit(d.photo)}
      </div>
      <div class="btn-row"><button class="btn btn-primary" data-nav="play">▶ ${t("play")}</button></div>
      ${reportLink()}`);
  }
  if (kind === "l") {
    const l = lmIdx[id];
    const stN = starShown(p, "l", id);
    const favH = isFav(p, "l", id);
    const c = l.scope === "world" ? ctryIdx[l.country] : null;
    const dv = l.scope === "bd" ? divIdx[l.div] : null;
    const dz = l.scope === "bd" ? distIdx[l.dist] : null;
    return html(`
      <div style="text-align:center;margin:6px 0">
        <h1 style="color:var(--green)">${lname(l)}</h1>
        <span class="stars">${"★".repeat(stN)}${"☆".repeat(3 - stN)}</span>
        <div class="official-txt">${t("lmKind_" + l.kind)} · ${lmPlace(l)}</div>
      </div>
      ${photoBlock(l.photo, lname(l), "l-" + l.id)}
      <div class="btn-row">
        <button class="btn btn-paper btn-small" data-action="listen"><span class="icon-txt">🔊</span> ${t("listen")}</button>
        <button class="btn btn-paper btn-small ${favH ? "fav-on" : ""}" data-action="fav"><span class="icon-txt">${favH ? "⭐" : "☆"}</span> ${t("favorite")}</button>
      </div>
      <div class="card" style="margin-top:10px">
        <div class="factbox">${lfact(l)}</div>
        <h3>${t("whereIs")}</h3>
        <div class="chips">
          ${c ? `<button class="chip" data-nav="detail" data-kind="c" data-id="${c.id}"><img class="chip-flag" src="${flagUrl(c.flagCode)}" alt="">${cname(c)}</button>` : ""}
          ${dz ? `<button class="chip" data-nav="detail" data-kind="z" data-id="${dz.id}"><span class="sw" style="background:${DIV_PALETTE[dz.div]}"></span>${dname(dz)}</button>` : ""}
          ${dv ? `<button class="chip" data-nav="detail" data-kind="div" data-id="${dv.id}"><span class="sw" style="background:${DIV_PALETTE[dv.id]}"></span>${name(dv)}</button>` : ""}
        </div>
        ${photoCredit(l.photo)}
      </div>
      <div class="btn-row"><button class="btn btn-primary" data-action="lm-quiz">▶ ${t("play")}</button></div>
      ${reportLink()}`);
  }
  const c = ctryIdx[id];
  const stN = starShown(p, "c", id);
  const favH = isFav(p, "c", id);
  const nativeTxt = (c.native && c.native.length) ? c.native.slice(0, 2).join(" · ") : "";
  const neigh = (c.neighbors && c.neighbors.length) ? c.neighbors.map((n) => {
    const nc = CTRY.find((x) => x.en === n);
    return nc ? `<span class="chip">${flagUrl(nc.flagCode) ? `<img class="chip-flag" src="${flagUrl(nc.flagCode)}" alt="">` : ""}${_lang === "bn" ? (nc.bn || n) : n}</span>` : `<span class="chip">${n}</span>`;
  }).join(" ") : `<span class="chip">—</span>`;
  return html(`
    <div style="text-align:center;margin:6px 0">
      <h1 style="color:var(--green)">${cname(c)}</h1>
      ${c.official && c.official !== c.en ? `<div class="official-txt">${c.official}</div>` : ""}
      <span class="stars">${"★".repeat(stN)}${"☆".repeat(3 - stN)}</span>
      ${nativeTxt ? `<div class="native-txt">${nativeTxt}</div>` : ""}
    </div>
    <img class="q-flag" src="${flagUrl(c.flagCode)}" alt="${cname(c)}" onerror="this.remove()">
    ${c.photo ? photoBlock(c.photo, cname(c), "c-" + c.id) : ""}
    <div class="btn-row">
      <button class="btn btn-paper btn-small" data-action="listen"><span class="icon-txt">🔊</span> ${t("listen")}</button>
      <button class="btn btn-paper btn-small ${favH ? "fav-on" : ""}" data-action="fav"><span class="icon-txt">${favH ? "⭐" : "☆"}</span> ${t("favorite")}</button>
    </div>
    <div class="card" style="margin-top:10px">
      <div class="stat-grid">
        <div class="stat"><b>${cap(c)}</b><small>${t("capital")}</small></div>
        <div class="stat"><b>${regionBn(c.region)}</b><small>${t("region")}</small></div>
        <div class="stat"><b>${fmtNum(c.area)} km²</b><small>${t("area")}</small></div>
        <div class="stat"><b>${c.population ? fmtPop(c.population) : "—"}</b><small>${t("pop")}</small></div>
      </div>
      ${c.subRegion && c.subRegion !== c.region ? `<div class="factbox"><b>${t("subRegion")}:</b> ${_lang === "bn" ? (SUBREGION_BN[c.subRegion] || c.subRegion) : c.subRegion}</div>` : ""}
      ${factRows(c)}
      <h3>${t("neighbors")}</h3>
      <div class="chips">${neigh}</div>
      ${photoCredit(c.photo)}
    </div>
    <div class="btn-row"><button class="btn btn-primary" data-nav="play">▶ ${t("play")}</button></div>
    ${reportLink()}`);
}
/* v2.1: money / languages / phone code / demonym / web address as a compact list */
function factRows(c) {
  const rows = [];
  if (c.currency && c.currency.length) rows.push([t("currency"), c.currency.map((m) => `${m.symbol ? m.symbol + " " : ""}${m.name} (${m.code})`).join(", ")]);
  if (c.languages && c.languages.length) rows.push([t("languages"), c.languages.join(", ")]);
  if (c.dial) rows.push([t("dial"), c.dial]);
  if (c.demonym) rows.push([t("demonym"), c.demonym]);
  if (c.tld) rows.push([t("tld"), c.tld]);
  if (!rows.length) return "";
  return `<h3>${t("moreFacts")}</h3><dl class="fact-list">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}
function reportLink() { return `<button class="report-link" data-action="report">⚠️ ${t("reportMistake")}</button>`; }
function openReportModal(item, kind) {
  const nm = kind === "c" ? cname(item) : kind === "z" ? dname(item) : kind === "l" ? lname(item) : name(item);
  const dlg = html(`<div class="modal-bg"><div class="modal">
      <h3>⚠️ ${t("reportMistake")}</h3>
      <p class="ds" style="margin:6px 0 10px">${nm}</p>
      <textarea id="rp-text" class="lic-inp" rows="4" maxlength="1000" placeholder="${t("reportPlaceholder")}"></textarea>
      <input id="rp-mail" class="lic-inp" inputmode="email" placeholder="${t("reportEmail")}" style="margin-top:8px" value="${licence().email || ""}">
      <input id="rp-bot" style="display:none" tabindex="-1" autocomplete="off">
      <div class="btn-row" style="margin-top:12px">
        <button class="btn btn-primary" id="rp-send">📨 ${t("send")}</button>
        <button class="btn btn-paper" data-close="1">${t("cancel")}</button>
      </div></div></div>`).firstElementChild;
  document.body.appendChild(dlg);
  dlg.querySelector("[data-close]").addEventListener("click", () => dlg.remove());
  dlg.addEventListener("click", (e) => { if (e.target.classList.contains("modal-bg")) dlg.remove(); });
  dlg.querySelector("#rp-send").addEventListener("click", async () => {
    const text = dlg.querySelector("#rp-text").value.trim();
    if (!text) return;
    const btn = dlg.querySelector("#rp-send"); btn.disabled = true;
    try {
      const res = await fetch("/api/submit", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "report", itemKind: kind === "div" ? "d" : kind, itemId: item.id, itemName: item.en, text, lang: _lang,
          email: dlg.querySelector("#rp-mail").value.trim(), device: deviceId(), appVersion: GEO.version || "", bot: !!dlg.querySelector("#rp-bot").value }) });
      const j = await res.json();
      toast(j.ok ? "✅ " + t("reportThanks") : t("licErrNetwork"));
    } catch { toast(t("licErrNetwork")); }
    dlg.remove();
  });
  setTimeout(() => dlg.querySelector("#rp-text").focus(), 30);
}
MOUNT.detail = (params) => {
  const p = profile();
  const item = params.kind === "div" ? divIdx[params.id] : params.kind === "z" ? distIdx[params.id] : params.kind === "l" ? lmIdx[params.id] : ctryIdx[params.id];
  const favT = params.kind === "div" ? "d" : params.kind === "z" ? "z" : params.kind === "l" ? "l" : "c";
  const mapped = atlasByKey.get((params.kind === "z" ? "dist" : params.kind) + ":" + params.id);
  if (mapped) {
    p.visits ??= {};
    const key = stampKey(mapped);
    if (!p.visits[key]) { p.visits[key] = Date.now(); save(); }
    const locate = document.createElement("button");
    locate.className = "atlas-locate";
    locate.textContent = _lang === "bn" ? "◎ মানচিত্রে দেখো" : "◎ Show on map";
    locate.onclick = () => {
      if (stack.at(-2)?.name === "map" && stack.at(-2).params?.selected === mapped.key) back();
      else go("map", atlasParams(mapped));
    };
    APP.querySelector(".screen-in").prepend(locate);
  }
  APP.querySelectorAll("[data-nav=detail]").forEach((b) => b.addEventListener("click", () => go("detail", { kind: b.getAttribute("data-kind"), id: b.getAttribute("data-id") })));
  bindAction(APP, "lm-quiz", () => {
    const l = item;
    const deck = deckFor("lm", l.scope);
    if (!scopeAllowed(deck.scope)) return;
    const qs = buildQuestionList({ scope: deck.scope, types: deck.types, count: 8, adaptive: true, items: new Set(deck.items.map((x) => String(x.id))) });
    if (qs.length) startSession({ title: deck.title, questions: qs, clock: false, daily: false, nodeId: "lm:" + l.scope });
  });
  bindAction(APP, "listen", (e, btn) => {
    _lang === "bn" ? speak(item.bn, _lang) : speak(item.en, _lang);
  });
  bindAction(APP, "fav", (e, btn) => {
    const v = toggleFav(profile(), favT, params.id);
    btn.classList.toggle("fav-on", v);
    btn.innerHTML = `<span class="icon-txt">${v ? "⭐" : "☆"}</span> ${t("favorite")}`;
    toast(v ? "⭐ " + (params.kind === "div" ? name(item) : params.kind === "z" ? dname(item) : params.kind === "l" ? lname(item) : cname(item)) : t("favoriteRemoved"));
  });
  bindAction(APP, "report", () => openReportModal(item, params.kind));
  speak(_lang === "bn" ? item.bn : item.en, _lang);
};
function fmtNum(n) { return n ? n.toLocaleString(undefined) : "—"; }
function fmtPop(n) {
  if (!n) return "—";
  if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, "") + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}
const SUBREGION_BN = {
  "Southern Asia": "দক্ষিণ এশিয়া", "Western Asia": "পশ্চিম এশিয়া", "Central Asia": "মধ্য এশিয়া",
  "Eastern Asia": "পূর্ব এশিয়া", "South-Eastern Asia": "দক্ষিণ-পূর্ব এশিয়া",
  "Northern Europe": "উত্তর ইউরোপ", "Western Europe": "পশ্চিম ইউরোপ", "Southern Europe": "দক্ষিণ ইউরোপ",
  "Eastern Europe": "পূর্ব ইউরোপ", "Northern Africa": "উত্তর আফ্রিকা", "Western Africa": "পশ্চিম আফ্রিকা",
  "Middle Africa": "মধ্য আফ্রিকা", "Eastern Africa": "পূর্ব আফ্রিকা", "Southern Africa": "দক্ষিণ আফ্রিকা",
  "Northern America": "উত্তর আমেরিকা", "South America": "দক্ষিণ আমেরিকা", "Central America": "মধ্য আমেরিকা",
  "Caribbean": "ক্যারিবীয়", "Australia and New Zealand": "অস্ট্রেলিয়া ও নিউজিল্যান্ড",
  "Melanesia": "মেলানেশিয়া", "Micronesia": "মাইক্রোনেশিয়া", "Polynesia": "পলিনেশিয়া",
  "Antarctic": "অ্যান্টার্কটিকা",
};

/* ---------- play home ---------- */
function screenPlay() {
  return html(`
    <div class="sec-title"><h2>${t("play")}</h2></div>
    <button class="mode-card" style="width:100%;margin:8px 0" data-nav="learn"><div class="em">📖</div><div class="tt">${t("learn")}</div><div class="ds">${t("learnSub")}</div></button>
    <button class="mode-card" style="width:100%;margin:8px 0" data-nav="daily"><div class="em">📅</div><div class="tt">${t("daily")} ${lockMark("both")}</div><div class="ds">${t("dailySub")}</div></button>
    <button class="mode-card" style="width:100%;margin:8px 0" data-nav="custom" data-scope="bd"><div class="em"><img class="em-flag" src="${flagUrl("bd")}" alt=""></div><div class="tt">${t("scopeBD")} ${lockMark("bd")}</div><div class="ds">${t("qtypes")["bd-hq"]} · ${t("qtypes")["bd-fact"]} · ${t("qtypes")["bd-find"]}</div></button>
    <button class="mode-card" style="width:100%;margin:8px 0" data-nav="custom" data-scope="world"><div class="em">🌍</div><div class="tt">${t("scopeWorld")} ${lockMark("world")}</div><div class="ds">${t("qtypes")["wf"]} · ${t("qtypes")["wh"]} · ${t("qtypes")["world-find"]}</div></button>
    <button class="mode-card" style="width:100%;margin:8px 0" data-nav="custom" data-scope="both"><div class="em">🎲</div><div class="tt">${t("scopeBDWorld")} ${lockMark("both")}</div><div class="ds">${t("customSub")}</div></button>
    <button class="mode-card" style="width:100%;margin:8px 0" data-nav="clock"><div class="em">⏱️</div><div class="tt">${t("clock")} ${lockMark("both")}</div><div class="ds">${t("clockSub")}</div></button>`);
}
MOUNT.play = (p) => {};

/* ---------- custom quiz setup ---------- */
let SETUP = { scope: "bd", types: [], count: 10, adaptive: false };
const ALL_TYPES = ["bd-hq", "bd-fact", "bd-find", "bd-type", "d-div", "div-d", "d-find", "wf", "wc", "wh", "hc", "world-find", "wn", "wb", "wt", "wsh", "wr", "lm-c", "lm-name", "lm-find", "lm-div"];
const BD_TYPES = ["bd-hq", "bd-fact", "bd-find", "bd-type", "d-div", "div-d", "d-find"];
const WORLD_TYPES = ["wf", "wc", "wh", "hc", "world-find", "wn", "wb", "wt", "wsh", "wr", "lm-c", "lm-name", "lm-find"];
function screenCustom() {
  const scope = SETUP.scope;
  const shown = scope === "bd" ? BD_TYPES
    : scope === "world" ? WORLD_TYPES
      : ALL_TYPES;
  if (!SETUP.types.length) SETUP.types = shown.slice(0, 3);
  return html(`
    <h2 class="sec-title">${t("custom")}</h2>
    <div class="card">
      <h3>${t("setupScope")}</h3>
      <div class="filter-row">
        <button class="fchip ${scope === "bd" ? "on" : ""}" data-action="s-scope" data-scope="bd">${t("scopeBD")}</button>
        <button class="fchip ${scope === "world" ? "on" : ""}" data-action="s-scope" data-scope="world">${t("scopeWorld")}</button>
        <button class="fchip ${scope === "both" ? "on" : ""}" data-action="s-scope" data-scope="both">${t("scopeBDWorld")}</button>
      </div>
      <h3 style="margin-top:14px">${t("setupTypes")}</h3>
      <div class="filter-row">
        ${shown.map((qt) => `<button class="fchip ${SETUP.types.includes(qt) ? "on" : ""}" data-action="s-type" data-type="${qt}">${t("qtypes")[qt]}</button>`).join("")}
      </div>
      <h3 style="margin-top:14px">${t("setupCount")}</h3>
      <div class="filter-row">
        ${[5, 10, 15].map((n) => `<button class="fchip ${SETUP.count === n ? "on" : ""}" data-action="s-count" data-count="${n}">${tvar("typeCount", { n })}</button>`).join("")}
        <button class="fchip ${SETUP.count === 0 ? "on" : ""}" data-action="s-count" data-count="0">∞</button>
      </div>
      <label class="setting" style="border:none;padding-top:12px">
        <span><span class="tt">${t("adaptive")}</span></span>
        <button class="switch ${SETUP.adaptive ? "on" : ""}" data-action="s-ada"></button>
      </label>
      <button class="btn btn-sun" data-action="s-go" style="margin-top:12px">${t("playBtn")} 🚀</button>
    </div>`);
}
MOUNT.custom = (p) => {
  bindAction(APP, "s-scope", (e, btn) => { SETUP.scope = btn.getAttribute("data-scope"); SETUP.types = []; render("custom"); });
  bindAction(APP, "s-type", (e, btn) => {
    const ty = btn.getAttribute("data-type");
    if (SETUP.types.includes(ty)) SETUP.types = SETUP.types.filter((x) => x !== ty);
    else SETUP.types.push(ty);
    render("custom");
  });
  bindAction(APP, "s-count", (e, btn) => { SETUP.count = parseInt(btn.getAttribute("data-count"), 10); render("custom"); });
  bindAction(APP, "s-ada", () => { SETUP.adaptive = !SETUP.adaptive; render("custom"); });
  bindAction(APP, "s-go", () => {
    if (!scopeAllowed(SETUP.scope)) return;
    const qs = buildQuestionList({ scope: SETUP.scope, types: SETUP.types, count: SETUP.count, adaptive: SETUP.adaptive });
    if (!qs.length) { toast("…"); return; }
    startSession({ title: t("custom"), questions: qs, clock: false, daily: false });
  });
};

/* ---------- journey: the path of decks ---------- */
function journeyNodes() {
  const nodes = [{ id: "div:", kind: "div", key: "", icon: "🗺️", label: t("deckDivisions"), color: "var(--brand)" }];
  for (const d of DIVS) nodes.push({ id: "dist:" + d.id, kind: "dist", key: d.id, icon: "🧩", label: tvar("deckDistrictsOf", { X: name(d) }), color: DIV_PALETTE[d.id] });
  for (const r of REGIONS) nodes.push({ id: "region:" + r.id, kind: "region", key: r.id, icon: "🌍", label: tvar("deckRegion", { X: _lang === "bn" ? r.bn : r.en }), color: "var(--info)" });
  nodes.push({ id: "lm:bd", kind: "lm", key: "bd", icon: "🏛️", label: t("deckLandmarksBD"), color: "var(--saffron-2)" });
  nodes.push({ id: "lm:world", kind: "lm", key: "world", icon: "🗼", label: t("deckLandmarksWorld"), color: "var(--saffron-2)" });
  return nodes;
}
function nodeStars(p, id) { const pct = (p.journey || {})[id]; return pct == null ? 0 : pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0; }
function chapterRoute(p, params) {
  const nodes = journeyNodes(), home = distIdx[p.homeDistrict];
  const local = nodes.filter(n => n.kind === "div" || n.kind === "dist");
  if (home) local.unshift(local.splice(local.findIndex(n => n.key === home.div), 1)[0]);
  const chapters = [local, nodes.filter(n => n.kind === "region"), nodes.filter(n => n.kind === "lm")];
  const first = chapters.findIndex(group => group.some(n => !nodeStars(p,n.id)));
  const chapter = params.chapter ?? (first < 0 ? 0 : first);
  const stops = chapters[chapter];
  const active = stops.find(n => n.id === params.stop) || stops.find(n => !nodeStars(p,n.id)) || stops[0];
  return { nodes, home, chapter, stops, active };
}
function screenJourney(params = {}) {
  const p = profile(), tr = passportText;
  const { nodes, home, chapter, stops, active } = chapterRoute(p, params);
  const total = nodes.reduce((sum,n) => sum + nodeStars(p,n.id),0);
  const score = n => "★".repeat(nodeStars(p,n.id)) + "☆".repeat(3-nodeStars(p,n.id));
  const homeStop = home && active.key === home.div;
  const story = chapter === 0 ? (homeStop
    ? tr(`Bagha’s first letter is for ${dname(home)}. Find your district, then help him deliver the rest.`,`বাঘার প্রথম চিঠি ${dname(home)} জেলার জন্য। নিজের জেলা খুঁজে বাকি চিঠিগুলো পৌঁছে দাও।`)
    : tr("Bagha has a boat full of letters. Help him find the right stops along the way.", "বাঘার নৌকাভর্তি চিঠি। ঠিক জায়গায় চিঠিগুলো পৌঁছে দিতে সাহায্য করো।"))
    : chapter === 1 ? tr("The wind mixed up Bagha’s travel cards. Match the flags and places before the balloon lands.", "বাতাসে বাঘার কার্ডগুলো এলোমেলো হয়ে গেছে। বেলুন নামার আগেই পতাকা আর দেশ মিলিয়ে দাও।")
    : tr("Bagha’s postcards have lost their addresses. Read each clue and find where to send it.", "বাঘার পোস্টকার্ডের ঠিকানা মুছে গেছে। সূত্র পড়ে ঠিকানা খুঁজে দাও।");
  return html(`<section class="chapters">
    <header><h2>${tr("Bagha’s adventures","বাঘার অভিযান")}</h2><b>★ ${total} / ${nodes.length*3}</b></header>
    <div class="chapter-tabs">${[tr("Bangladesh","বাংলাদেশ"),tr("World","বিশ্ব"),tr("Wonders","বিস্ময়")].map((s,i)=>`<button data-chapter="${i}" aria-pressed="${i===chapter}">${s}</button>`).join("")}</div>
    <article class="trip">
      ${panorama(chapter,mascot)}
      <div class="trip-body">
        <div class="trip-meta">${tr("Stop","ধাপ")} ${stops.indexOf(active)+1} / ${stops.length} <span>${score(active)}</span></div>
        <h1>${active.label}</h1>
        <p class="trip-hint">${story}</p>
        <button class="btn depart" data-mission>${tr("Start mission","অভিযান শুরু")} →</button>
        <div class="mission-tools"><button data-study>${t("learn")}</button><button data-story>🔊 ${t("listen")}</button></div>
      </div>
    </article>
    ${chapter ? "" : `<label class="local-choice">${tr("Home district (optional)","নিজের জেলা (ঐচ্ছিক)")}
      <select id="hometown"><option value="">${tr("No preference","নির্বাচন করিনি")}</option>
      ${DISTS.slice().sort((a,b)=>dname(a).localeCompare(dname(b),_lang)).map(d=>`<option value="${d.id}" ${d===home?"selected":""}>${dname(d)}</option>`).join("")}</select>
    </label>`}
    <h3>${tr("Choose any stop","যেকোনো ধাপ বেছে নাও")}</h3>
    <div class="stop-list">${stops.map((n,i)=>`<button data-stop-id="${n.id}" aria-pressed="${active===n}"><i>${i+1}</i>${n.label}<span>${score(n)}</span></button>`).join("")}</div>
  </section>`);
}
function missionQuestions(p, node) {
  const little = p.ageBand === "5-7";
  const count = little ? 3 : p.ageBand === "11-14" ? 8 : 5;
  let qs;
  if (node.kind === "lm") {
    const pool = LANDMARKS.filter(l=>l.scope === node.key);
    qs = shuffle(pool).slice(0,count).map(l => {
      const bd = node.key === "bd", place = bd ? divIdx[l.div] : ctryIdx[l.country];
      const clue = clues[l.id]?.[_lang === "bn" ? 1 : 0] || lname(l) + " · " + lfact(l);
      return {type:"lm-clue", kind:"text", lmId:l.id, itemId:l.id, answerId:place.id,
        prompt: clue + " " + passportText(bd ? "Which division?" : "Which country?",bd ? "কোন বিভাগ?" : "কোন দেশ?"),
        choices: fillChoices(bd ? DIVS : CTRY, place, bd ? name : cname)};
    });
  } else {
    const deck = deckFor(node.kind,node.key);
    const types = node.kind === "region" ? (little ? ["wc"] : ["wf","wh","world-find"]) :
      node.kind === "div" ? ["bd-hq","bd-find"] : ["d-find","div-d"];
    qs = buildQuestionList({scope:deck.scope,types,count,adaptive:true,items:new Set(deck.items.map(x=>x.id))});
    const home = distIdx[p.homeDistrict];
    if (node.kind === "dist" && home && home.div === node.key) {
      const first = distQuestions("d-find").find(q=>q.answerId===home.id);
      qs = [first,...qs.filter(q=>(q.itemId||q.answerId)!==home.id)].slice(0,count);
    }
  }
  if (little) for (const q of qs) {
    q.listen = true;
    if (q.map === "bd-d") q.within = node.key; // the youngest search one division, not all 64 districts
    if (q.choices) q.choices = shuffle([q.choices.find(c=>c.id===q.answerId), q.choices.find(c=>c.id!==q.answerId)]);
  }
  return qs;
}
MOUNT.journey = (params = {}) => {
  const p = profile();
  const {active,chapter} = chapterRoute(p,params);
  APP.querySelectorAll("[data-chapter]").forEach(b=>b.onclick=()=>replace("journey",{chapter:+b.dataset.chapter}));
  APP.querySelectorAll("[data-stop-id]").forEach(b=>b.onclick=()=>replace("journey",{chapter,stop:b.dataset.stopId}));
  const select = APP.querySelector("#hometown");
  if (select) select.onchange = () => {
    const home = distIdx[select.value];
    if (home) p.homeDistrict = home.id;
    else delete p.homeDistrict;
    save();
    replace("journey",{chapter:0,stop:home ? "dist:"+home.div : "div:"});
  };
  APP.querySelector("[data-study]").onclick = () => {
    const items = deckFor(active.kind,active.key).items;
    const i = active.kind === "dist" ? Math.max(0,items.findIndex(x=>x.id===p.homeDistrict)) : 0;
    go("cards",{kind:active.kind,key:active.key,i});
  };
  APP.querySelector("[data-story]").onclick = () => speak(active.label + ". " + APP.querySelector(".trip-hint").textContent,_lang);
  APP.querySelector("[data-mission]").onclick = () => {
    const scope = active.kind === "region" || active.key === "world" ? "world" : "bd";
    if (!scopeAllowed(scope)) return;
    const questions = missionQuestions(p,active);
    if (questions.length) startSession({title:active.label,questions,nodeId:active.id,mission:chapter});
  };
};

/* ---------- learn mode: flip-card decks ---------- */
function deckFor(kind, key) {
  // returns { title, scope, types, items:[{id, ent, name, speak, sub, back, fact, flag?, color?}] }
  if (kind === "div") {
    return { title: t("deckDivisions"), scope: "bd", types: ["bd-hq", "bd-fact", "bd-find", "bd-type"],
      items: DIVS.map((d) => ({ id: d.id, ent: "d", name: name(d), speak: _lang === "bn" ? d.bn : d.en, color: DIV_PALETTE[d.id],
        sub: `${t("hq")}: ${_lang === "bn" ? d.hqBn : d.hq}`,
        back: [[t("hq"), _lang === "bn" ? d.hqBn : d.hq], [t("districts"), fmtNum(d.districts)], [t("pop"), fmtNum(d.pop)], [t("area"), fmtNum(d.areaKm2) + " km²"]],
        fact: _lang === "bn" ? d.factBn : d.factEn })) };
  }
  if (kind === "dist") {
    const div = divIdx[key];
    const ds = DISTS.filter((d) => d.div === key);
    return { title: tvar("deckDistrictsOf", { X: name(div) }), scope: "bd", types: ["d-div", "div-d", "d-find"],
      items: ds.map((d) => ({ id: d.id, ent: "z", name: dname(d), speak: _lang === "bn" ? d.bn : d.en, color: DIV_PALETTE[d.div],
        sub: `${t("district")} · ${name(div)}`,
        back: [[t("division"), name(div)], [t("pop"), fmtNum(d.pop)], [t("area"), fmtNum(d.areaKm2) + " km²"], [t("upazilas"), fmtNum(d.upazilas)]] })) };
  }
  if (kind === "lm") {
    const bd = key === "bd";
    const ls = LANDMARKS.filter((l) => l.scope === (bd ? "bd" : "world"));
    return { title: t(bd ? "deckLandmarksBD" : "deckLandmarksWorld"), scope: bd ? "bd" : "world", types: bd ? ["lm-div", "lm-name", "lm-find"] : ["lm-c", "lm-name", "lm-find"],
      items: ls.map((l) => ({ id: l.id, ent: "l", name: lname(l), speak: _lang === "bn" ? l.bn : l.en, photo: lmPhotoSrc(l), color: l.kind === "natural" ? "#2FA56A" : l.kind === "ancient" ? "#8D6E63" : "var(--brand)",
        sub: lmPlace(l),
        back: [[t("whereIs"), lmPlace(l)], [t("region"), bd ? name(divIdx[l.div]) : regionBn(ctryIdx[l.country] ? ctryIdx[l.country].region : "")]],
        fact: lfact(l) })) };
  }
  const reg = REGIONS.find((r) => r.id === key) || REGIONS[0];
  const cs = CTRY.filter((c) => c.region === reg.en);
  return { title: tvar("deckRegion", { X: _lang === "bn" ? reg.bn : reg.en }), scope: "world", types: ["wf", "wh", "hc", "world-find", "wt", "wsh"],
    items: cs.map((c) => ({ id: c.id, ent: "c", name: cname(c), speak: _lang === "bn" ? c.bn : c.en, flag: c.flagCode,
      sub: `${t("capital")}: ${cap(c)}`,
      back: [[t("capital"), cap(c)], [t("region"), regionBn(c.region)], [t("pop"), c.population ? fmtPop(c.population) : "—"], [t("area"), fmtNum(c.area) + " km²"]],
      fact: (c.neighbors && c.neighbors.length) ? `${t("neighbors")}: ${c.neighbors.slice(0, 5).map((n) => { const nc = CTRY.find((x) => x.en === n); return nc ? cname(nc) : n; }).join(", ")}` : "" })) };
}
function screenLearn() {
  const p = profile();
  const due = p ? dueCount(p) : 0;
  return html(`
    <h2 class="sec-title">📖 ${t("learn")}</h2>
    ${due ? `<button class="next-card" data-action="learn-due"><span class="nc-ico">🔁</span><span class="nc-txt"><b>${tvar("dueToday", { n: due })}</b><small>${t("adaptive")}</small></span><span class="nc-go">▶</span></button>` : ""}
    <div class="card">
      <h3>${t("learnPick")}</h3>
      <div class="deck-list">
        <button class="item deck" data-action="learn-deck" data-kind="div"><span class="ring" style="background:var(--brand)">🗺️</span><span class="tx"><span class="nm">${t("deckDivisions")}</span><span class="sb">8 · ${t("levelDivisions")}</span></span><span class="st">▶</span></button>
        ${DIVS.map((d) => `<button class="item deck" data-action="learn-deck" data-kind="dist" data-key="${d.id}"><span class="ring" style="background:${DIV_PALETTE[d.id]}">🧩</span><span class="tx"><span class="nm">${tvar("deckDistrictsOf", { X: name(d) })}</span><span class="sb">${d.districts} · ${t("levelDistricts")}</span></span><span class="st">▶</span></button>`).join("")}
        <button class="item deck" data-action="learn-deck" data-kind="lm" data-key="bd"><span class="ring" style="background:var(--saffron-2)">🏛️</span><span class="tx"><span class="nm">${t("deckLandmarksBD")}</span><span class="sb">${LANDMARKS.filter((l) => l.scope === "bd").length}</span></span></button>
        <button class="item deck" data-action="learn-deck" data-kind="lm" data-key="world"><span class="ring" style="background:var(--saffron-2)">🏛️</span><span class="tx"><span class="nm">${t("deckLandmarksWorld")}</span><span class="sb">${LANDMARKS.filter((l) => l.scope === "world").length}</span></span></button>
        ${REGIONS.map((r) => `<button class="item deck" data-action="learn-deck" data-kind="region" data-key="${r.id}"><span class="ring" style="background:var(--info)">🌍</span><span class="tx"><span class="nm">${tvar("deckRegion", { X: _lang === "bn" ? r.bn : r.en })}</span><span class="sb">${CTRY.filter((c) => c.region === r.en).length} · ${t("sectionWorld")}</span></span><span class="st">▶</span></button>`).join("")}
      </div>
    </div>`);
}
MOUNT.learn = () => {
  bindAction(APP, "learn-deck", (e, btn) => go("cards", { kind: btn.getAttribute("data-kind"), key: btn.getAttribute("data-key") || "", i: 0 }));
  bindAction(APP, "learn-due", () => {
    if (!scopeAllowed("both")) return;
    const qs = buildQuestionList({ scope: "both", types: ALL_TYPES.filter((x) => x !== "wt" && x !== "bd-type"), count: 10, adaptive: true });
    if (qs.length) startSession({ title: t("adaptive"), questions: qs, clock: false, daily: false });
  });
};
function screenCards(params = {}) {
  const deck = deckFor(params.kind, params.key);
  const i = Math.max(0, Math.min(deck.items.length - 1, params.i || 0));
  const it = deck.items[i];
  const p = profile();
  const stN = p ? starShown(p, it.ent, it.id) : 0;
  const pct = Math.round(((i + 1) / deck.items.length) * 100);
  return html(`
    <h2 class="sec-title"><span>${deck.title}</span><small class="ver">${tvar("cardOf", { n: i + 1, total: deck.items.length })}</small></h2>
    <div class="q-progress"><i style="width:${pct}%"></i></div>
    <div class="flip" data-flip="1">
      <div class="flip-inner">
        <div class="face front" style="--accent:${it.color || "var(--brand)"}">
          ${it.photo ? `<img class="card-photo" src="${it.photo}" alt="" onerror="this.remove()">` : it.flag ? `<img class="card-flag" src="${flagUrl(it.flag)}" alt="">` : `<div class="card-swatch" style="background:${it.color}"></div>`}
          <div class="card-name">${it.name}</div>
          <div class="card-sub">${it.sub}</div>
          <div class="stars">${"★".repeat(stN)}${"☆".repeat(3 - stN)}</div>
          <div class="flip-hint">↻ ${t("tapToFlip")}</div>
        </div>
        <div class="face back" style="--accent:${it.color || "var(--brand)"}">
          <div class="card-name sm">${it.name}</div>
          <div class="stat-grid">${it.back.map(([k, v]) => `<div class="stat"><b>${v}</b><small>${k}</small></div>`).join("")}</div>
          ${it.fact ? `<div class="factbox">${it.fact}</div>` : ""}
        </div>
      </div>
    </div>
    <div class="btn-row card-nav">
      <button class="btn btn-paper" data-action="card-prev" ${i === 0 ? "disabled" : ""}>◀</button>
      <button class="btn btn-paper" data-action="card-say">🔊</button>
      ${i < deck.items.length - 1
        ? `<button class="btn btn-primary" data-action="card-next">▶</button>`
        : `<button class="btn btn-sun" data-action="card-quiz">🎯 ${t("quizMe")}</button>`}
    </div>
    ${i === deck.items.length - 1 ? "" : `<button class="btn btn-paper btn-small" data-action="card-quiz" style="margin:10px auto 0;display:flex">🎯 ${t("quizMe")}</button>`}`);
}
MOUNT.cards = (params = {}) => {
  const deck = deckFor(params.kind, params.key);
  const i = Math.max(0, Math.min(deck.items.length - 1, params.i || 0));
  const it = deck.items[i];
  const flip = APP.querySelector("[data-flip]");
  let x0 = null, moved = false;
  flip.addEventListener("pointerdown", (e) => { x0 = e.clientX; moved = false; });
  flip.addEventListener("pointermove", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 12) moved = true; });
  flip.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) >= 50) { // swipe between cards
      if (dx < 0 && i < deck.items.length - 1) replace("cards", { ...params, i: i + 1 });
      if (dx > 0 && i > 0) replace("cards", { ...params, i: i - 1 });
      return;
    }
    if (!moved) { flip.classList.toggle("flipped"); sfx("tap"); }
  });
  speak(it.speak, _lang);
  bindAction(APP, "card-prev", () => replace("cards", { ...params, i: i - 1 }));
  bindAction(APP, "card-next", () => replace("cards", { ...params, i: i + 1 }));
  bindAction(APP, "card-say", () => speak(it.speak, _lang));
  bindAction(APP, "card-quiz", () => {
    if (!scopeAllowed(deck.scope)) return;
    const items = new Set(deck.items.map((x) => String(x.id)));
    const qs = buildQuestionList({ scope: deck.scope, types: deck.types, count: Math.min(10, Math.max(5, deck.items.length)), adaptive: true, items });
    if (!qs.length) { toast("…"); return; }
    startSession({ title: deck.title, questions: qs, clock: false, daily: false, nodeId: params.kind + ":" + (params.key || "") });
  });
};

/* ---------- class progress (teacher device) ---------- */
function screenClass() {
  return html(`
    <h2 class="sec-title">🎓 ${t("classProgress")}</h2>
    <div class="card" id="class-box"><p class="ds">${t("loading")}</p></div>`);
}
MOUNT.class = async () => {
  const box = APP.querySelector("#class-box");
  const l = licence();
  if (!l.email || !l.tc) { box.innerHTML = `<p class="ds">${t("teacherCodeSub")}</p>`; return; }
  if (!navigator.onLine) { box.innerHTML = `<p class="ds">${t("licOffline")}</p>`; return; }
  try {
    const res = await fetch("/api/progress?email=" + encodeURIComponent(l.email) + "&tc=" + encodeURIComponent(l.tc), { cache: "no-store" });
    const j = await res.json();
    if (!j.ok) { box.innerHTML = `<p class="ds">${j.error === "unauthorized" ? t("teacherCodeSub") : j.error || "…"}</p>`; return; }
    if (!j.children.length) { box.innerHTML = `<p class="ds">${t("classEmpty")}</p>`; return; }
    const kids = j.children.slice().sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    box.innerHTML = `<p class="ds">${tvar("classCount", { n: kids.length })}</p>
      <div class="class-list">${kids.map((k) => `
        <div class="pupil">
          <div class="pupil-top"><b>${k.name || "?"}</b><span class="lv-pill">${t("level")} ${k.level}</span><span class="acc ${k.accuracy >= 75 ? "good" : k.accuracy >= 50 ? "mid" : "low"}">${k.accuracy}%</span></div>
          <div class="pupil-row">⭐ ${k.stars} · 🔥 ${k.streak} · ${k.correct}/${k.asked} ✓ · 🏅 ${k.badges}${k.lastPractised ? ` · ${k.lastPractised}` : ""}</div>
          ${k.weak && k.weak.length ? `<div class="pupil-row weak">💪 ${k.weak.slice(0, 5).join(", ")}</div>` : ""}
        </div>`).join("")}</div>`;
  } catch { box.innerHTML = `<p class="ds">${t("licOffline")}</p>`; }
};

/* ---------- clock mode ---------- */
function screenClock() {
  return html(`<div class="card q-prompt">⏱️ ${t("clock")}</div>
    <div class="btn-row"><button class="btn btn-sun" data-action="clock-go">${t("playBtn")}</button>
    <button class="btn btn-paper" data-action="back">${t("back")}</button></div>`);
}
MOUNT.clock = (p) => {
  bindAction(APP, "clock-go", () => {
    if (!scopeAllowed("both")) return;
    const qs = buildQuestionList({ scope: "both", types: ALL_TYPES, count: 0, adaptive: false });
    startSession({ title: t("clock"), questions: qs, clock: true, daily: false });
  });
};

/* ---------- daily ---------- */
function screenDaily() {
  const p = profile();
  const doneToday = p.daily.last === todayKey();
  return html(`
    <h2 class="sec-title">📅 ${t("daily")}</h2>
    <div class="card" style="text-align:center">
      <div style="font-size:52px">${doneToday ? "✅" : "🗓️"}</div>
      <p class="q-prompt">${doneToday ? t("dailyDone") : t("daily.notyet")}</p>
      <div class="streak-pill">🔥 ${p.daily.streak} ${t("streakFlame")}</div>
      ${doneToday ? `<button class="btn btn-paper" data-nav="home">${t("home")}</button>` : `<button class="btn btn-sun" data-action="daily-go">${t("playBtn")} 🚀</button>`}
    </div>`);
}
MOUNT.daily = (p) => {
  bindAction(APP, "daily-go", () => {
    if (!scopeAllowed("both")) return;
    const qs = buildDailyQuestions();
    startSession({ title: t("daily"), questions: qs, clock: false, daily: true });
  });
};

/* ---------- question building ---------- */
/* `items` (optional Set of ids) restricts the pool to those entities — used
   by Learn mode's "quiz me on these cards". */
function buildQuestionList({ scope, types, count, adaptive, items }) {
  let pool = [];
  if (scope === "bd" || scope === "both") {
    for (const ty of ["bd-hq", "bd-fact", "bd-find", "bd-type"]) if (types.includes(ty)) pool.push(...divQuestions(ty));
    for (const ty of ["d-div", "div-d", "d-find"]) if (types.includes(ty)) pool.push(...distQuestions(ty));
    for (const ty of ["lm-div", "lm-name", "lm-find"]) if (types.includes(ty)) pool.push(...landmarkQuestions(ty, "bd"));
  }
  if (scope === "world" || scope === "both") {
    for (const ty of ["wf", "wc", "wh", "hc", "world-find", "wn", "wb", "wt", "wsh", "wr"]) if (types.includes(ty)) pool.push(...countryQuestions(ty));
    for (const ty of ["lm-c", "lm-name", "lm-find"]) if (types.includes(ty)) pool.push(...landmarkQuestions(ty, "world"));
  }
  if (items) pool = pool.filter((q) => items.has(String(q.itemId || q.answerId)));
  if (!pool.length) return [];
  const p = profile();
  if (adaptive && p) {
    // weighted draw without replacement by SRS weight, then avoid asking the
    // same entity twice in a row
    const arr = pool.map((q) => ({ q, w: srsWeight(p, q) }));
    const out = [];
    while (arr.length) {
      const total = arr.reduce((sum, x) => sum + x.w, 0);
      let r = Math.random() * total, pick = arr.length - 1;
      for (let i = 0; i < arr.length; i++) { r -= arr[i].w; if (r <= 0) { pick = i; break; } }
      out.push(arr.splice(pick, 1)[0].q);
    }
    pool = out;
  } else {
    pool = shuffle(pool);
  }
  const seen = new Set(), spaced = [];
  for (const q of pool) { const k = q.itemId || q.answerId; if (spaced.length && k === (spaced[spaced.length - 1].itemId || spaced[spaced.length - 1].answerId)) continue; spaced.push(q); }
  pool = spaced;
  if (count > 0) return pool.slice(0, count);
  return pool.slice(0, Math.max(20, Math.min(pool.length, 40)));
}
function distQuestions(ty) {
  return DISTS.map((d) => {
    const div = divIdx[d.div];
    if (ty === "d-div") {
      return { type: "d-div", kind: "text", answerId: d.id, prompt: tvar("qprompts.d-div", { X: name(div) }), choices: fillChoices(DISTS.filter(x => x.div !== d.div), d, dname) };
    }
    if (ty === "div-d") {
      return { type: "div-d", kind: "text", answerId: div.id, itemId: d.id, prompt: tvar("qprompts.div-d", { X: dname(d) }), choices: fillChoices(DIVS, div, (x) => name(x)) };
    }
    if (ty === "d-find") {
      return { type: "d-find", kind: "map", map: "bd-d", answerId: d.id, prompt: tvar("findPromptBD", { X: dname(d) }) };
    }
    return null;
  }).filter(Boolean);
}
function divQuestions(ty) {
  return DIVS.map((d) => {
    // Keep the legacy type ID for saved quizzes. Exclude the namesake district.
    if (ty === "bd-hq" || ty === "bd-type") {
      const clues = DISTS.filter(x => x.div === d.id && x.en !== d.en && x.bn !== d.bn);
      const pair = clues.slice(0, 2).map(dname).join(_lang === "bn" ? " ও " : " and ");
      const prompt = tvar("qprompts." + ty, { X: ty === "bd-hq" ? pair : dname(clues[2]) });
      return ty === "bd-hq"
        ? { type: ty, kind: "text", answerId: d.id, prompt, choices: fillChoices(DIVS, d, name) }
        : { type: ty, kind: "type", answerId: d.id, prompt, accept: [d.en, d.bn], answerLabel: name(d) };
    }
    if (ty === "bd-fact") {
      const fact = (_lang === "bn" ? d.factBn : d.factEn);
      const short = fact.length > 110 ? fact.slice(0, 110) + "…" : fact;
      return { type: "bd-fact", kind: "text", answerId: d.id, prompt: "❓ " + short, fact: true, choices: fillChoices(DIVS, d, (x) => name(x)) };
    }
    if (ty === "bd-find") {
      return { type: "bd-find", kind: "map", map: "bd", answerId: d.id, prompt: tvar("findPromptBD", { X: name(d) }) };
    }
    return null;
  }).filter(Boolean);
}
function countryQuestions(ty) {
  return CTRY.map((c) => {
    if (!ctryIdx[c.id]) return null;
    if (ty === "wf") return { type: "wf", kind: "flag", flagCode: c.flagCode, answerId: c.id, prompt: t("qprompts.wf"), choices: fillChoices(CTRY, c, (x) => cname(x), { regionBias: true }) };
    if (ty === "wc") return { type: "wc", kind: "flagchoice", answerId: c.id, prompt: tvar("qprompts.wc", { X: cname(c) }), choices: fillChoices(CTRY, c, (x) => cname(x), { asFlag: true, regionBias: true }) };
    if (ty === "wh") return { type: "wh", kind: "text", answerId: c.id, prompt: tvar("qprompts.wh", { X: cname(c) }), choices: fillChoices(CTRY, c, (x) => cap(x), { uniq: "cap", regionBias: true }) };
    if (ty === "hc") return { type: "hc", kind: "text", answerId: c.id, prompt: tvar("qprompts.hc", { X: cap(c) }), choices: fillChoices(CTRY, c, (x) => cname(x), { regionBias: true }) };
    if (ty === "world-find") {
      if (c.hasMap === false) return null; // microstates/islands absent from the 110m map — can't be tapped
      return { type: "world-find", kind: "map", map: "world", answerId: c.id, prompt: tvar("findPromptWorld", { X: cname(c) }) };
    }
    if (ty === "wn") { // which country borders X?
      const nb = (c.neighbors || []).map((n) => CTRY.find((x) => x.en === n)).filter(Boolean);
      if (!nb.length) return null;
      const ans = nb[Math.floor(Math.random() * nb.length)];
      const nbIds = new Set(nb.map((x) => x.id));
      const others = shuffle(CTRY.filter((x) => x.id !== c.id && !nbIds.has(x.id) && x.region === c.region)).slice(0, 3);
      while (others.length < 3) { const o = CTRY[Math.floor(Math.random() * CTRY.length)]; if (o.id !== c.id && !nbIds.has(o.id) && !others.includes(o)) others.push(o); }
      return { type: "wn", kind: "text", answerId: ans.id, itemId: c.id, prompt: tvar("qprompts.wn", { X: cname(c) }),
        choices: shuffle([ans, ...others]).map((x) => ({ id: x.id, label: cname(x) })) };
    }
    if (ty === "wb") { // which is bigger? (areas at least 1.6× apart so it is fair)
      const cand = CTRY.filter((x) => x.id !== c.id && x.area && c.area && (x.area / c.area >= 1.6 || c.area / x.area >= 1.6) && x.region === c.region);
      const o = (cand.length ? cand : CTRY.filter((x) => x.id !== c.id && x.area))[Math.floor(Math.random() * (cand.length || CTRY.length - 1))];
      if (!o) return null;
      const big = c.area >= o.area ? c : o;
      return { type: "wb", kind: "text", answerId: big.id, itemId: c.id, prompt: t("qprompts.wb"),
        choices: shuffle([c, o]).map((x) => ({ id: x.id, label: cname(x), flag: false })), twoUp: true, explain: `${cname(c)}: ${fmtNum(c.area)} km² · ${cname(o)}: ${fmtNum(o.area)} km²` };
    }
    if (ty === "wt") { // flag → type the country
      return { type: "wt", kind: "type", flagCode: c.flagCode, answerId: c.id, prompt: t("qprompts.wt"),
        accept: [c.en, c.bn, c.official].filter(Boolean), answerLabel: cname(c) };
    }
    if (ty === "wsh") { // silhouette → country (only shapes big enough to recognise)
      if (!WORLD_MAP[c.id] || WORLD_DOTS[c.id]) return null;
      // distractors of a comparable size (within 8×) so "Brazil or Grenada?" never happens
      const peers = CTRY.filter((x) => x.id === c.id || (x.area && c.area && x.area / c.area < 8 && c.area / x.area < 8));
      return { type: "wsh", kind: "shape", shapeId: c.id, answerId: c.id, prompt: t("qprompts.wsh"), choices: fillChoices(peers.length >= 4 ? peers : CTRY, c, (x) => cname(x), { regionBias: true }) };
    }
    if (ty === "wr") { // country → continent/region; choices are regions, answer keyed by region id
      const reg = REGIONS.find((r) => r.id === c.region.toLowerCase());
      if (!reg) return null;
      const others = shuffle(REGIONS.filter((r) => r.id !== reg.id)).slice(0, 3);
      return { type: "wr", kind: "text", answerId: reg.id, itemId: c.id, answerLabel: _lang === "bn" ? reg.bn : reg.en, prompt: tvar("qprompts.wr", { X: cname(c) }),
        choices: shuffle([reg, ...others]).map((r) => ({ id: r.id, label: _lang === "bn" ? r.bn : r.en })) };
    }
    return null;
  }).filter(Boolean);
}
/* v2.3: landmark questions. Every one shows a photo, so a landmark is only asked
   when its picture can load: online, or from the offline picture pack. */
function lmPhotoSrc(l) { return photoSrc(l.photo, "l-" + l.id); }
function landmarkQuestions(ty, scope) {
  const pool = LANDMARKS.filter((l) => l.scope === scope && l.photo && lmPhotoSrc(l));
  return pool.map((l) => {
    const base = { kind: "photo", photo: lmPhotoSrc(l), itemId: l.id, lmId: l.id };
    if (ty === "lm-c") {
      const c = ctryIdx[l.country];
      if (!c) return null;
      return { ...base, type: "lm-c", answerId: c.id, prompt: t("qprompts.lm-c"), choices: fillChoices(CTRY, c, (x) => cname(x), { regionBias: true }) };
    }
    if (ty === "lm-div") {
      const dv = divIdx[l.div];
      if (!dv) return null;
      return { ...base, type: "lm-div", answerId: dv.id, prompt: t("qprompts.lm-div"), choices: fillChoices(DIVS, dv, (x) => name(x)) };
    }
    if (ty === "lm-name") {
      const others = shuffle(pool.filter((x) => x.id !== l.id && (x.kind === l.kind || Math.random() < 0.3))).slice(0, 3);
      while (others.length < 3) { const o = pool[Math.floor(Math.random() * pool.length)]; if (o.id !== l.id && !others.includes(o)) others.push(o); }
      return { ...base, type: "lm-name", answerId: l.id, prompt: t("qprompts.lm-name"), choices: shuffle([l, ...others]).map((x) => ({ id: x.id, label: lname(x) })) };
    }
    if (ty === "lm-find") {
      // tap the country (world) or the division (BD) the photo was taken in
      if (scope === "world") { const c = ctryIdx[l.country]; if (!c) return null; return { ...base, kind: "map", map: "world", type: "lm-find", answerId: c.id, prompt: t("qprompts.lm-find") }; }
      const dv = divIdx[l.div]; if (!dv) return null;
      return { ...base, kind: "map", map: "bd", type: "lm-find", answerId: dv.id, prompt: t("qprompts.lm-find") };
    }
    return null;
  }).filter(Boolean);
}
/* typed answers: case/space/punctuation-insensitive; Latin gets one typo of
   slack from 5 letters up, Bangla is compared exactly after normalisation */
function normAnswer(str) {
  return String(str || "").normalize("NFC").toLowerCase().replace(/[\u200c\u200d\u0964\u0965.,'’`\-]/g, "").replace(/\s+/g, " ").trim();
}
function editDistance(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function typedMatches(typed, accept) {
  const tN = normAnswer(typed);
  if (!tN) return false;
  for (const a of accept) {
    const aN = normAnswer(a);
    if (!aN) continue;
    if (tN === aN) return true;
    const latin = /^[a-z0-9 ]+$/.test(aN);
    if (latin && aN.length >= 5 && editDistance(tN, aN) <= 1) return true;
    // "the gambia" / "gambia", "republic of x" / "x"
    if (latin && (aN.replace(/^the /, "") === tN || tN.replace(/^the /, "") === aN)) return true;
  }
  return false;
}
function fillChoices(pool, answer, labelFn, opts = {}) {
  const N = opts.n || 3;
  let base = [];
  if (opts.uniq === "cap") {
    const used = new Set([cap(answer)]);
    const sh = shuffle(pool.filter((x) => x.id !== answer.id));
    for (const x of sh) { if (used.has(cap(x))) continue; base.push(x); used.add(cap(x)); if (base.length === N) break; }
    if (base.length < N) base = base.concat(shuffle(pool.filter((x) => x.id !== answer.id)).slice(0, N));
  } else if (opts.regionBias && answer.region && pool.some((x) => x !== answer && x.region === answer.region)) {
    // prefer distractors from the same region when possible (harder, more instructive)
    const sameRegion = shuffle(pool.filter((x) => x.id !== answer.id && x.region === answer.region));
    const others = shuffle(pool.filter((x) => x.id !== answer.id && x.region !== answer.region));
    base = [];
    let si = 0, oi = 0;
    while (base.length < N) {
      if (sameRegion[si]) base.push(sameRegion[si++]);
      else if (others[oi]) base.push(others[oi++]);
      else break;
    }
  } else {
    base = shuffle(pool.filter((x) => x.id !== answer.id)).slice(0, N);
  }
  const choices = shuffle([answer, ...base]).map((x) => ({ id: x.id, label: labelFn(x), flag: opts.asFlag ? x.flagCode : false })).filter((c) => c.label);
  return choices;
}

/* ---------- daily questions (deterministic) ---------- */
function buildDailyQuestions() {
  const rng = mulberry(Number(todayKey().replace(/-/g, "")));
  const plan = ["bd-hq", "bd-fact", "d-div", "bd-find", "d-find", "wf", "wf", "wh", "hc", "world-find"];
  const out = [];
  const rpick = (arr) => arr[Math.floor(rng() * arr.length)];
  const rsh = (arr) => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  for (const ty of plan) {
    if (ty === "bd-hq" || ty === "bd-fact" || ty === "bd-find") {
      const q = rpick(divQuestions(ty));
      if (q) { q.choices = fillChoices(DIVS, divIdx[q.answerId], (x) => name(x)); out.push(q); }
    } else if (ty === "d-div" || ty === "div-d" || ty === "d-find") {
      const q = rpick(distQuestions(ty));
      if (q) {
        out.push(q);
      }
    } else {
      const q = rpick(countryQuestions(ty));
      if (q && q.answerId) {
        const opts = ty === "wh" ? { uniq: "cap" } : ty === "wc" ? { asFlag: true } : {};
        const label = ty === "wh" ? (x) => cap(x) : (x) => cname(x);
        q.choices = fillChoices(CTRY, ctryIdx[q.answerId], label, opts);
        out.push(q);
      }
    }
  }
  return out.length === 10 ? out : out.slice(0, 10);
}

/* ================= session runner ================= */
let S = null; // session object
function screenSession() {
  return html("<div></div>");
}
function startSession(conf) {
  const p0 = profile();
  S = { conf, idx: 0, correct: 0, wrong: [], right: [], answered: 0, startedAt: Date.now(), over: false, lastPicked: null, lastOK: false, startXP: p0 ? getXP(p0) : 0 };
  stack.push({ name: "session", params: {} });
  render("session");
}
MOUNT.session = function (conf) {
  function show() {
    const app = APP;
    const s = S;
    if (s.over) return;
    if (s.idx >= s.conf.questions.length) { finish(); return; }
    const q = s.conf.questions[s.idx];
    const n = s.conf.questions.length;
    let inner;
    if (q.kind === "map") {
      inner = mapQuestionHTML(s, q, n);
    } else if (q.kind === "flag" || q.kind === "flagchoice") {
      inner = flagQuestionHTML(s, q, n);
    } else if (q.kind === "type") {
      inner = typeQuestionHTML(s, q, n);
    } else if (q.kind === "shape") {
      inner = shapeQuestionHTML(s, q, n);
    } else if (q.kind === "photo") {
      inner = photoQuestionHTML(s, q, n);
    } else {
      inner = textQuestionHTML(s, q, n);
    }
    let rootEl = APP.querySelector("#q-root");
    if (!rootEl) { rootEl = document.createElement("div"); rootEl.id = "q-root"; APP.appendChild(rootEl); }
    rootEl.innerHTML = inner;
    rootEl.classList.toggle("picture-round", !!q.listen);
    if (q.listen) {
      const read = document.createElement("button");
      read.className = "trip-link";
      read.textContent = _lang === "bn" ? "🔊 আবার শোনো" : "🔊 Listen again";
      read.addEventListener("click", () => speak(q.prompt, _lang));
      rootEl.querySelector(".q-prompt").after(read);
      if (D.settings.soundEnabled) speak(q.prompt, _lang);
    }
    if (q.kind === "shape") drawShape(rootEl.querySelector("[data-shape]"), q.shapeId);
    if (q.kind === "map") mountMapQuestion(s, q);
    else if (q.kind === "type") mountTypeQuestion(s, q);
    else mountChoiceQuestion(s, q);
    if (s.conf.clock && s.clockLeft == null) startClock(s);
  }
  show();
};
function qBar(s) {
  const pct = (s.idx / s.conf.questions.length) * 100;
  return `<div class="q-progress"><i style="width:${Math.min(100, pct)}%"></i></div>`;
}
function qHead(s) {
  const combo = s.combo || 0;
  return `<div class="q-top">
    <span class="q-mascot" data-qmascot>${mascot(combo >= 3 ? "wow" : "happy", 40)}</span>
    <span class="q-score">${s.correct} ✓</span><span style="opacity:.6">· ${s.answered}/${s.conf.questions.length || "∞"}</span>
    <span class="combo ${combo >= 2 ? "on" : ""}" data-combo>${combo >= 2 ? "🔥 ×" + combo : ""}</span>
  </div>`;
}
/* floating "+10 XP" near the score, mascot reaction */
function xpFloat(s, ok) {
  const m = APP.querySelector("[data-qmascot]");
  if (m) m.innerHTML = mascot(ok ? (s.combo >= 3 ? "wow" : "happy") : "sad", 40);
  const c = APP.querySelector("[data-combo]");
  if (c) { c.textContent = s.combo >= 2 ? "🔥 ×" + s.combo : ""; c.classList.toggle("on", s.combo >= 2); }
  if (!ok) return;
  const anchor = APP.querySelector(".q-score");
  if (!anchor) return;
  const el = html(`<span class="xp-float">+10 XP${s.comboBonus ? " +5 🔥" : ""}</span>`).firstElementChild;
  anchor.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}
function textQuestionHTML(s, q, n) {
  return `
    ${qHead(s)}${qBar(s)}
    <div class="q-prompt">${q.prompt}</div>
    <div class="choices">
      ${q.choices.map((c, i) => `<button class="choice" data-choice="${c.id}"><span class="ltr">${"ABCD"[i]}</span><span class="nm">${c.label}</span></button>`).join("")}
    </div>`;
}
/* v2.3: photo question — a landmark picture (credited on its detail page) */
function photoQuestionHTML(s, q, n) {
  return `
    ${qHead(s)}${qBar(s)}
    <div class="q-prompt">${q.prompt}</div>
    <img class="q-photo" src="${q.photo}" alt="" onerror="this.classList.add('broken')">
    <div class="choices">
      ${q.choices.map((c, i) => `<button class="choice" data-choice="${c.id}"><span class="ltr">${"ABCD"[i]}</span><span class="nm">${c.label}</span></button>`).join("")}
    </div>`;
}
/* v2.1: silhouette question — the country's own map path, mainland-framed,
   filled in the brand colour on a plain card */
function shapeQuestionHTML(s, q, n) {
  return `
    ${qHead(s)}${qBar(s)}
    <div class="q-prompt">${q.prompt}</div>
    <canvas class="q-shape" data-shape width="600" height="400"></canvas>
    <div class="choices">
      ${q.choices.map((c, i) => `<button class="choice" data-choice="${c.id}"><span class="ltr">${"ABCD"[i]}</span><span class="nm">${c.label}</span></button>`).join("")}
    </div>`;
}
function drawShape(canvas, id) {
  if (!canvas) return;
  const md = makeMapModel("world");
  const en = md.byId[String(id)];
  if (!en) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  // frame the mainland box (France without Guiana); islands outside it are simply clipped
  // en.main is in canvas space (shifted down by md.oy); the path itself is not
  const b = [en.main[0], en.main[1] - md.oy, en.main[2], en.main[3] - md.oy];
  const bw = Math.max(1, b[2] - b[0]), bh = Math.max(1, b[3] - b[1]);
  const k = Math.min((W * 0.8) / bw, (H * 0.8) / bh);
  const tx = W / 2 - (b[0] + bw / 2) * k, ty = H / 2 - (b[1] + bh / 2) * k;
  ctx.setTransform(k, 0, 0, k, tx, ty);
  ctx.fillStyle = isDark() ? "#5E9B6E" : "#2FA56A";
  ctx.fill(en.path);
  ctx.strokeStyle = isDark() ? "#0F1D18" : "#0E3B2E";
  ctx.lineWidth = 2 / k; ctx.lineJoin = "round";
  ctx.stroke(en.path);
}
function flagQuestionHTML(s, q, n) {
  const prompt = q.prompt ? `<div class="q-prompt">${q.prompt}</div>` : "";
  const body = q.kind === "flag"
    ? `<img class="q-flag" src="${flagUrl(q.flagCode)}" alt="?" onerror="this.remove()">
       <div class="choices">${q.choices.map((c, i) => `<button class="choice" data-choice="${c.id}"><span class="ltr">${"ABCD"[i]}</span><span class="nm">${c.label}</span></button>`).join("")}</div>`
    : `<div class="choices">${q.choices.map((c, i) => `<button class="choice" data-choice="${c.id}"><img class="flag" src="${flagUrl(c.flag)}" alt="" onerror="this.remove()"><span class="ltr" style="width:auto;background:none;color:var(--green-3)">${"ABCD"[i]}</span></button>`).join("")}</div>`;
  return `${qHead(s)}${qBar(s)}${prompt}${body}`;
}
function mapQuestionHTML(s, q, n) {
  return `${qHead(s)}${qBar(s)}
    <div class="q-prompt">${q.prompt}</div>
    ${q.photo ? `<img class="q-photo sm" src="${q.photo}" alt="" onerror="this.classList.add('broken')">` : ""}
    <div class="map-wrap">
      <canvas class="map-canvas" data-mapcanvas="1" width="${q.map === "world" ? 900 : 640}" height="${q.map === "world" ? 640 : 840}"></canvas>
      ${mapControlsHTML()}
      <div class="map-hint">${t("map.hint.quiz")}</div>
    </div>`;
}
function typeQuestionHTML(s, q, n) {
  const flag = q.flagCode ? `<img class="q-flag" src="${flagUrl(q.flagCode)}" alt="?" onerror="this.remove()">` : "";
  return `${qHead(s)}${qBar(s)}
    <div class="q-prompt">${q.prompt}</div>
    ${flag}
    <form class="type-form" data-typeform="1" autocomplete="off">
      <input class="type-inp" data-typeinp="1" type="text" inputmode="text" autocapitalize="words" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="${t("typeHere")}" lang="${_lang === "bn" ? "bn" : "en"}">
      <div class="btn-row" style="margin-top:10px">
        <button class="btn btn-sun" type="submit">✓ ${t("check")}</button>
        <button class="btn btn-paper btn-small" type="button" data-action="type-giveup">${t("showMe")}</button>
      </div>
    </form>
    <div class="type-answer hidden" data-typeans="1"></div>`;
}
function mountTypeQuestion(s, q) {
  const form = APP.querySelector("[data-typeform]");
  const inp = APP.querySelector("[data-typeinp]");
  setTimeout(() => { try { inp.focus(); } catch {} }, 60);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (s.answered !== s.idx) return;
    const typed = inp.value;
    if (!normAnswer(typed)) return;
    const ok = typedMatches(typed, q.accept || []);
    answerSession(s, q, ok ? q.answerId : "typed:" + typed, inp, q.answerId);
  });
  bindAction(APP, "type-giveup", () => {
    if (s.answered !== s.idx) return;
    answerSession(s, q, "typed:", inp, q.answerId);
  });
}
function mountChoiceQuestion(s, q) {
  APP.querySelectorAll(".choice").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (s.answered !== s.idx) return;
      const pick = btn.getAttribute("data-choice");
      answerSession(s, q, pick, btn);
    });
  });
}
const outside = (within, id) => !!within && distIdx[id]?.div !== within;
function mountMapQuestion(s, q) {
  const canvas = APP.querySelector("[data-mapcanvas]");
  const md = makeMapModel(q.map);
  // open on the answer's region so the target is tappable on a phone
  viewFit(canvas, md, q.within ? md.bboxOf(DISTS.filter((d) => d.div === q.within).map((d) => d.id)) : quizFrameBBox(md, q.answerId), 0.18, 6);
  const redraw = () => drawMap(canvas, md, canvas._quizOpts || { interact: md.kind, target: q.answerId, mode: "quiz", within: q.within });
  canvas._quizOpts = null;
  redraw();
  attachMapGestures(canvas, md, {
    redraw,
    tap: (hit) => {
      if (s.answered !== s.idx || !hit || outside(q.within, hit)) return;
      answerSession(s, q, hit, canvas, q.answerId);
    },
  });
}
function answerSession(s, q, pick, spot, correctId) {
  if (s.answered > s.idx) return;
  s.answered = s.idx + 1;
  const ok = String(pick) === String(q.answerId);
  if (ok) { s.correct++; s.right.push(q); s.combo = (s.combo || 0) + 1; }
  else { s.wrong.push(q); s.combo = 0; }
  if (ok && s.combo > 1 && s.combo % 3 === 0 && profile()) { profile().bonusXP = (profile().bonusXP || 0) + 5; s.comboBonus = true; } else s.comboBonus = false;
  s.lastPicked = pick; s.lastOK = ok;
  const p = profile();
  if (p) {
    p.stats.asked++; if (ok) p.stats.correct++;
    bumpAndStars(p, q, ok);
    save();
  }
  const label = applyFeedback(q, ok, pick, spot);
  xpFloat(s, ok);
  if (ok) sfx("correct"); else sfx("wrong");
  const advance = () => { if (s.over || S !== s) return; s.idx++; showNext(s); };
  if (!ok && !s.conf.clock) {
    const panel = html(`<div class="answer-review"><span role="status">${t("answerIs")}<strong></strong></span>
      <button class="btn btn-primary" data-continue>${t("continueQuiz")} →</button></div>`);
    panel.querySelector("strong").textContent = label;
    const next = panel.querySelector("button");
    next.addEventListener("click", advance, { once: true });
    APP.querySelector("#q-root").append(panel);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: "nearest" });
    return;
  }
  setTimeout(advance, ok ? (q.kind === "type" ? 1200 : 950) : (q.kind === "type" || q.explain ? 2400 : 1800));
}
function entTypeOf(q) {
  if (q.lmId) return "l";
  if (q.type === "bd-hq" || q.type === "bd-fact" || q.type === "bd-type" || q.map === "bd") return "d";
  if (q.type === "d-div" || q.type === "div-d" || q.type === "d-find" || q.map === "bd-d") return "z";
  return "c";
}
function bumpAndStars(p, q, ok) {
  const ansId = q.itemId || q.answerId;
  const entType = entTypeOf(q);
  bumpItem(p, entType, ansId, ok);
  const key = itemKey(entType, ansId);
  const skills = p.itemStats[key].skills ??= {};
  updateRecall(skills[q.type] ??= {a:0,ok:0}, ok);
  if (ok) {
    p.visits ??= {};
    p.visits[key] ??= Date.now();
  }
  addStars(p, entType, ansId, ok);
}
function applyFeedback(q, ok, pick, spot) {
  vibrate(ok ? 30 : 80);
  if (q.kind === "map") {
    const canvas = APP.querySelector("[data-mapcanvas]");
    if (canvas) {
      const md = makeMapModel(q.map);
      canvas._quizOpts = { interact: "none", target: q.answerId, picked: pick, ok, mode: "quiz", within: q.within };
      const ctl = canvas.closest(".map-wrap")?.querySelector(".map-ctl");
      if (ctl) ctl.classList.add("hidden");
      const redraw = () => drawMap(canvas, md, canvas._quizOpts);
      redraw();
      // glide to the answer (and the miss, if any) so the child sees where it is
      const box = md.bboxOf([q.answerId, pick].filter(Boolean));
      if (box && !q.within) {
        const cur = { ...getView(canvas, md) };
        const to = { ...viewFit(canvas, md, box, 0.6, md.kind === "world" ? 5 : 2.2) };
        canvas._view = cur;
        viewAnimateTo(canvas, md, to, redraw, 500);
      }
    }
  } else if (q.kind === "type") {
    const inp = APP.querySelector("[data-typeinp]");
    const ans = APP.querySelector("[data-typeans]");
    if (inp) { inp.disabled = true; inp.classList.add(ok ? "ok" : "bad"); }
    APP.querySelectorAll("[data-typeform] .btn").forEach((b) => { b.disabled = true; });
    if (ans) { ans.classList.remove("hidden"); ans.innerHTML = `${ok ? "✅" : "✏️"} <b>${q.answerLabel}</b>`; ans.classList.add(ok ? "ok" : "bad"); }
  } else {
    APP.querySelectorAll(".choice").forEach((btn) => {
      btn.classList.add("dis");
      const id = btn.getAttribute("data-choice");
      if (id === q.answerId) btn.classList.add("ok");
      else if (id === pick) btn.classList.add("bad");
    });
    if (q.explain) { const ex = html(`<p class="q-explain">${q.explain}</p>`).firstElementChild; APP.querySelector(".choices")?.after(ex); }
  }
  const rightLabel = answerText(q);
  if (ok) {
    toast("✅ " + t("correct"));
    speak(rightLabel, _lang);
  } else if (S.conf.clock) {
    toast("❌ " + t("wrong") + " → " + rightLabel);
  }
  return rightLabel;
}
function answerText(q) {
  return q.kind === "map"
    ? (q.map === "bd-d" ? (distIdx[q.answerId] ? dname(distIdx[q.answerId]) : q.answerId)
       : q.map === "bd" ? name(divIdx[q.answerId]) : cname(ctryIdx[q.answerId]))
    : q.kind === "type" ? q.answerLabel
    : (q.choices.find((c) => c.id === q.answerId) || { label: "" }).label;
}
function showNext(s) {
  if (s.idx >= s.conf.questions.length) finish();
  else MOUNT.session();
}
let _clockT = null;
function startClock(s) {
  s.clockLeft = 60;
  const st = document.createElement("div");
  st.className = "q-timer";
  st.textContent = "⏱ 60s";
  APP.insertBefore(st, APP.querySelector("#q-root") || APP.firstChild);
  clearInterval(_clockT);
  _clockT = setInterval(() => {
    s.clockLeft--;
    st.textContent = "⏱ " + s.clockLeft + "s";
    if (s.clockLeft <= 0) { clearInterval(_clockT); finish(); }
  }, 1000);
}
function finish() {
  clearInterval(_clockT);
  S.over = true;
  const s = S;
  const p = profile();
  const total = s.conf.clock ? s.answered : s.conf.questions.length;
  const pct = total ? Math.round((s.correct / total) * 100) : 0;
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
  // record best
  p.best = Math.max(p.best || 0, s.correct);
  // daily streak logic
  if (s.conf.daily) {
    const tk = todayKey();
    if (p.daily.last !== tk) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yk = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
      p.daily.streak = p.daily.last === yk ? (p.daily.streak || 0) + 1 : 1;
      p.daily.last = tk;
      if (p.daily.streak > 1) sfx("streak");
    }
  }
  const xpNow = getXP(p);
  const result = { pct, stars, correct: s.correct, total, wrong: s.wrong, replay: s.conf, right: s.right.slice(0, 12), daily: s.conf.daily, best: p.best || 0,
    xpFrom: s.startXP, xpTo: xpNow };
  const hasMapFind = s.right.some((q) => q.kind === "map");
  const hasFlag = s.right.some((q) => q.kind === "flag");
  if (hasFlag && pct === 100) p._flagMaster = true;
  if (hasMapFind && pct === 100) p._mapMaster = true;
  if (pct === 100 && total >= 10) p._best10 = true;
  const oldLv = levelForXP(s.startXP); // level before this session (stats were bumped per answer)
  save();
  if (stars >= 2) confetti();
  sfx("finish");
  const newBadges = checkBadges(p);
  if (newBadges.length) {
    setTimeout(() => {
      for (const b of newBadges) { sfx("badge"); toast(`${b.icon} ${b.en} — ${_lang === "bn" ? b.descBn : b.descEn}`); }
      confetti();
    }, 1400);
  }
  const newLv = getLevel(p);
  result.levelUp = newLv > oldLv ? newLv : 0;
  if (newLv > oldLv) {
    setTimeout(() => { sfx("levelUp"); toast(`⬆️ Level ${newLv}!`); confetti(); }, newBadges.length ? 2800 : 600);
  }
  if (total && result.wrong.length === total) speak(t("wrong"), _lang);
  p.lastPlayed = todayKey();
  if (s.conf.trip) {
    const { band, index } = s.conf.trip;
    p.expeditions ??= {};
    if (pct >= 50) p.expeditions[band] = Math.max(p.expeditions[band] || 0, index + 1);
    result.tripMessage = pct < 50
      ? (_lang === "bn" ? "পরের ধাপে যেতে অন্তত অর্ধেক উত্তর সঠিক হতে হবে।" : "Get half right to open the next stop.")
      : index === 2 ? (_lang === "bn" ? "তিনটি ধাপই শেষ!" : "All three stops complete!")
        : (_lang === "bn" ? "পরের ধাপ খুলেছে!" : "Next stop unlocked!");
  }
  if (s.conf.nodeId) { if (!p.journey) p.journey = {}; p.journey[s.conf.nodeId] = Math.max(p.journey[s.conf.nodeId] || 0, pct); result.nodeId = s.conf.nodeId; }
  save();
  pushProgress(false);
  replace("results", result);
}

/* ---------- results ---------- */
function itemChip(q) {
  // a small labelled chip for a question's answer item: flag for countries,
  // division colour swatch for BD, 🏛️ for landmarks
  const id = q.itemId || q.answerId;
  if (q.lmId && lmIdx[q.lmId]) return `<span class="chip">🏛️ ${lname(lmIdx[q.lmId])}</span>`;
  if (q.map === "bd" || q.type === "bd-hq" || q.type === "bd-type" || q.type === "bd-fact") {
    const d = divIdx[id]; return d ? `<span class="chip"><span class="sw" style="background:${DIV_PALETTE[d.id]}"></span>${name(d)}</span>` : "";
  }
  if (q.map === "bd-d" || q.type === "d-div" || q.type === "div-d" || q.type === "d-find") {
    const d = distIdx[id]; return d ? `<span class="chip"><span class="sw" style="background:${DIV_PALETTE[d.div]}"></span>${dname(d)}</span>` : "";
  }
  const c = ctryIdx[id];
  return c ? `<span class="chip"><img class="chip-flag" src="${flagUrl(c.flagCode)}" alt="">${cname(c)}</span>` : "";
}
function screenResults(params) {
  const r = params;
  const p = profile();
  const emoticon = r.stars >= 3 ? "🏆" : r.stars === 2 ? "🎉" : r.stars === 1 ? "🙂" : "💪";
  const msg = r.stars >= 3 ? t("results.great") : r.stars === 2 ? t("results.good") : r.pct >= 50 ? t("results.good") : t("results.keep");
  // XP bar: from the session's starting XP to now, within the *current* level's band
  const xpTo = r.xpTo != null ? r.xpTo : getXP(p);
  const xpFrom = r.xpFrom != null ? r.xpFrom : xpTo;
  const lv = levelForXP(xpTo);
  const lvStart = (lv - 1) * (lv - 1) * 50, lvEnd = lv * lv * 50;
  const pctFrom = Math.max(0, Math.round(((xpFrom - lvStart) / (lvEnd - lvStart)) * 100));
  const pctTo = Math.round(((xpTo - lvStart) / (lvEnd - lvStart)) * 100);
  const gained = Math.max(0, xpTo - xpFrom);
  const rightHTML = r.right && r.right.length ? `
    <div class="card learned">
      <h3>${t("learned")}</h3>
      <div class="chips">${r.right.map(itemChip).join("")}</div>
    </div>` : "";
  const wrongHTML = r.wrong.length ? `
    <div class="card" style="text-align:left">
      <h3>${t("wrongList")}</h3>
      <ul class="wrong-list" style="padding-left:0;margin-top:8px;list-style:none">${r.wrong.map((q) => {
        const answer = answerText(q);
        const lbl = q.lmId && q.type !== "lm-name" ? lname(lmIdx[q.lmId]) + " &rarr; " + answer : answer;
        const icon = q.lmId ? "🏛️ " : q.kind === "map" ? "📍 " : q.kind === "flag" ? `🏳️ ` : q.kind === "shape" ? "🧩 " : q.flagCode ? "❤️ " : "💬 ";
        return `<li style="margin:6px 0"><span class="qw">${q.prompt.replace(/^❓\s*/, "").slice(0, 70)}</span><br><span class="qa">✅ ${icon}${lbl}</span></li>`;
      }).join("")}</ul>
      <button class="btn btn-paper btn-small" data-action="retry-wrong" style="margin-top:10px">${t("tryAgainBtn")}</button>
    </div>` : "";
  const shareBtn = navigator.share ? `<button class="btn btn-paper share-btn" data-action="share-res">📤 ${t("share")}</button>` : "";
  const retryAction = r.daily ? "retry-daily" : "retry-session";
  return html(`
    <div class="results">
      <div class="big pop">${mascot(r.stars >= 3 ? "wow" : r.stars >= 1 ? "happy" : "sad", 120)}</div>
      <div class="stars-big">${[0, 1, 2].map((i) => `<span class="${i < r.stars ? "on" : ""}" style="animation-delay:${.25 + i * .22}s">${i < r.stars ? "★" : "☆"}</span>`).join("")}</div>
      <div class="score">${msg}</div>
      <div class="score-num">${r.correct}<span>/${r.total}</span> · ${r.pct}%</div>
      ${r.levelUp ? `<div class="levelup">⬆️ ${tvar("levelUpTitle", { n: r.levelUp })}</div>` : ""}
      <div class="xp-card">
        <div class="xp-row"><span class="lv-pill">${t("level")} ${lv}</span><span class="xp-bar" data-xp-from="${pctFrom}" data-xp-to="${pctTo}"><i style="width:${pctFrom}%"></i></span><small class="xp-gain">${gained ? tvar("xpGained", { n: gained }) : ""}</small></div>
      </div>
      ${r.daily ? `<div class="streak-pill">🔥 ${p.daily.streak} ${t("streakFlame")}</div>` : ""}
      ${r.tripMessage ? `<p class="trip-message">${r.tripMessage}</p>` : ""}
      ${passportLink(p)}
      ${rightHTML}
      ${wrongHTML}
      <div class="btn-row" style="margin-top:16px">
        ${r.replay?.mission != null ? `<button class="btn btn-sun" data-route-return>${r.pct>=50 ? passportText("Continue journey","যাত্রা চালিয়ে যাও") : t("navJourney")} →</button>` : r.nodeId ? `<button class="btn btn-sun" data-nav="journey">🗺️ ${t("navJourney")}</button>` : ""}
        <button class="btn btn-primary" data-action="${retryAction}">🔁 ${t("again")}</button>
        <button class="btn btn-paper" data-nav="home">🏠 ${r.tripMessage && r.pct >= 50 ? (_lang === "bn" ? "অভিযানে ফিরি" : "Back to adventure") : t("home")}</button>
        ${shareBtn}
      </div>
    </div>`);
}
MOUNT.results = (params) => {
  const resume = APP.querySelector("[data-route-return]");
  if (resume) resume.onclick = () => {
    const chapter = params.replay.mission;
    const {stops} = chapterRoute(profile(), {chapter});
    const index = stops.findIndex(n=>n.id===params.nodeId);
    const next = stops.slice(index+1).concat(stops.slice(0,index)).find(n=>!nodeStars(profile(),n.id));
    const dest = params.pct < 50 ? {chapter,stop:params.nodeId} : next ? {chapter,stop:next.id} : {chapter:(chapter+1)%3};
    stack.pop();
    replace("journey",dest);
  };
  // animate the XP bar from where the session started to where it ended
  const bar = APP.querySelector(".xp-bar[data-xp-to]");
  if (bar) requestAnimationFrame(() => setTimeout(() => { bar.firstElementChild.style.width = bar.getAttribute("data-xp-to") + "%"; }, 600));
  function retry(conf) {
    stack.pop(); // replace the result instead of stacking old rounds
    startSession(conf);
  }
  bindAction(APP, "retry-session", () => retry(params.replay));
  bindAction(APP, "retry-daily", () => retry(params.replay));
  bindAction(APP, "retry-wrong", () => {
    retry({ title: t("tryAgainBtn"), questions: params.wrong, clock: false, daily: false });
  });
  bindAction(APP, "share-res", async (e, btn) => {
    try { await navigator.share({ title: "Geo Buddy", text: `${params.correct}/${params.total} (${params.pct}%)` }); }
    catch {}
  });
};

/* ================= map model + canvas =================
   One model per map kind (bd / bd-d / world): Path2D per region, a bounding
   box per region (parsed once from the path string) and a hit test in
   logical coordinates. Every canvas carries its own view {k, tx, ty}
   (screen = logical * k + t, in CSS px of the logical canvas), so a redraw
   after an answer keeps whatever the child zoomed to. */
let MODEL_CACHE = {};
function pathBBox(d) {
  const n = d.match(/-?\d+(?:\.\d+)?/g);
  if (!n) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) {
    const x = +n[i], y = +n[i + 1];
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return [x0, y0, x1, y1];
}
/* bbox of the largest ring only — France without French Guiana, the US
   without Alaska/Hawaii — so framing and labels follow the mainland */
function pathMainBBox(d) {
  let best = null, bestA = -1;
  for (const ring of d.split(/(?=M)/)) {
    const b = pathBBox(ring);
    if (!b) continue;
    const a = (b[2] - b[0]) * (b[3] - b[1]);
    if (a > bestA) { bestA = a; best = b; }
  }
  return best;
}
function makeMapModel(kind) {
  if (MODEL_CACHE[kind]) return MODEL_CACHE[kind];
  const src = kind === "bd" ? BD_MAP : kind === "bd-d" ? BD_MAP_D : WORLD_MAP;
  const W = kind === "bd" || kind === "bd-d" ? 640 : 900;
  // the world paths are baked into 900×460; give them water above and below so
  // the viewport is taller on a phone (oy = content offset inside the canvas)
  const H = kind === "bd" || kind === "bd-d" ? 840 : 640;
  const oy = kind === "world" ? (640 - 460) / 2 : 0;
  const shift = (b) => b && [b[0], b[1] + oy, b[2], b[3] + oy];
  const divBase = { "Barishal": "barishal", "Chattogram": "chattogram", "Dhaka": "dhaka", "Khulna": "khulna", "Rajshahi": "rajshahi", "Rangpur": "rangpur", "Sylhet": "sylhet", "Mymensingh": "mymensingh" };
  const toId = (k) => (kind === "bd" ? (divBase[k] || k) : kind === "bd-d" ? k : dbMapsKeyToId(k));
  const entries = Object.entries(src).map(([k, d]) => {
    let path;
    try { path = new Path2D(d); } catch { path = null; }
    return { key: k, id: toId(k), d, path, bbox: shift(pathBBox(d)), main: shift(pathMainBBox(d) || pathBBox(d)) };
  }).filter((x) => x.path && x.bbox);
  const byId = {};
  for (const en of entries) byId[String(en.id)] = en;
  const model = { kind, W, H, oy, entries, byId, toId, kMax: kind === "world" ? 14 : 6 };
  model.scratch = document.createElement("canvas").getContext("2d"); // identity CTM: logical coords
  // a small country shows a marker dot until zoomed in enough to tap its shape;
  // `dotR` is the dot radius in logical px at zoom k (≈ 9 CSS px on a 360-px phone)
  model.dots = kind === "world" ? Object.entries(WORLD_DOTS).map(([k, pos]) => ({ key: k, id: toId(k), x: pos[0], y: pos[1] + oy })).filter((d) => byId[String(d.id)]) : [];
  // sizes are judged in CSS px on screen: css = cssScale * k * logical
  model.dotR = (k, css = 1) => 3.5 / (css * k);
  model.showsDot = (en, k, css = 1) => css * k * Math.min(en.main[2] - en.main[0], en.main[3] - en.main[1]) < 4;
  model.hit = (x, y, k = 1, css = 1) => {
    for (const d of model.dots) {
      const en = model.byId[String(d.id)];
      if (!model.showsDot(en, k, css)) continue;
      const r = model.dotR(k, css) * 2.5; // a finger is wider than the dot
      if ((x - d.x) * (x - d.x) + (y - d.y) * (y - d.y) <= r * r) return d.id;
    }
    for (let i = model.entries.length - 1; i >= 0; i--) {
      const en = model.entries[i];
      const b = en.bbox;
      if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) continue;
      try { if (model.scratch.isPointInPath(en.path, x, y - oy)) return en.id; } catch {}
    }
    return null;
  };
  model.bboxOf = (ids) => { // union of mainland boxes
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const id of ids) {
      const en = model.byId[String(id)];
      if (!en) continue;
      const b = en.main;
      if (b[0] < x0) x0 = b[0]; if (b[1] < y0) y0 = b[1]; if (b[2] > x1) x1 = b[2]; if (b[3] > y1) y1 = b[3];
    }
    return x0 === Infinity ? null : [x0, y0, x1, y1];
  };
  MODEL_CACHE[kind] = model;
  return model;
}
function dbMapsKeyToId(k) {
  // world map keys are iso numeric strings; some padded ("100"). find country
  for (const c of CTRY) if (c.id === k || c.id.replace(/^0+/, "") === k.replace(/^0+/, "")) return c.id;
  return k;
}

/* ---------- view (pan / zoom) ---------- */
function getView(canvas, md) {
  if (!canvas._view) canvas._view = { k: 1, tx: 0, ty: 0 };
  return clampView(canvas._view, md);
}
function clampView(v, md) {
  v.k = Math.max(1, Math.min(md.kMax, v.k));
  // never show empty space beyond the map edge
  v.tx = Math.min(0, Math.max(md.W - md.W * v.k, v.tx));
  v.ty = Math.min(0, Math.max(md.H - md.H * v.k, v.ty));
  return v;
}
function viewReset(canvas, md) { canvas._view = { k: 1, tx: 0, ty: 0 }; return canvas._view; }
/* zoom so `bbox` (logical) fills the canvas with `pad` (fraction) of breathing room */
function viewFit(canvas, md, bbox, pad = 0.25, kCap) {
  if (!bbox) return viewReset(canvas, md);
  const bw = Math.max(1, bbox[2] - bbox[0]), bh = Math.max(1, bbox[3] - bbox[1]);
  let k = Math.min(md.W / (bw * (1 + pad * 2)), md.H / (bh * (1 + pad * 2)));
  k = Math.max(1, Math.min(kCap || md.kMax, k));
  const cx = (bbox[0] + bbox[2]) / 2, cy = (bbox[1] + bbox[3]) / 2;
  canvas._view = clampView({ k, tx: md.W / 2 - cx * k, ty: md.H / 2 - cy * k }, md);
  return canvas._view;
}
/* zoom by factor `f` keeping logical point under (sx, sy) fixed; sx/sy in logical-canvas CSS px */
function viewZoomAt(canvas, md, f, sx, sy) {
  const v = getView(canvas, md);
  const k2 = Math.max(1, Math.min(md.kMax, v.k * f));
  const lx = (sx - v.tx) / v.k, ly = (sy - v.ty) / v.k;
  v.k = k2; v.tx = sx - lx * k2; v.ty = sy - ly * k2;
  return clampView(v, md);
}
/* smooth glide of the view to `target`, redrawing via `draw()` each frame */
function viewAnimateTo(canvas, md, target, draw, ms = 420) {
  const from = { ...getView(canvas, md) };
  const to = clampView({ ...target }, md);
  const t0 = performance.now();
  cancelAnimationFrame(canvas._anim);
  const step = (now) => {
    const u = Math.min(1, (now - t0) / ms);
    const e = 1 - Math.pow(1 - u, 3);
    canvas._view = { k: from.k + (to.k - from.k) * e, tx: from.tx + (to.tx - from.tx) * e, ty: from.ty + (to.ty - from.ty) * e };
    draw();
    if (u < 1) canvas._anim = requestAnimationFrame(step);
  };
  canvas._anim = requestAnimationFrame(step);
}
/* client event -> logical-canvas CSS px (before the view), then -> map logical coords */
function evToScreen(canvas, md, e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (md.W / r.width), y: (e.clientY - r.top) * (md.H / r.height) };
}
function evToCanvas(canvas, md, e) {
  const s = evToScreen(canvas, md, e);
  const v = getView(canvas, md);
  return { x: (s.x - v.tx) / v.k, y: (s.y - v.ty) / v.k };
}
/* Pointer gestures for a map canvas: tap (no drag), drag-pan, pinch, wheel,
   double-tap zoom and the +/−/⟲ buttons inside the same .map-wrap.
   `on.tap(id, pt)`, `on.hover(id)` (mouse only), `on.redraw()`. */
function attachMapGestures(canvas, md, on) {
  const ptrs = new Map();
  let dragging = false, moved = false, lastTap = 0, pinch0 = null;
  const redraw = () => on.redraw();
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, evToScreen(canvas, md, e));
    moved = false; dragging = true;
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), k: getView(canvas, md).k, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) {
      if (e.pointerType === "mouse" && on.hover) { const p = evToCanvas(canvas, md, e); on.hover(md.hit(p.x, p.y, getView(canvas, md).k, (canvas.clientWidth || md.W) / md.W)); }
      return;
    }
    const prev = ptrs.get(e.pointerId);
    const cur = evToScreen(canvas, md, e);
    ptrs.set(e.pointerId, cur);
    const v = getView(canvas, md);
    if (ptrs.size === 2 && pinch0) {
      const [a, b] = [...ptrs.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const f = (pinch0.k * (d / pinch0.d)) / v.k;
      const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
      viewZoomAt(canvas, md, f, cx, cy);
      v.tx += cx - pinch0.cx; v.ty += cy - pinch0.cy; pinch0.cx = cx; pinch0.cy = cy;
      clampView(v, md); moved = true; redraw();
      return;
    }
    const dx = cur.x - prev.x, dy = cur.y - prev.y;
    if (!moved && Math.hypot(dx, dy) * (canvas.clientWidth / md.W) < 6) return; // tap tolerance in CSS px
    moved = true;
    if (v.k > 1) { v.tx += dx; v.ty += dy; clampView(v, md); redraw(); }
  });
  const end = (e) => {
    if (!ptrs.has(e.pointerId)) return;
    const pt = ptrs.get(e.pointerId);
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch0 = null;
    if (ptrs.size) return;
    dragging = false;
    if (moved) return;
    const now = performance.now();
    if (now - lastTap < 320) { // double tap: zoom in around the point
      lastTap = 0;
      const v = getView(canvas, md);
      const target = { ...viewZoomAt(canvas, md, v.k >= md.kMax ? 1 / v.k : 2.2, pt.x, pt.y) };
      canvas._view = { ...v };
      viewAnimateTo(canvas, md, target, redraw);
      return;
    }
    lastTap = now;
    if (on.tap) { const v = getView(canvas, md); on.tap(md.hit((pt.x - v.tx) / v.k, (pt.y - v.ty) / v.k, v.k, (canvas.clientWidth || md.W) / md.W), pt); }
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", (e) => { if (!ptrs.size && on.hover && e.pointerType === "mouse") on.hover(null); });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    const s = evToScreen(canvas, md, e);
    viewZoomAt(canvas, md, e.deltaY < 0 ? 1.18 : 1 / 1.18, s.x, s.y);
    redraw();
  }, { passive: false });
  const wrap = canvas.closest(".map-wrap");
  if (wrap) {
    wrap.querySelectorAll("[data-mapctl]").forEach((b) => b.addEventListener("click", () => {
      const what = b.getAttribute("data-mapctl");
      const v = getView(canvas, md);
      const from = { ...v };
      const to = what === "reset" ? { k: 1, tx: 0, ty: 0 } : { ...viewZoomAt(canvas, md, what === "in" ? 1.6 : 1 / 1.6, md.W / 2, md.H / 2) };
      canvas._view = from;
      viewAnimateTo(canvas, md, to, redraw, 260);
    }));
  }
}
function mapControlsHTML() {
  return `<div class="map-ctl">
    <button type="button" data-mapctl="in" aria-label="${_lang === "bn" ? "বড় করো" : "Zoom in"}">+</button>
    <button type="button" data-mapctl="out" aria-label="${_lang === "bn" ? "ছোট করো" : "Zoom out"}">−</button>
    <button type="button" data-mapctl="reset" aria-label="${_lang === "bn" ? "প্রথম অবস্থায় ফেরাও" : "Reset"}">⟲</button>
  </div>`;
}

/* ---------- colours ---------- */
const DIV_PALETTE = {
  barishal: "#E9C46A", chattogram: "#F49B1F", dhaka: "#2FA56A",
  khulna: "#2C6E8A", mymensingh: "#8D6E63", rajshahi: "#6A5ACD",
  rangpur: "#C0392B", sylhet: "#189AB4",
};
const WATER = "#D7E8F1", WATER_DARK = "#0E2230";
const mapInk = () => (isDark() ? { text: "#F1EEE4", halo: "rgba(15,29,24,.85)", stroke: "#0F1D18", reveal: "#F1EEE4", revealBad: "#FF8A80" }
  : { text: "#0E3B2E", halo: "rgba(255,255,255,.85)", stroke: "#FFFFFF", reveal: "#15553F", revealBad: "#C0392B" });
function colorForBD(id, kind) {
  if (kind === "bd-d") {
    const d = distIdx[id];
    const base = DIV_PALETTE[d && d.div] || "#DCEFD6";
    const i = Math.abs(hashStr(id)) % 5;
    return tint(base, 1 - i * 0.10);
  }
  return DIV_PALETTE[String(id).toLowerCase()] || "#DCEFD6";
}
function hashStr(s) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return h; }
function tint(hex, light) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  const nr = Math.round(r + (255 - r) * (1 - light));
  const ng = Math.round(g + (255 - g) * (1 - light));
  const nb = Math.round(b + (255 - b) * (1 - light));
  return `#${nr.toString(16).padStart(2, "0")}${ng.toString(16).padStart(2, "0")}${nb.toString(16).padStart(2, "0")}`;
}
function normalFill(md, id, opts) {
  if (outside(opts.within, id)) return isDark() ? "#22332C" : "#E8E8D5";
  const isT = String(id) === String(opts.target);
  if (opts.ok && isT) return "#2FA56A";
  if (opts.picked && String(id) === String(opts.picked) && !opts.ok) return "#F49B1F";
  if (!opts.ok && opts.picked && isT) return "#7FD19F"; // reveal the right answer after a miss
  if (md.kind === "bd" || md.kind === "bd-d") return colorForBD(id, md.kind);
  const c = ctryIdx[id];
  if (isDark()) return c ? (c.area > 200000 ? "#4E8C63" : c.area > 20000 ? "#5E9B6E" : "#6FA97C") : "#55645A";
  return c ? (c.area > 200000 ? "#9CCF9D" : c.area > 20000 ? "#BFD9A8" : "#D8E6C2") : "#E8E8D5";
}

/* ---------- drawing ---------- */
function drawMap(canvas, md, opts = {}) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (canvas.width !== md.W * dpr) { canvas.width = md.W * dpr; canvas.height = md.H * dpr; }
  const v = getView(canvas, md);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = isDark() ? WATER_DARK : WATER;
  ctx.fillRect(0, 0, md.W, md.H);
  ctx.setTransform(dpr * v.k, 0, 0, dpr * v.k, dpr * v.tx, dpr * (v.ty + md.oy * v.k));
  const interact = opts.interact !== "none";
  const ink = mapInk();
  ctx.lineJoin = "round";
  if (md.kind === "world") drawAtlasUnder(ctx, md, v);
  for (const en of md.entries) {
    const id = en.id;
    const isTarget = String(id) === String(opts.target);
    const isPicked = String(id) === String(opts.picked);
    const isHover = opts.hover != null && String(id) === String(opts.hover);
    ctx.fillStyle = isHover && opts.mode === "atlas" ? "#ffab35"
      : opts.riverLayer ? (isDark() ? "#386452" : "#c6dfb7") : normalFill(md, id, opts);
    ctx.fill(en.path);
    if (isHover) { ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fill(en.path); }
    ctx.strokeStyle = ink.stroke;
    ctx.lineWidth = (md.kind === "world" ? 0.7 : 0.9) / v.k;
    ctx.stroke(en.path);
    if ((isTarget && !interact) || isHover) {
      ctx.strokeStyle = isPicked && !opts.ok ? "#F49B1F" : (isDark() ? "#F1EEE4" : "#0E3B2E");
      ctx.lineWidth = 3 / v.k;
      ctx.stroke(en.path);
    }
  }
  if (md.kind === "world") drawAtlasOver(ctx, canvas, md, v, opts);
  else drawBDRivers(ctx, canvas, md, v, opts);
  if (opts.labels !== false) drawLabels(ctx, canvas, md, v, opts);
}
/* atlas layers — the globe outline and a faint 30° graticule sit under the land */
const ATLAS = { grat: "rgba(14,59,46,.10)", gratDark: "rgba(241,238,228,.10)", edge: "rgba(14,59,46,.35)", edgeDark: "rgba(241,238,228,.35)",
  river: "#6FB7DA", riverDark: "#3E7EA0", dot: "#F49B1F", dotDark: "#FFB74D", sea: "rgba(14,59,46,.55)", seaDark: "rgba(241,238,228,.55)" };
let ATLAS_PATHS = null;
function atlasPaths() {
  if (ATLAS_PATHS) return ATLAS_PATHS;
  const P = (d) => { try { return d ? new Path2D(d) : null; } catch { return null; } };
  ATLAS_PATHS = { sphere: P(WORLD_SPHERE), grat: P(WORLD_GRAT), rivers: WORLD_RIVERS.map((r) => P(r.d)).filter(Boolean), lakes: WORLD_LAKES.map((l) => P(l.d)).filter(Boolean) };
  return ATLAS_PATHS;
}
function drawAtlasUnder(ctx, md, v) {
  const a = atlasPaths();
  const dark = isDark();
  if (a.sphere) {
    ctx.fillStyle = dark ? "#123246" : "#CFE4F0";
    ctx.fill(a.sphere);
  }
  if (a.grat) {
    ctx.strokeStyle = dark ? ATLAS.gratDark : ATLAS.grat;
    ctx.lineWidth = 0.8 / v.k;
    ctx.stroke(a.grat);
  }
}
function drawAtlasOver(ctx, canvas, md, v, opts) {
  const a = atlasPaths();
  const dark = isDark();
  // lakes are water, rivers thin lines; both get a little bolder as you zoom in
  ctx.fillStyle = dark ? "#123246" : "#CFE4F0";
  for (const l of a.lakes) ctx.fill(l);
  ctx.strokeStyle = dark ? ATLAS.riverDark : ATLAS.river;
  ctx.lineWidth = Math.min(1.2, 0.5 + v.k * 0.12) / v.k;
  ctx.lineCap = "round";
  for (const r of a.rivers) ctx.stroke(r);
  if (a.sphere) { ctx.strokeStyle = dark ? ATLAS.edgeDark : ATLAS.edge; ctx.lineWidth = 1.2 / v.k; ctx.stroke(a.sphere); }
  if (opts.quiet) return;
  // marker dots for countries still too small to tap at this zoom
  const cssScale = (canvas.clientWidth || md.W) / md.W;
  const r = md.dotR(v.k, cssScale);
  for (const d of md.dots) {
    const en = md.byId[String(d.id)];
    if (!en || !md.showsDot(en, v.k, cssScale)) continue;
    const isT = String(d.id) === String(opts.target), isP = String(d.id) === String(opts.picked);
    const selectedDot = opts.mode === "atlas" && d.id === opts.hover;
    ctx.beginPath(); ctx.arc(d.x, d.y - md.oy, selectedDot ? 2*r : r, 0, Math.PI * 2);
    ctx.fillStyle = opts.ok && isT ? "#2FA56A" : isP && !opts.ok ? "#F49B1F" : (!opts.ok && opts.picked && isT) ? "#7FD19F" : (dark ? ATLAS.dotDark : ATLAS.dot);
    if (selectedDot) ctx.fillStyle = "#ba3921";
    ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
    ctx.lineWidth = 1 / (cssScale * v.k); ctx.strokeStyle = dark ? "#0F1D18" : "#FFFFFF"; ctx.stroke();
  }
  // ocean / sea / continent names — atlas typography. Oceans always (until
  // zoomed right in), seas once there is room, continents only at the overview
  const px = (n) => n / (cssScale * v.k);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  if (opts.mode === "atlas") return;
  for (const tx of WORLD_TEXT) {
    if (tx.kind === "continent" && v.k > 1.8) continue;
    if (tx.kind === "sea" && (v.k < 2 || v.k > 7)) continue;
    if (tx.kind === "ocean" && v.k > 5) continue;
    const label = _lang === "bn" ? tx.bn : tx.en;
    if (tx.kind === "continent") { ctx.font = `800 ${px(11)}px 'Noto Sans Bengali', sans-serif`; ctx.fillStyle = dark ? "rgba(241,238,228,.16)" : "rgba(14,59,46,.14)"; }
    else { ctx.font = `italic 600 ${px(tx.kind === "ocean" ? 10 : 9)}px 'Noto Sans Bengali', sans-serif`; ctx.fillStyle = dark ? ATLAS.seaDark : ATLAS.sea; }
    ctx.fillText(label, tx.x, tx.y);
  }
}
/* rivers on the Bangladesh maps: thin blue lines, the three great rivers named
   at the overview, the rest once zoomed in. Never drawn under a quiz answer. */
let BD_RIVER_PATHS = null;
function drawBDRivers(ctx, canvas, md, v, opts) {
  if (!BD_RIVERS.length) return;
  if (!BD_RIVER_PATHS) BD_RIVER_PATHS = BD_RIVERS.map((r) => { try { return new Path2D(r.d); } catch { return null; } });
  const dark = isDark();
  ctx.strokeStyle = dark ? "#8ED0F5" : "#2F7FB8";
  ctx.lineWidth = Math.min(3.4, 2 + v.k * 0.3) / v.k;
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.globalAlpha = 0.9;
  BD_RIVER_PATHS.forEach((pth) => { if (pth) ctx.stroke(pth); });
  ctx.globalAlpha = 1;
  if (opts.mode === "atlas" || opts.quiet || (opts.interact === "none" && opts.target != null)) return; // reveal state: keep it clean
  const cssScale = (canvas.clientWidth || md.W) / md.W;
  const px = (n) => n / (cssScale * v.k);
  const big = new Set(["Padma", "Jamuna", "Meghna"]);
  ctx.font = `italic 600 ${px(10)}px 'Noto Sans Bengali', sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (const r of BD_RIVERS) {
    if (!big.has(r.en) && v.k < 1.6) continue;
    const label = _lang === "bn" ? r.bn : r.en;
    ctx.lineWidth = px(3); ctx.strokeStyle = dark ? "rgba(15,29,24,.8)" : "rgba(255,255,255,.85)";
    ctx.strokeText(label, r.lx, r.ly - px(7));
    ctx.fillStyle = dark ? "#8CC4E8" : "#1F5F8B";
    ctx.fillText(label, r.lx, r.ly - px(7));
  }
}
/* Labels are sized in on-screen CSS px (not map units) so they stay readable
   at every zoom, and placed greedily biggest-first so none overlap; zooming
   in makes room for more. The quiz target is never labelled. */
function drawLabels(ctx, canvas, md, v, opts) {
  const cssScale = (canvas.clientWidth || md.W) / md.W; // logical px -> CSS px
  const px = (n) => n / (cssScale * v.k);                 // CSS px -> map units at this zoom
  const labels = md.kind === "bd" ? BD_LABELS : md.kind === "bd-d" ? BD_LABELS_D : WORLD_LABELS;
  const nameOf = (id) => md.kind === "bd" ? (divIdx[id] ? name(divIdx[id]) : id)
    : md.kind === "bd-d" ? (distIdx[id] ? dname(distIdx[id]) : id)
    : (ctryIdx[id] ? cname(ctryIdx[id]) : "");
  const size = md.kind === "bd" ? 13 : md.kind === "bd-d" ? 10 : 11;
  const ink = mapInk();
  const cands = [];
  for (const [k, pos] of Object.entries(labels)) {
    const en = md.entries.find((e) => e.key === k) || md.byId[String(md.toId(k))];
    if (!en) continue;
    const id = en.id;
    if (outside(opts.within, id)) continue;
    if (opts.interact !== "none" && String(id) === String(opts.target)) continue;
    const txt = nameOf(id);
    if (!txt) continue;
    const b = en.main; // canvas space (already includes md.oy)
    // visible part only
    const sx0 = b[0] * v.k + v.tx, sx1 = b[2] * v.k + v.tx, sy0 = b[1] * v.k + v.ty, sy1 = b[3] * v.k + v.ty;
    if (sx1 < 0 || sx0 > md.W || sy1 < 0 || sy0 > md.H) continue;
    const wCss = (b[2] - b[0]) * v.k * cssScale;
    cands.push({ id, txt, x: pos[0], y: pos[1], area: (b[2] - b[0]) * (b[3] - b[1]), wCss });
  }
  cands.sort((a, b) => b.area - a.area);
  ctx.font = `700 ${px(size)}px 'Noto Sans Bengali', sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // reserve the on-canvas UI (zoom buttons bottom-right, hint pill bottom-left)
  // so labels never sit under them, whatever the zoom
  const toPath = (sx, sy) => [(sx - v.tx) / v.k, (sy - v.ty) / v.k - md.oy];
  const cssW = canvas.clientWidth || md.W, cssH = canvas.clientHeight || (md.H * cssScale);
  const S = (n) => n / cssScale; // CSS px -> logical canvas px
  const ctlTL = toPath(md.W - S(56), md.H - S(140)), ctlBR = toPath(md.W, md.H);
  const hintTL = toPath(0, md.H - S(44)), hintBR = toPath(S(Math.min(cssW * 0.7, 260)), md.H);
  const placed = [[ctlTL[0], ctlTL[1], ctlBR[0], ctlBR[1]], [hintTL[0], hintTL[1], hintBR[0], hintBR[1]]];
  if (opts.mode === "atlas") placed.length = 0;
  const minLand = md.kind === "world" ? 26 : (opts.mode === "atlas" && md.kind === "bd-d" ? 42 : 0); // CSS px of land needed before a country gets a label
  // keep a label inside the visible canvas ("apai Nawabganj" used to be cut at the edge)
  const [visL, visT] = toPath(0, 0), [visR, visB] = toPath(md.W, md.H);
  for (const c of cands) {
    if (c.wCss < minLand && String(opts.hover) !== String(c.id)) continue;
    const w = ctx.measureText(c.txt).width, h = px(size) * 1.25;
    if (md.kind !== "world") c.x = Math.min(Math.max(c.x, visL + w / 2 + px(4)), visR - w / 2 - px(4));
    if (opts.mode === "atlas" && (c.x-w/2 < visL || c.x+w/2 > visR || c.y-h/2 < visT || c.y+h/2 > visB)) continue;
    let r = [c.x - w / 2 - px(3), c.y - h / 2, c.x + w / 2 + px(3), c.y + h / 2];
    const hits = (rr) => placed.some((p) => rr[0] < p[2] && rr[2] > p[0] && rr[1] < p[3] && rr[3] > p[1]);
    if (hits(r)) {
      let ok = false;
      for (const dy of [h * 1.1, -h * 1.1, h * 2.2]) { const rr = [r[0], r[1] + dy, r[2], r[3] + dy]; if (!hits(rr)) { r = rr; c.y += dy; ok = true; break; } }
      if (!ok) continue;
    }
    placed.push(r);
    ctx.lineWidth = px(3); ctx.strokeStyle = ink.halo; ctx.lineJoin = "round";
    ctx.strokeText(c.txt, c.x, c.y);
    ctx.fillStyle = ink.text;
    ctx.fillText(c.txt, c.x, c.y);
  }
  // revealed answer after a quiz: label it big
  if (opts.interact === "none" && opts.target != null) {
    const en = md.byId[String(opts.target)];
    const pos = en && (labels[en.key] || [(en.main[0] + en.main[2]) / 2, (en.main[1] + en.main[3]) / 2 - md.oy]);
    if (pos) {
      ctx.font = `800 ${px(size + 4)}px 'Noto Sans Bengali', sans-serif`;
      ctx.lineWidth = px(4); ctx.strokeStyle = ink.halo;
      ctx.strokeText(nameOf(en.id), pos[0], pos[1] - px(size + 6));
      ctx.fillStyle = opts.ok ? ink.reveal : ink.revealBad;
      ctx.fillText(nameOf(en.id), pos[0], pos[1] - px(size + 6));
    }
  }
}
function findWorldKey(id) {
  const want = String(id).replace(/^0+/, "");
  for (const k of Object.keys(WORLD_MAP)) if (k.replace(/^0+/, "") === want) return k;
  return id;
}
/* framing for a find-on-map question: the region around the answer (sub-region
   for small countries), so a phone screen can actually hit the target */
function quizFrameBBox(md, answerId) {
  if (md.kind !== "world") return null;
  const c = ctryIdx[answerId];
  if (!c) return null;
  const useSub = c.area < 150000 && c.subRegion;
  const peers = CTRY.filter((x) => useSub ? x.subRegion === c.subRegion : x.region === c.region).map((x) => x.id);
  const box = md.bboxOf(peers);
  if (!box) return null;
  // always include the answer itself even if its peers' box somehow misses it
  const me = md.bboxOf([answerId]);
  if (me) { box[0] = Math.min(box[0], me[0]); box[1] = Math.min(box[1], me[1]); box[2] = Math.max(box[2], me[2]); box[3] = Math.max(box[3], me[3]); }
  return box;
}

/* ---------- map explorer screen ---------- */
const atlasRows = catalogue(GEO, BD_RIVERS, WORLD_TEXT);
const atlasByKey = new Map(atlasRows.map(row => [row.key, row]));
const atlasTitle = row => _lang === "bn" ? row.item.bn : row.item.en;
const atlasLayer = row => layers[row.scope][row.layer][_lang === "bn" ? 1 : 0];
function mapState(params) {
  const scope = params.kind === "world" ? "world" : "bd";
  const level = Object.hasOwn(layers[scope], params.level) ? params.level : Object.keys(layers[scope])[0];
  return { scope, level, kind: scope === "world" ? "world" : level === "dist" ? "bd-d" : "bd" };
}

function screenMap(params = {}) {
  const { scope, level, kind } = mapState(params);
  const bn = _lang === "bn";
  const prompt = bn ? "স্থান, রাজধানী বা নদী খুঁজো" : "Search places, capitals or rivers";
  const md = makeMapModel(kind);
  return html(`<section class="atlas">
    <div class="atlas-search">
      <input type="search" autocomplete="off" id="atlas-query" placeholder="${prompt}" aria-label="${prompt}" aria-controls="atlas-hits">
      <div id="atlas-hits" hidden></div>
    </div>
    <div class="atlas-tabs">
      ${["bd","world"].map(k => `<button data-action="map-kind" data-kind="${k}" aria-pressed="${scope === k}">${k === "bd" ? '<img alt="" src="' + flagUrl("bd") + '"> ' + t("sectionBD") : "🌏 " + t("sectionWorld")}</button>`).join("")}
    </div>
    <div class="atlas-layers">${Object.entries(layers[scope]).map(([key, title]) => `<button data-action="map-level" data-level="${key}" aria-pressed="${level === key}">${title[bn ? 1 : 0]}</button>`).join("")}</div>
    <div class="atlas-board">
      <div class="map-wrap">
        <canvas class="map-canvas" data-mapcanvas="1" width="${md.W}" height="${md.H}" aria-label="${layers[scope][level][bn ? 1 : 0]}"></canvas>
        ${mapControlsHTML()}
        <button class="atlas-expand" aria-label="${bn ? "বড় মানচিত্র" : "Expand map"}" aria-pressed="false">⛶</button>
      </div>
      <section id="mapinfo" aria-live="polite"></section>
    </div>
    ${scope === "bd" && !["river","l"].includes(level) ? `<div class="map-legend">${DIVS.map(d => `<span><span class="sw" style="background:${DIV_PALETTE[d.id]}"></span>${name(d)}</span>`).join("")}</div>` : ""}
    <div class="atlas-index"></div>
  </section>`);
}

// Positions are stored in path space. Apply the model's vertical padding only
// when translating a position into a viewport coordinate.
function drawAtlasPins(canvas, md, rows, selected, question) {
  const v = getView(canvas, md), ctx = canvas.getContext("2d");
  const unit = md.W / (canvas.clientWidth || md.W) / v.k;
  const pins = [];
  const physical = rows[0]?.type !== "l";
  ctx.save();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
  const ordered = selected ? [selected, ...rows.filter(r => r !== selected)] : rows;
  const boxes = [];
  for (const row of ordered) {
    const [x,y] = row.point;
    const sx = x*v.k+v.tx, sy = (y+md.oy)*v.k+v.ty;
    if (sx < 0 || sy < 0 || sx > md.W || sy > md.H) continue;
    if (question && selected !== row) continue;
    if (pins.some(p => Math.hypot(x-p.x,y-p.y) < (physical ? 15 : 25)*unit)) continue;
    const active = selected === row;
    const color = active ? "#b2321f" : physical ? "#105577" : "#105642";
    if (active && row.type === "river") {
      ctx.lineWidth = 4*unit; ctx.strokeStyle = "#0063b0"; ctx.stroke(new Path2D(row.item.d));
    }
    const radius = (active ? 11 : physical ? 6 : 8)*unit;
    ctx.beginPath(); ctx.arc(x,y,radius,0,2*Math.PI);
    ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = unit*2; ctx.strokeStyle="#fff"; ctx.stroke();
    ctx.fillStyle="#fff"; ctx.font = "bold " + (12*unit) + "px sans-serif";
    if (question || !physical) ctx.fillText(question ? "?" : "★", x,y);
    const pin = { row,x,y };
    pins.push(pin);
    if (question || (!physical && !active)) continue;
    const title = atlasTitle(row);
    ctx.font = "bold " + (12*unit) + "px sans-serif";
    const w = ctx.measureText(title).width + 12*unit;
    const left = Math.max(-v.tx/v.k+unit*2, Math.min(x-w/2,(md.W-v.tx)/v.k-w-2*unit));
    const top = sy < 40*unit*v.k ? y+radius+3*unit : y-radius-24*unit;
    const box = [left,top,left+w,top+21*unit];
    if (boxes.some(b => box[0]<b[2] && box[2]>b[0] && box[1]<b[3] && box[3]>b[1])) continue;
    pin.box = box; boxes.push(box);
    ctx.fillStyle = color; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(left,top,w,21*unit,6*unit);
    else ctx.rect(left,top,w,21*unit);
    ctx.fill();
    ctx.fillStyle="#fff"; ctx.fillText(title,left+w/2,top+11*unit);
  }
  ctx.restore();
  return pins;
}

MOUNT.map = (params = {}) => {
  const { scope, level, kind } = mapState(params);
  const rows = atlasRows.filter(r => r.scope === scope && r.layer === level);
  const points = !!rows[0].point;
  const physical = points && level !== "l";
  const bn = _lang === "bn", say = (en, bangla) => bn ? bangla : en;
  const canvas = APP.querySelector("[data-mapcanvas]");
  const md = makeMapModel(kind);
  const info = APP.querySelector("#mapinfo");
  const index = APP.querySelector(".atlas-index");
  const query = APP.querySelector("#atlas-query"), hits = APP.querySelector("#atlas-hits");
  const state = stack.at(-1);
  const selected = rows.find(row => row.key === params.selected);
  const question = !!params.challenge && physical && !!selected;
  let pins = [];
  function redraw() {
    drawMap(canvas, md, { mode: "atlas", labels: !points, quiet: points, riverLayer: level === "river", hover: !points && selected?.id });
    if (points) pins = drawAtlasPins(canvas, md, rows, selected, question);
    if (state) state.params = { ...params, view: { ...getView(canvas, md) } };
  }
  function open(row, focus = true) {
    const next = atlasParams(row);
    if (!focus && scope === row.scope && level === row.layer) next.view = getView(canvas, md);
    replace("map", next);
  }
  if (params.view) canvas._view = { ...params.view };
  else if (selected && !question) {
    if (selected.point) {
      const [x,y] = selected.point;
      const zoom = level === "l" ? (scope === "world" ? 5 : 2.3) : scope === "world" ? 1.7 : 1.5;
      viewFit(canvas, md, [x,y+md.oy,x,y+md.oy], 0, zoom);
    } else viewFit(canvas, md, md.byId[selected.id]?.main, .45, md.kMax);
  }
  redraw();
  attachMapGestures(canvas, md, {
    redraw,
    tap: (id, pt) => {
      if (question) return;
      if (!points) {
        const row = atlasByKey.get(level + ":" + id);
        if (row) open(row, false);
        return;
      }
      const v = getView(canvas, md);
      const x = (pt.x-v.tx)/v.k, y = (pt.y-v.ty)/v.k-md.oy;
      const r = 16*md.W/canvas.clientWidth/v.k;
      const pin = pins.find(p => p.box && x>=p.box[0] && x<=p.box[2] && y>=p.box[1] && y<=p.box[3])
        || pins.filter(p => Math.hypot(x-p.x,y-p.y)<r).sort((a,b) => Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0];
      if (pin) open(pin.row, false);
    }
  });
  const expand = APP.querySelector(".atlas-expand");
  function toggleWide(wide) {
    window.scrollTo(0,0);
    APP.classList.toggle("atlas-wide", wide);
    expand.setAttribute("aria-pressed", String(wide));
    expand.setAttribute("aria-label", say(wide ? "Close large map" : "Expand map", wide ? "ছোট করো" : "বড় করো"));
    expand.textContent = wide ? "×" : "⛶";
    redraw();
  }
  if (APP.classList.contains("atlas-wide")) toggleWide(true);
  if (selected) requestAnimationFrame(() => {
    if (!canvas.isConnected) return;
    const top = canvas.getBoundingClientRect().top;
    const bottom = info.getBoundingClientRect().bottom;
    const navTop = APP.querySelector(".bnav")?.getBoundingClientRect().top || innerHeight;
    if (bottom > navTop) window.scrollBy(0, Math.max(0, Math.min(top - 68, bottom-navTop+10)));
  });
  expand.onclick = () => toggleWide(!APP.classList.contains("atlas-wide"));
  const resultButton = row => `<button data-place="${row.key}"><b>${atlasTitle(row)}</b><small>${atlasLayer(row)} · ${row.item[bn ? "en" : "bn"]}</small></button>`;
  query.oninput = () => {
    const found = matches(atlasRows, query.value);
    hits.hidden = !query.value.trim();
    hits.innerHTML = found.map(resultButton).join("") || `<p>${say("No match. Try a shorter name.", "নামটি ছোট করে আবার খুঁজো।")}</p>`;
  };
  query.onfocus = query.oninput;
  APP.querySelector(".atlas-search").addEventListener("focusout", e => {
    if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget) hits.hidden = true;
  });
  query.onkeydown = e => {
    if (e.key === "Escape") hits.hidden = true;
    if (e.key === "Enter" && !e.isComposing && !hits.hidden) hits.querySelector("button")?.click();
  };
  APP.querySelector(".atlas").addEventListener("click", e => {
    if (e.target !== query) hits.hidden = true;
    const place = e.target.closest("[data-place]");
    if (place) open(atlasByKey.get(place.dataset.place));
  });
  function quiz() {
    const row = shuffle(rows.filter(x => x !== selected))[0];
    replace("map", { ...atlasParams(row), challenge: true });
  }
  const quizButton = physical ? `<button data-atlas-quiz>${say("Quiz me", "কুইজ খেলি")}</button>` : "";
  if (question) {
    const choices = shuffle([selected, ...shuffle(rows.filter(x => x !== selected)).slice(0,2)]);
    info.innerHTML = `<h3>${say("What’s marked with a question mark?", "প্রশ্নচিহ্নটি কোথায়?")}</h3>
      <div class="atlas-actions">${choices.map((row,i) => `<button data-guess="${i}">${atlasTitle(row)}</button>`).join("")}</div>
      <button class="atlas-exit">${say("Show me", "দেখাও")}</button>`;
    info.querySelectorAll("[data-guess]").forEach(b => b.onclick = () => {
      const correct = choices[+b.dataset.guess] === selected;
      replace("map", { ...atlasParams(selected), feedback: correct ? "yes" : "no" });
    });
    info.querySelector(".atlas-exit").onclick = () => open(selected);
    return;
  }
  if (selected) {
    const item = selected.item;
    const detail = !physical;
    const summary = level === "l" ? lmPlace(item) + " · " + lfact(item) : level === "div" ? item.districts + " " + t("levelDistricts") + " · " + item.rivers.map(r => r[bn ? 1 : 0]).join(", ")
      : level === "dist" ? name(divIdx[item.div]) + " · " + fmtNum(item.pop) + " " + t("pop")
      : level === "c" ? cap(item) + " · " + regionBn(item.region) : selected.note[bn ? 1 : 0];
    const flag = level === "c" ? `<img alt="" src="${flagUrl(item.flagCode)}">` : "";
    const feedback = params.feedback === "yes" ? say("Correct!", "ঠিক বলেছ!") : params.feedback === "no" ? say("The answer is", "সঠিক উত্তর") : "";
    info.innerHTML = `<button class="atlas-close" aria-label="${say("Close","বন্ধ করো")}">×</button>
      <small>${feedback || atlasLayer(selected)}${item.approx ? say(" · approximate course", " · আনুমানিক গতিপথ") : ""}</small>
      <h3>${flag}${atlasTitle(selected)} <span>${item[bn ? "en" : "bn"]}</span></h3>
      <p>${summary}</p>
      <div class="atlas-actions">
        ${detail ? `<button data-atlas-detail>${t("navExplore")} →</button>` : quizButton}
        <button data-atlas-say>${t("listen")}</button>
        <button data-next>${say("Next place", "পরের স্থান")}</button>
      </div>`;
    info.querySelector(".atlas-close").onclick = () => replace("map", { kind:scope, level });
    info.querySelector("[data-atlas-say]").onclick = () => speak(atlasTitle(selected) + (physical ? ". " + summary : ""), _lang);
    info.querySelector("[data-next]").onclick = () => open(rows[(rows.indexOf(selected)+1)%rows.length]);
    if (detail) info.querySelector("[data-atlas-detail]").onclick = () => go("detail", { kind: atlasKind(selected), id: selected.id });
  } else {
    const hint = points ? say("Tap a marker to explore", "চিহ্নে চাপ দিয়ে দেখো") : t(level === "dist" ? "map.hint.bdd" : scope === "bd" ? "map.hint.bd" : "map.hint.world");
    info.innerHTML = `<h3>${hint}</h3><div class="atlas-actions">
      <button data-random>${say("Surprise me", "ঘুরে আসি")}</button>${quizButton}
      <button data-directory>${say("Browse all", "সব দেখো")} (${rows.length}) ↓</button></div>`;
    info.querySelector("[data-random]").onclick = () => open(rows[Math.floor(Math.random()*rows.length)]);
    info.querySelector("[data-directory]").onclick = () => {
      index.querySelector("details").open = true;
      index.querySelector("summary").scrollIntoView({ block:"center" });
    };
  }
  if (physical) info.querySelector("[data-atlas-quiz]").onclick = quiz;
  index.innerHTML = `<details ${physical ? "open" : ""}><summary>${atlasLayer(rows[0])} · ${rows.length}</summary><div></div></details>`;
  const list = index.querySelector("details");
  function populate() {
    if (list.open && !list.querySelector("button")) list.querySelector("div").innerHTML = rows.map(resultButton).join("");
  }
  list.ontoggle = populate;
  populate();
};

/* ================= parent zone ================= */
function screenPin(params) {
  const setting = !D.settings.pin;
  const title = setting ? t("pinSetTitle") : t("pinEnter");
  return html(`
    <h2 class="sec-title">🔒 ${t("pinTitle")}</h2>
    <div class="card" style="text-align:center">
      <p class="q-prompt">${title}</p>
      <div class="pin-dots" id="pin-dots"><i></i><i></i><i></i><i></i></div>
      <div class="pin-pad" id="pin-pad">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button class="pin-key" data-n="${n}">${n}</button>`).join("")}
        <button class="pin-key" data-n="clear" style="font-size:16px">⌫</button>
        <button class="pin-key" data-n="0">0</button>
        <button class="pin-key" data-n="ok" style="font-size:16px">✓</button>
      </div>
    </div>
    <button class="btn btn-paper" data-action="back">← ${t("back")}</button>`);
}
MOUNT.pin = (params = {}) => {
  const setting = params.set || !D.settings.pin;
  let buf = "";
  const pad = APP.querySelector("#pin-pad");
  pad.addEventListener("click", (e) => {
    const b = e.target.closest(".pin-key");
    if (!b) return;
    const n = b.getAttribute("data-n");
    if (n === "clear") { buf = buf.slice(0, -1); }
    else if (n === "ok") {
      if (buf.length !== 4) { toast("4"); return; }
      if (setting) {
        D.settings.pin = buf; save();
        go("parent");
        toast("✅");
        return;
      }
      if (buf === D.settings.pin) {
        go("parent");
        toast(t("pinUnlocked") + " 🔓");
} else if (opts.regionKey && answer[opts.regionKey] && pool.some((x) => x !== answer && x[opts.regionKey] === answer[opts.regionKey])) {
    const same = shuffle(pool.filter((x) => x.id !== answer.id && x[opts.regionKey] === answer[opts.regionKey]));
    const others = shuffle(pool.filter((x) => x.id !== answer.id && x[opts.regionKey] !== answer[opts.regionKey]));
    base = [];
    let si = 0, oi = 0;
    while (base.length < N) {
      if (same[si]) base.push(same[si++]);
      else if (others[oi]) base.push(others[oi++]);
      else break;
    }
  } else {
        toast(t("pinWrong") + " ❌");
        buf = "";
      }
    } else { if (buf.length < 4) buf += n; }
    paintDots();
  });
  function paintDots() {
    APP.querySelectorAll("#pin-dots i").forEach((d, i) => d.classList.toggle("f", i < buf.length));
  }
  paintDots();
};
function buyCard() {
  const sl = sale();
  if (!sl.selling && !APP_LOCKED) return "";
  const dev = deviceId();
  // no published bKash number → Spelling Buddy flow: message first, pay after we reply
  const waFirst = !sl.bkash;
  const msg = tvar(waFirst ? "buyMsgWa" : "buyMsg", { price: sl.price || "", dev });
  const wa = String(sl.whatsapp || "").replace(/[^0-9]/g, "");
  const waNum = wa.length === 11 && wa[0] === "0" ? "88" + wa : wa;
  const steps = waFirst
    ? [t("buyWa1"), t("buyWa2"), t("buyWa3")]
    : [tvar("buyStep1", { bkash: sl.bkash }) + (sl.nagad ? ` · Nagad ${sl.nagad}` : ""), t("buyStep2"), t("buyStep3")];
  return `
    <div class="card buy">
      <h3>🛒 ${t("buyTitle")}</h3>
      <div class="price"><b>${sl.price || ""}</b><small>${sl.priceNote || ""}</small></div>
      <ol class="buy-steps">${steps.map((x) => `<li>${x}</li>`).join("")}</ol>
      <div class="btn-row">
        ${waNum ? `<a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/${waNum}?text=${encodeURIComponent(msg)}">💬 WhatsApp</a>` : ""}
        ${sl.email ? `<a class="btn btn-paper" href="mailto:${sl.email}?subject=${encodeURIComponent("Geo Buddy")}&body=${encodeURIComponent(msg)}">✉️ Email</a>` : ""}
      </div>
    </div>`;
}
function packsCard() {
  const row = (id, icon, title, sub) => {
    const i = packInfo(id);
    const mb = i && i.bytes ? ` · ${(i.bytes / 1048576).toFixed(1)} MB` : "";
    return `<div class="setting" data-pack="${id}">
      <span><span class="tt">${icon} ${title}</span><br><span class="ds">${sub}</span><br><span class="ds pack-state">${i ? "✅ " + t("packDone") + mb : `<span data-pack-size="${id}"></span>`}</span></span>
      ${i ? `<button class="btn btn-mini" data-action="pack-rm" data-id="${id}" style="background:var(--cream);color:var(--bad)">${t("packRemove")}</button>`
          : `<button class="btn btn-mini btn-primary" data-action="pack-get" data-id="${id}">📥 ${t("packGet")}</button>`}
    </div>`;
  };
  return `<div class="card">
    <h3>📦 ${t("packsTitle")}</h3>
    <p class="ds" style="margin:4px 0 6px">${t("packsSub")}</p>
    ${row("photos", "🖼️", t("packPhotos"), t("packPhotosSub"))}
    ${row("audio", "🗣️", t("packAudio"), t("packAudioSub"))}
  </div>`;
}
function mountPacks() {
  // show sizes for packs not yet installed (needs the network)
  APP.querySelectorAll("[data-pack-size]").forEach(async (el) => {
    const id = el.getAttribute("data-pack-size");
    if (!navigator.onLine) { el.textContent = t("packNeedNet"); return; }
    try {
      const m = await packManifest(id);
      const n = PACKS[id].list(m).length;
      el.textContent = n ? `${n} · ${((m.bytes || 0) / 1048576).toFixed(1)} MB` : t("packNotReady");
      if (!n) el.closest("[data-pack]").classList.add("hidden"); // pack not published yet — no point showing it
    } catch { el.closest("[data-pack]").classList.add("hidden"); }
  });
  bindAction(APP, "pack-get", async (e, btn) => {
    const id = btn.getAttribute("data-id");
    if (!navigator.onLine) { toast(t("packNeedNet")); return; }
    btn.disabled = true;
    const st = btn.closest("[data-pack]").querySelector(".pack-state");
    try {
      await installPack(id, (n, total) => { st.textContent = tvar("packBusy", { n, total }); });
      sfx("correct"); toast("✅ " + t("packDone"));
      render("parent");
    } catch { btn.disabled = false; st.textContent = t("packFail"); toast(t("packFail")); }
  });
  bindAction(APP, "pack-rm", async (e, btn) => { await removePack(btn.getAttribute("data-id")); render("parent"); });
}
function licCard() {
  const l = licence();
  const has = !!l.key;
  const scopes = has ? LICENCE_SCOPES.map((sc) => `<span class="tag ${hasScope(sc) ? "on" : ""}">${hasScope(sc) ? "✅" : "🔒"} ${t(sc === "bd" ? "scopeBD" : "scopeWorld")}</span>`).join("") : "";
  return `
    <div class="card">
      <h3>🔑 ${t("licence")}</h3>
      <p class="ds" style="margin-top:6px">${APP_LOCKED ? t("licenceSubLocked") : t("licenceSub")}</p>
      <div class="setting" style="border:none;margin-top:8px">
        <span><span class="tt">${licenceLabel()}</span>
        ${has ? `<br><span class="ds">${l.email}${l.plan ? ` · ${l.plan}` : ""}${l.deviceLimit ? ` · ${tvar("licDevices", { n: l.deviceCount || 0, limit: l.deviceLimit })}` : ""}${l.isTeacher ? ` · 🎓 ${t("teacher")}` : ""}</span>
        <span class="chips" style="margin-top:6px">${scopes}</span>` : ""}</span>
        ${has ? `<button class="btn btn-mini" style="background:var(--inset);color:var(--bad)" data-action="p-lic-remove">${t("licRemove")}</button>` : ""}
      </div>
      ${has ? `
      <div class="setting">
        <span><span class="tt">📊 ${t("shareProgress")}</span><br><span class="ds">${t("shareProgressSub")}</span></span>
        <button class="switch ${D.settings.shareProgress === true ? "on" : ""}" role="switch" aria-checked="${D.settings.shareProgress === true}" aria-label="${t("shareProgress")}" data-action="p-share"></button>
      </div>
      <div class="setting">
        <span><span class="tt">${t("deleteShared")}</span><br><span class="ds">${t("deleteSharedSub")}</span></span>
        <button class="btn btn-mini" style="background:var(--bad);color:#fff" aria-label="${t("deleteShared")}" data-action="p-unshare">🗑</button>
      </div>
      ${l.isTeacher ? `<button class="btn btn-primary" style="margin:10px 0" data-nav="class">🎓 ${t("classProgress")}</button>` : ""}
      <details class="tc"><summary>🎓 ${t("teacherCode")}</summary>
        <div class="row-inl"><input id="lic-tc" class="lic-inp" spellcheck="false" autocomplete="off" placeholder="TP-XXXX-XXXX" value="${l.tc || ""}"><button class="btn btn-mini btn-paper" data-action="p-lic-tc">${t("save")}</button></div>
        <p class="ds">${t("teacherCodeSub")}</p>
      </details>` : `
      <input id="lic-email" class="lic-inp" inputmode="email" autocomplete="email" placeholder="${t("licEmail")}">
      <input id="lic-key" class="lic-inp" spellcheck="false" autocomplete="off" placeholder="${t("licKey")} — GB-XXXX-XXXX" style="margin-top:8px">
      <button class="btn btn-sun btn-small" style="margin-top:10px;padding:12px" data-action="p-lic-activate">🔑 ${t("licActivate")}</button>`}
    </div>
    ${has && hasScope("bd") && hasScope("wr") ? "" : buyCard()}`;
}
function screenParent() {
  const p = profile();
  return html(`
    <h2 class="sec-title">🔓 ${t("parentZone")} <small class="ver">v${GEO.version || ""}</small></h2>
    <div class="card">
      <h3>${t("settings")}</h3>
      <div class="setting">
        <span><span class="tt">🔊 ${t("soundEff")}</span><br><span class="ds">${t("soundEffSub")}</span></span>
        <button class="switch ${D.settings.soundEnabled ? "on" : ""}" data-action="p-sound"></button>
      </div>
      <div class="setting">
        <span><span class="tt">🌙 ${t("theme")}</span><br><span class="ds">${t("themeSub")}</span></span>
        <span class="seg">${["auto", "light", "dark"].map((v) => `<button class="${D.settings.theme === v ? "on" : ""}" data-action="p-theme" data-v="${v}">${t("theme_" + v)}</button>`).join("")}</span>
      </div>
      <div class="setting">
        <span><span class="tt">${t("langLock")}</span><br><span class="ds">${t("langLockSub")}</span></span>
        <button class="switch ${D.settings.lockLang ? "on" : ""}" data-action="p-lock"></button>
      </div>
      <div class="setting">
        <span><span class="tt">${t("clearData")}</span><br><span class="ds">${t("clearDataSub")}</span></span>
        <button class="btn btn-mini" style="background:var(--bad);color:#fff" data-action="p-clear">🗑</button>
      </div>
      <div class="btn-row" style="margin-top:14px">
        <button class="btn btn-paper" data-action="p-export">📥 ${t("export")}</button>
        <button class="btn btn-paper" data-nav="about">ℹ️ ${t("about")}</button>
      </div>
      <div class="btn-row" style="margin-top:10px">
        <button class="btn btn-paper" data-nav="privacy">🛡️ ${t("privacy")}</button>
      </div>
    </div>
    ${packsCard()}
    ${licCard()}
    <div class="card">
      <h3>🏅 ${t("badgeTitle")}</h3>
      <div class="badge-grid" style="margin-top:10px">
        ${Object.keys(p.badges || {}).length
          ? Object.entries(p.badges).map(([bid]) => {
              const b = BADGES.find((x) => x.id === bid);
              return b ? `<span class="badge-sec" title="${b.descEn}">${b.icon} ${_lang === "bn" ? b.bn : b.en}</span>` : "";
            }).join("")
          : `<span class="empty sm">${mascot("think", 56)}<span>${t("badgeNone")}</span></span>`}
      </div>
    </div>
    <div class="card">
      <h3>${t("profileStats")}</h3>
      ${Object.values(D.profiles).map((p2) => `
        <div class="setting" style="border:none">
          <span><span class="av" style="background:${p2.avatar.color}">${p2.avatar.icon}</span>
          <span><span class="tt">${p2.name}</span><br><span class="ds">${t("totalAsked")}: ${p2.stats.asked} · ${t("totalCorrect")}: ${p2.stats.correct}</span></span></span>
          <button class="btn btn-mini" data-action="p-del" data-id="${p2.id}" style="background:var(--cream);color:var(--bad)">✕</button>
        </div>`).join("")}
    </div>`);
}
MOUNT.parent = (params) => {
  mountPacks();
  bindAction(APP, "p-sound", (e) => { D.settings.soundEnabled = !D.settings.soundEnabled; soundOn = D.settings.soundEnabled; save(); if (soundOn) sfx("tap"); render("parent"); });
  bindAction(APP, "p-theme", (e, btn) => { D.settings.theme = btn.getAttribute("data-v"); save(); applyTheme(); render("parent"); });
  bindAction(APP, "p-lock", (e) => { D.settings.lockLang = !D.settings.lockLang; save(); render("parent"); });
  bindAction(APP, "p-clear", (e) => {
    if (!confirm(t("confirmClear"))) return;
    D.profiles = {}; D.active = null; save();
    go("who");
  });
  bindAction(APP, "p-export", (e) => {
    const blob = new Blob([JSON.stringify(D, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "geo-buddy-backup-" + todayKey() + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast(t("exportDone") + " ✅");
  });
  bindAction(APP, "p-del", (e, btn) => {
    const id = btn.getAttribute("data-id");
    if (!confirm(t("confirmDelProfile"))) return;
    delete D.profiles[id];
    if (D.active === id) D.active = Object.keys(D.profiles)[0] || null;
    save();
    render("parent");
    toast(t("justDeleted"));
  });
  bindAction(APP, "p-lic-activate", async (e, btn) => {
    const email = (APP.querySelector("#lic-email") || {}).value || "";
    const key = (APP.querySelector("#lic-key") || {}).value || "";
    btn.disabled = true;
    const r = await activateLicence(email, key);
    if (r && r.ok) {
      save();
      render("parent");
      toast(t("licActivated"));
    } else {
      btn.disabled = false;
      const err = r && r.error;
      toast(err === "network" ? t("licErrNetwork") : (err === "no match" ? t("licErrMatch") : t("licErrFields")));
    }
  });
  bindAction(APP, "p-share", () => { D.settings.shareProgress = D.settings.shareProgress !== true; save(); if (D.settings.shareProgress) pushProgress(true); render("parent"); });
  bindAction(APP, "p-unshare", async (e, btn) => {
    if (!confirm(t("confirmDeleteShared"))) return;
    btn.disabled = true;
    const done = await deleteSharedProgress();
    if (APP.contains(btn)) render("parent");
    toast(done ? "✅ " + t("deletedShared") : t("deleteSharedFail"));
  });
  bindAction(APP, "p-lic-tc", async () => {
    const l = licence();
    l.tc = ((APP.querySelector("#lic-tc") || {}).value || "").trim().toUpperCase();
    save();
    await refreshLicence(false);
    render("parent");
    toast(l.isTeacher ? "🎓 " + t("teacher") : t("saved"));
  });
  bindAction(APP, "p-lic-remove", () => {
    clearLicence();
    render("parent");
    toast(t("licRemoved"));
  });
};
function screenAbout() {
  return html(`
    <h2 class="sec-title">ℹ️ ${t("about")}</h2>
    <div class="card">
      <h3>Geo Buddy</h3>
      <p class="official-txt">geobuddy.nifraworld.com · v${GEO.version || ""}</p>
      <p style="font-size:14px;line-height:1.6;margin-top:8px">${t("dataSources")}</p>
      <p class="attr" style="margin-top:12px">${t("made")}</p>
    </div>`);
}

function screenPrivacy() {
  return html(`<h2 class="sec-title">🛡️ ${privacy[_lang].title}</h2><div class="card privacy">${privacyHTML(_lang)}</div>`);
}

/* ================= boot & global events ================= */
function bindAction(root, action, fn) {
  root.querySelectorAll(`[data-action="${action}"]`).forEach((b) => b.addEventListener("click", (e) => fn(e, b)));
}
document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) {
    e.preventDefault();
    const where = nav.getAttribute("data-nav");
    if (where === "parent") { go("pin"); return; }
    if (where === "detail") return; // detail links already pass kind and id in their own handler
    go(where);
    return;
  }
  const act = e.target.closest("[data-action]");
  if (!act) return;
  const a = act.getAttribute("data-action");
  if (a === "picklang") {
    _lang = act.getAttribute("data-lang");
    D.lang = _lang; save();
    if (!Object.keys(D.profiles).length) { newProfile("p" + Date.now().toString(36)); go("who"); openNameModal(); }
    else go("who");
  } else if (a === "pick") {
    D.active = act.getAttribute("data-id"); save(); go("home");
  } else if (a === "newp") {
    newProfile("p" + Date.now().toString(36));
    render("who"); openNameModal();
  } else if (a === "explore-scope") {
    const cur = stack[stack.length - 1].params || {};
    const scope = act.getAttribute("data-scope");
    replace("explore", { ...cur, scope, level: scope === "bd" ? (cur.level || "div") : undefined, region: "all" });
  } else if (a === "explore-level") {
    const cur = stack[stack.length - 1].params || {};
    replace("explore", { ...cur, level: act.getAttribute("data-level"), region: "all" });
  } else if (a === "explore-region") {
    const cur = stack[stack.length - 1].params || {};
    replace("explore", { ...cur, region: act.getAttribute("data-region") });
  } else if (a === "map-kind") {
    replace("map", { kind: act.dataset.kind });
  } else if (a === "map-level") {
    replace("map", { kind: stack.at(-1).params?.kind || "bd", level: act.dataset.level });
  } else if (a === "explore-fav") {
    const cur = stack[stack.length - 1].params || {};
    replace("explore", { ...cur, fav: !cur.fav });
  } else if (a === "back") {
    back();
  }
});
/* v2.1: a territory / non-UN place — light modal, no detail screen or quiz */
function openExtraModal(x) {
  const dlg = html(`<div class="modal-bg">
    <div class="modal extra-modal">
      <img class="extra-flag" src="${flagUrl(x.flagCode)}" alt="">
      <h3>${_lang === "bn" ? x.bn : x.en}</h3>
      ${x.official && x.official !== x.en ? `<p class="ds">${x.official}</p>` : ""}
      <p class="extra-status">${x.status === "independent" ? t("extraIndependent") : t("extraTerritory")}</p>
      <div class="stat-grid">
        ${x.capitalEn ? `<div class="stat"><b>${x.capitalEn}</b><small>${t("capital")}</small></div>` : ""}
        <div class="stat"><b>${regionBn(x.region)}</b><small>${t("partOf")}</small></div>
        ${x.area ? `<div class="stat"><b>${fmtNum(Math.round(x.area))} km²</b><small>${t("area")}</small></div>` : ""}
        <div class="stat"><b>${x.subRegion}</b><small>${t("subRegion")}</small></div>
      </div>
      <div class="btn-row"><button class="btn btn-paper" data-close>✕ ${t("close")}</button></div>
    </div></div>`).firstElementChild;
  document.body.appendChild(dlg);
  dlg.querySelector("[data-close]").addEventListener("click", () => dlg.remove());
  dlg.addEventListener("click", (e) => { if (e.target.classList.contains("modal-bg")) dlg.remove(); });
}
function openNameModal() {
  const p = profile();
  const dlg = html(`<div class="modal-bg">
    <div class="modal">
      <h3>${t("addName")}</h3>
      <input class="search" id="nm-in" value="" placeholder="…" maxlength="20" style="margin-top:10px">
      <h3 style="margin-top:12px">${t("pickAvatar")}</h3>
      <div class="filter-row" id="av-row">
        ${AVATARS.map((a) => `<button class="fchip" data-av="${a.name}" style="font-size:20px;padding:8px 12px">${a.icon}</button>`).join("")}
      </div>
      <div class="btn-row" style="margin-top:14px">
        <button class="btn btn-primary" id="nm-ok">${t("create")}</button>
        <button class="btn btn-paper" data-close="1">${t("cancel")}</button>
      </div>
    </div>
  </div>`).firstElementChild;
  document.body.appendChild(dlg);
  const inp = dlg.querySelector("#nm-in");
  setTimeout(() => inp.focus(), 30);
  dlg.querySelector("#av-row").addEventListener("click", (e) => {
    const b = e.target.closest("[data-av]");
    if (!b) return;
    AVATARS.forEach((x) => { if (x.name === b.getAttribute("data-av")) p.avatar = x; });
    dlg.querySelectorAll("[data-av]").forEach((bb) => bb.classList.toggle("on", bb === b));
  });
  dlg.querySelector("[data-close]").addEventListener("click", () => { dlg.remove(); if (!p.name) { delete D.profiles[p.id]; if (D.active === p.id) D.active = null; save(); render("who"); } });
  dlg.querySelector("#nm-ok").addEventListener("click", () => {
    p.name = inp.value.trim() || "Kid " + Math.floor(Math.random() * 100);
    save();
    dlg.remove();
    go("home");
  });
  dlg.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === inp) dlg.querySelector("#nm-ok").click(); });
  dlg.addEventListener("click", (e) => { if (e.target.classList.contains("modal-bg")) dlg.querySelector("[data-close]").click(); });
}
// bottom nav: jump straight there (fresh stack so back always lands on Home)
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-bnav]");
  if (!b) return;
  const where = b.getAttribute("data-bnav");
  const cur = stack[stack.length - 1];
  if (cur && cur.name === where) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  sfx("tap");
  stack.length = 0; stack.push({ name: "home", params: {} });
  if (where === "home") render("home", {}); else go(where);
});
// lang button in topbar
document.addEventListener("click", (e) => {
  const tb = e.target.closest("[data-tb=lang]");
  if (!tb) return;
  _lang = _lang === "bn" ? "en" : "bn";
  D.lang = _lang; save();
  toast(t("changedLang") + " ✓");
  const cur = stack[stack.length - 1];
  render(cur.name, cur.params || {});
});

/* ================= boot ================= */
/* A persistent, tappable toast (the normal one fades and ignores taps). */
function toastAction(msg, fn) {
  const box = $id("toasts");
  box.querySelectorAll(".toast-act").forEach((x) => x.remove());
  const el = html(`<button class="toast toast-act">${msg}</button>`).firstElementChild;
  el.addEventListener("click", () => { el.remove(); fn(); });
  box.appendChild(el);
}
/* Service worker + update flow. The SW is cache-first, so without this a new
   build only shows up on the second cold launch after it was deployed — and a
   PWA left in the background never checks at all. We look for an update when
   the app comes to the foreground, and when the new worker takes control we
   reload on a quiet screen or offer a tap-to-update mid-quiz. */
function setupServiceWorker() {
  if (!("serviceWorker" in navigator) || !navigator.serviceWorker || !location.protocol.startsWith("http")) return;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then((reg) => {
    const check = () => { try { reg.update(); } catch {} };
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
    setInterval(check, 30 * 60 * 1000);
  }).catch(() => {});
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return; // first install: nothing to swap
    const cur = stack[stack.length - 1];
    const quiet = !cur || ["welcome", "who", "home", "play", "explore", "map", "parent", "about", "privacy", "daily", "custom", "clock", "results", "detail"].includes(cur.name);
    const doReload = () => { reloading = true; location.reload(); };
    if (quiet) doReload();
    else toastAction("🔄 " + t("updateReady"), doReload);
  });
}
function boot() {
  load();
  hydratePacks();
  if (navigator.onLine && typeof fetch === "function") fetch(PACKS.audio.manifest).then((r) => r.ok ? r.json() : null).then((m) => { if (m && m.files) AUDIO_MAP = m.files; }).catch(() => {});
  if (licence().key) refreshLicence(true);
  go("welcome");
  setupServiceWorker();
  refreshSale();
  setTimeout(() => pushProgress(false), 4000);
}
boot();

// exported only for the build smoke test (scripts/smoke.mjs); harmless in the browser
export const __test = { bnOf, setLang: (l) => { _lang = l; }, deleteSharedProgress, pushProgress, missionQuestions, chapterRoute, bumpAndStars, passportPlaces, LANDMARKS, landmarkQuestions, lmPlace, PACKS, photoSrc, audioFile, installPack, removePack, drawShape, makeMapModel, EXTRAS, mascot, journeyNodes, nodeStars, childSummary, sale, refreshSale, lockMark, typedMatches, normAnswer, bumpItem, srsWeight, dueCount, deckFor, entTypeOf, buildDailyQuestions, buildQuestionList, divQuestions, distQuestions, countryQuestions, fillChoices, shuffle, GEO, D, profile, t, _lang: () => _lang, go, render, back, newProfile, startSession, answerSession, SETUP, APP, boot, isFav: (type, id) => isFav(profile(), type, id), toggleFav: (type, id) => toggleFav(profile(), type, id), getLevel, getXP, BADGES, checkBadges, licence, licenceLabel, hasScope, deviceId, activateLicence, refreshLicence, clearLicence, LICENCE_SCOPES, APP_LOCKED, isLocked: () => APP_LOCKED, setLocked: (v) => { APP_LOCKED = !!v; } };
