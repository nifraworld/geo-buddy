// Original chapter scenery. Inline SVG keeps the route available offline.
export function panorama(chapter, mascot) {
  const air = chapter === 1;
  if (!chapter) return '<div class="voyage river"><img src="assets/river.svg" alt="">' + mascot("happy",96,"bob") + '</div>';
  return `<div class="voyage ${air ? "flight" : "ruins"}">
    <svg viewBox="0 0 600 220" aria-hidden="true">
      <defs><linearGradient id="horizon" x2="0" y2="1"><stop stop-color="${air ? "#54b9da" : "#ff9d69"}"/><stop offset="1" stop-color="#fff0bc"/></linearGradient></defs>
      <path fill="url(#horizon)" d="M0 0H600V220H0Z"/>
      <circle cx="470" cy="68" r="44" fill="#fff0a0"/>
      <path fill="#fff7e4" opacity=".88" d="M0 75Q35 30 72 56Q107-8 155 49Q184 39 219 75ZM378 92Q404 59 435 74Q476 27 512 67Q541 38 600 64V92"/>
      ${air ? `
      <path fill="#599bab" d="M0 220V149L116 83L207 164L311 106L384 144L482 77L600 171V220Z"/>
      <path fill="#fffdf3" d="M71 109L116 83L153 116L123 106L112 118L106 103ZM431 112L482 77L533 118L490 104L472 118L462 102Z"/>
      <path fill="#24687a" d="M0 160Q124 130 275 198Q478 112 600 154V220H0"/>
      <path fill="#124c55" d="M0 180Q100 159 256 220H0M600 151Q506 163 374 220H600"/>
      <ellipse cx="300" cy="175" rx="30" ry="33" fill="#ed8c29"/>
      <path fill="#c37938" d="M262 168H338L329 210H270Z"/>
      <path stroke="#583726" stroke-width="4" d="M265 177L245 75M335 177L355 75"/>
      <path fill="#de4739" d="M259 121C180 52 226 2 300 2S420 52 341 121Z"/>
      <path fill="#ffda65" d="M300 2Q216 15 272 121H328Q384 15 300 2"/>
      <path fill="#e65a35" d="M300 2Q268 15 290 121H310Q332 15 300 2"/>
      <path fill="#f2bc60" d="M254 171H346V185H254Z"/>` : `
      <path fill="#b75f42" d="M0 202L105 46L233 191L335 92L439 196L540 113L600 162V220H0"/>
      <path fill="#eeab4f" d="M0 202L105 46L144 186ZM208 207L335 92L359 193Z"/>
      <path fill="#e09351" d="M0 167Q162 137 301 183T600 148V220H0"/>
      <path fill="#95402e" d="M0 215Q102 160 316 189T600 177V220H0"/>
      <g fill="#682f31"><path d="M194 134H223V209H194ZM255 134H282V207H255ZM176 119H295V142H176ZM167 117L235 81L305 117Z"/>
      <path d="M404 189V130H469V189M412 131Q411 104 437 86Q460 101 462 131M394 192V103H403V192M471 192V103H480V192"/></g>
      <ellipse cx="356" cy="211" rx="47" ry="48" fill="#eb892b"/>
      <path fill="#c83527" d="M310 177L399 177L354 212Z"/>
      <path fill="#ffce88" d="M424 191V161Q437 136 449 161V191"/>
      `}
      <path d="M22 20Q41 20 48 32Q56 17 73 18M144 28Q153 28 161 37Q167 25 181 25" stroke="#214853" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>${mascot(air ? "wow" : "think",96,"bob")}
  </div>`;
}

// Postcard clues for landmarks whose usual name or fact gives the answer away.
export const clues = {
  "great-wall": ["The Great Wall · The longest wall ever built, over 20,000 km across mountains and deserts.", "মহাপ্রাচীর · মানুষের বানানো সবচেয়ে লম্বা দেয়াল, পাহাড় ও মরুভূমি পেরিয়ে ২০,০০০ কিমির বেশি।"],
  "forbidden-city": ["Forbidden City · A palace of emperors in Beijing, with almost 1,000 buildings.", "নিষিদ্ধ নগরী · বেইজিংয়ে সম্রাটদের প্রাসাদ, প্রায় ১,০০০টি ভবন নিয়ে।"],
  "terracotta": ["Terracotta Army · 8,000 clay soldiers buried near Xi’an to guard an emperor. Each face is different.", "টেরাকোটা সেনাবাহিনী · শিয়ান শহরের কাছে এক সম্রাটকে পাহারা দিতে মাটির নিচে ৮,০০০ মাটির সৈনিক। প্রতিটির মুখ আলাদা।"],
  "mount-fuji": ["Mount Fuji · A volcano with a snowy top. You can see it from Tokyo on a clear day.", "ফুজি পর্বত · চূড়ায় তুষার ঢাকা এক আগ্নেয়গিরি। আকাশ পরিষ্কার থাকলে টোকিও থেকেও দেখা যায়।"],
  "himeji": ["Himeji Castle · A white castle nicknamed the White Heron. Samurai once guarded it.", "হিমেজি দুর্গ · সাদা দুর্গ, ডাকনাম ‘সাদা বক’। একসময় সামুরাইরা পাহারা দিত।"],
  "hungarian-parliament": ["Parliament in Budapest · A lace-like palace on the Danube with 691 rooms.", "বুদাপেস্টের পার্লামেন্ট · দানিউব নদীর তীরে লেসের মতো কারুকাজের প্রাসাদ, ৬৯১টি কক্ষ।"],
  "niagara": ["Niagara Falls · Three waterfalls on a border. The biggest, Horseshoe Falls, is mostly on the Ontario side.", "নায়াগ্রা জলপ্রপাত · সীমান্তে তিন জলপ্রপাত। সবচেয়ে বড় হর্সশু ফলসের বেশির ভাগ অন্টারিওর দিকে।"],
  "banff": ["Banff National Park · Turquoise lakes and snowy Rocky Mountain peaks in Alberta.", "ব্যানফ জাতীয় উদ্যান · আলবার্টায় ফিরোজা হ্রদ ও রকি পর্বতের তুষার-চূড়া।"],
  "iguazu": ["Iguazú Falls · About 275 waterfalls side by side on a border. Most are in the land of tango.", "ইগুয়াসু জলপ্রপাত · সীমান্তে পাশাপাশি প্রায় ২৭৫টি জলপ্রপাত। বেশির ভাগই ট্যাঙ্গো নাচের দেশে।"],
  "milford": ["Milford Sound · A fjord with waterfalls, seals and dolphins, in the land of the kiwi bird.", "মিলফোর্ড সাউন্ড · ঝরনা, সিল ও ডলফিনের ফিয়র্ড, কিউই পাখির দেশে।"],
  "india-gate": ["A 42-metre arch in Delhi · It remembers soldiers who died in the First World War.", "দিল্লির ৪২ মিটার তোরণ · প্রথম বিশ্বযুদ্ধে নিহত সৈনিকদের স্মৃতিতে বানানো।"],
  "panama-canal": ["A famous canal · Ships use it to cross Central America between two oceans.", "এক বিখ্যাত খাল · জাহাজ এই পথে মধ্য আমেরিকা পেরিয়ে এক মহাসাগর থেকে আরেকটিতে যায়।"],
  "lalbagh": ["Lalbagh Fort · A Mughal fort near the Buriganga river that was never finished.", "লালবাগ কেল্লা · বুড়িগঙ্গা নদীর কাছে মুঘল দুর্গ, কখনও শেষ হয়নি।"],
  "ahsan-manzil": ["Ahsan Manzil · The Pink Palace on the Buriganga river, once home to the Nawabs.", "আহসান মঞ্জিল · বুড়িগঙ্গার তীরে গোলাপি প্রাসাদ, একসময় নবাবদের বাড়ি।"],
};
