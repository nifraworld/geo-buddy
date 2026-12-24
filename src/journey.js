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
