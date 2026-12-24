// Local age bands. Only the band and completed stops belong to a profile.
export const bands = ["5-7", "8-10", "11-14"];
export function routes(lang) {
  const text = (en, bn) => lang === "bn" ? bn : en;
  const stop = (title, hint, types, ids) => ({ title, hint, types, ids });
  return {
    "5-7": {
      name: text("Little Explorer", "ছোট্ট অভিযাত্রী"), count: 3,
      intro: text("Listen and pick a picture", "শুনে ছবি বেছে নাও"),
      stops: [
        stop(text("Find our flag!", "আমাদের পতাকা খুঁজো!"), text("Find Bangladesh first. Look for a red circle on green.", "আগে বাংলাদেশ খুঁজো। সবুজের মাঝে লাল বৃত্ত দেখো।"), ["wc"], ["050","356","392"]),
        stop(text("Across the sea", "সাগর পেরিয়ে"), text("Look for the moon on the flag of the Maldives.", "মালদ্বীপের পতাকায় চাঁদ খুঁজো।"), ["wc"], ["462","144","360"]),
        stop(text("A sky full of stars", "তারাভরা আকাশ"), text("Which flags have stars? Look closely!", "কোন পতাকায় তারা আছে? ভালো করে দেখো!"), ["wc"], ["586","156","704"])
      ]
    },
    "8-10": {
      name: text("Young Traveller", "তরুণ ভ্রমণকারী"), count: 5,
      intro: text("Explore places with clues and maps", "সূত্র আর মানচিত্র দিয়ে দেশ চেনো"),
      stops: [
        stop(text("Sail across Bangladesh", "নৌকায় বাংলাদেশ ঘুরি"), text("Use district clues to help Bagha find the divisions.", "জেলার নাম দেখে বাঘাকে বিভাগ খুঁজতে সাহায্য করো।"), ["bd-hq"]),
        stop(text("Follow the map", "মানচিত্র ধরে চলো"), text("Tap the right division on Bagha’s map.", "বাঘার মানচিত্রে সঠিক বিভাগে চাপ দাও।"), ["bd-find"]),
        stop(text("Meet our neighbours", "পাশের দেশগুলো চিনি"), text("Match South Asian flags with their countries.", "দক্ষিণ এশিয়ার পতাকা দেখে দেশ চেনো।"), ["wf"], ["050","356","524","064","144","462","586"])
      ]
    },
    "11-14": {
      name: text("Map Specialist", "মানচিত্র বিশেষজ্ঞ"), count: 8,
      intro: text("Solve map and country challenges", "মানচিত্র আর দেশের চ্যালেঞ্জ নাও"),
      stops: [
        stop(text("Bangladesh by district", "জেলায় জেলায় বাংলাদেশ"), text("Locate eight districts. Zoom in for the smaller ones.", "আটটি জেলা খুঁজে বের করো। ছোট জেলা দেখতে জুম করো।"), ["d-find"]),
        stop(text("Read the borders", "সীমানা চেনো"), text("Identify countries by their outlines.", "দেশের আকৃতি দেখে নাম বলো।"), ["wsh"]),
        stop(text("World connections", "বিশ্বের প্রতিবেশী"), text("Work out which countries share a border.", "কোন দেশগুলোর সীমানা একসঙ্গে মিশেছে খুঁজে দেখো।"), ["wn"])
      ]
    }
  };
}

export function expedition(profile, lang, replayIndex) {
  const band = profile.ageBand;
  const route = routes(lang)[band];
  const done = Math.min(route.stops.length, profile.expeditions?.[band] || 0);
  const index = done < route.stops.length ? done : (route.stops[replayIndex] ? replayIndex : 0);
  const stop = route.stops[index];
  const scope = stop.types[0].startsWith("w") ? "world" : "bd";
  return { ...route, ...stop, band, scope, done, index };
}

export function scene(mascot, listen) {
  return `<div class="river"><img src="assets/river.svg" alt="">
    <button class="mascot-btn" data-action="bagha-say" aria-label="${listen}">${mascot("happy", 100, "bob")}</button>
    <span aria-hidden="true" class="river-listen">${listen}</span></div>`;
}

export function agePicker(lang, active) {
  const r = routes(lang), bn = lang === "bn";
  return `<section class="bands">
    <h2>${bn ? "তোমার বয়স কত?" : "How old are you?"}</h2>
    <p>${bn ? "বয়স বেছে নাও। পরে বদলাতে পারবে।" : "Choose your age group. You can change it later."}</p>
    ${bands.map(id => `<button data-band="${id}" aria-pressed="${active === id}">
      <b>${ageLabel(id, lang)}</b><span><strong>${r[id].name}</strong>${r[id].intro}</span><i aria-hidden="true">${active === id ? "✓" : "›"}</i>
    </button>`).join("")}
    <small>${bn ? "বয়সের তথ্য স্কুলে পাঠানো হয় না।" : "Your age group isn’t shared with your school."}</small>
  </section>`;
}

export function ageLabel(id, lang) {
  const age = id.replace("-", "–");
  return lang === "bn" ? age.replace(/\d/g, n => "০১২৩৪৫৬৭৮৯"[n]) : age;
}
