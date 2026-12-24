// Atlas entries refer to the same projected coordinates and IDs as the quiz maps.
const notes = {
  "Pacific Ocean": ["Look at both edges of the map. They show the same ocean!", "মানচিত্রের দুই প্রান্ত দেখো। দুদিকেই একই মহাসাগর!"],
  "Atlantic Ocean": ["Trace the water between South America and Africa.", "দক্ষিণ আমেরিকা আর আফ্রিকার মাঝের জলরাশি খুঁজে দেখো।"],
  "Indian Ocean": ["Follow the Bay of Bengal south from Bangladesh to this ocean.", "বাংলাদেশ থেকে বঙ্গোপসাগর ধরে দক্ষিণে গেলে এই মহাসাগর।"],
  "Arctic Ocean": ["Look north of Canada and Russia, around the North Pole.", "কানাডা আর রাশিয়ার উত্তরে উত্তর মেরুর চারপাশে দেখো।"],
  "Southern Ocean": ["Trace this ocean all the way around Antarctica.", "অ্যান্টার্কটিকাকে ঘিরে থাকা এই মহাসাগরটি দেখো।"],
  "North America": ["Find Canada, then travel south through the US to Mexico.", "কানাডা খুঁজে দক্ষিণে যুক্তরাষ্ট্র পেরিয়ে মেক্সিকো যাও।"],
  "South America": ["Find Brazil on the Atlantic coast and Peru on the Pacific coast.", "আটলান্টিকের তীরে ব্রাজিল আর প্রশান্ত মহাসাগরের তীরে পেরু খুঁজে দেখো।"],
  "Asia": ["Start in Bangladesh. Find India to the west and Myanmar to the southeast.", "বাংলাদেশের পশ্চিমে ভারত আর দক্ষিণ-পূর্বে মিয়ানমার খুঁজে দেখো।"],
  "Europe": ["Look north across the Mediterranean from Africa.", "আফ্রিকা থেকে ভূমধ্যসাগর পেরিয়ে উত্তরে দেখো।"],
  "Africa": ["Find the Atlantic to the west and the Indian Ocean to the east.", "পশ্চিমে আটলান্টিক আর পূর্বে ভারত মহাসাগর খুঁজে দেখো।"],
  "Australia": ["Look southeast of Asia, between the Indian and Pacific oceans.", "এশিয়ার দক্ষিণ-পূর্বে ভারত আর প্রশান্ত মহাসাগরের মাঝে দেখো।"],
  "Antarctica": ["At the bottom of the map, find the continent around the South Pole.", "মানচিত্রের নিচে দক্ষিণ মেরু ঘিরে থাকা মহাদেশটি খুঁজে দেখো।"],
  "Bay of Bengal": ["Find Bangladesh at the northern end of the bay.", "উপসাগরের উত্তর প্রান্তে বাংলাদেশ খুঁজে দেখো।"],
  "Arabian Sea": ["Compare India’s western coast with its eastern coast on the Bay of Bengal.", "ভারতের পশ্চিম উপকূল আর বঙ্গোপসাগর ঘেঁষা ভারতের পূর্ব উপকূল তুলনা করো।"],
  "Mediterranean Sea": ["Find Europe to the north and Africa to the south.", "উত্তরে ইউরোপ আর দক্ষিণে আফ্রিকা খুঁজে দেখো।"],
  Jamuna: ["Trace the river south between Rajshahi and Dhaka divisions.", "রাজশাহী ও ঢাকা বিভাগের মাঝে নদীটি ধরে দক্ষিণে চলো।"],
  Teesta: ["Zoom into Rangpur Division in the north.", "উত্তরের রংপুর বিভাগে জুম করে দেখো।"],
  Padma: ["Look for the river along the southern edge of Rajshahi Division.", "রাজশাহী বিভাগের দক্ষিণ প্রান্তে নদীটি খুঁজে দেখো।"],
  Meghna: ["Follow the water south towards the Bay of Bengal.", "নদীটি ধরে দক্ষিণে বঙ্গোপসাগরের দিকে চলো।"],
  Karnaphuli: ["Look for the river near Chattogram on the southeast coast.", "দক্ষিণ-পূর্ব উপকূলে চট্টগ্রামের কাছে নদীটি খুঁজে দেখো।"],
  Surma: ["Explore the northeast of Bangladesh around Sylhet.", "বাংলাদেশের উত্তর-পূর্বে সিলেটের আশপাশ দেখো।"],
  "Rupsha–Pashur": ["Trace the rivers south of Khulna towards the Sundarbans.", "খুলনার দক্ষিণে সুন্দরবনের দিকে নদীগুলো অনুসরণ করো।"]
};
export const layers = {
  bd: { div: ["Divisions","বিভাগ"], dist: ["Districts","জেলা"], river: ["Rivers","নদী"], l: ["Landmarks","দর্শনীয় স্থান"] },
  world: { c: ["Countries","দেশ"], continent: ["Continents","মহাদেশ"], ocean: ["Oceans & seas","সাগর"], l: ["Landmarks","দর্শনীয় স্থান"] }
};
export function catalogue(geo, rivers, labels) {
  const rows = [];
  function add(item, type, scope, point, terms = []) {
    const id = item.id ?? item.en;
    const layer = type === "sea" ? "ocean" : type;
    rows.push({ item, type, layer, scope, point, id, key: type + ":" + id, note: notes[item.en],
      terms: [item.en, item.bn, ...terms].filter(Boolean).map(normalise) });
  }
  geo.divisions.forEach(x => add(x, "div", "bd"));
  geo.districts.forEach(x => add(x, "dist", "bd"));
  geo.countries.filter(x => x.hasMap !== false).forEach(x => add(x, "c", "world", null, [x.capitalEn, x.capitalBn, x.iso3]));
  geo.landmarks.forEach(x => add(x, "l", x.scope, x.px));
  rivers.forEach(x => add(x, "river", "bd", [x.lx, x.ly]));
  labels.forEach(x => add(x, x.kind, "world", [x.x, x.y]));
  return rows;
}
const normalise = s => s.normalize("NFC").toLowerCase().replace(/[\s'’–-]/g, "");
export function matches(rows, query) {
  const q = normalise(query);
  if (!q) return [];
  const rank = row => row.terms.includes(q) ? 0 : row.terms.some(t => t.startsWith(q)) ? 1 : 2;
  return rows.filter(row => row.terms.some(t => t.includes(q))).sort((a,b) => rank(a)-rank(b)).slice(0,12);
}
export const atlasKind = row => row.type === "dist" ? "z" : row.type;
export const atlasParams = row => ({ kind: row.scope, level: row.layer, selected: row.key });
