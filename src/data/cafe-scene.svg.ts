/**
 * Clean, original, label-free geometric editorial SVG illustration for Writing E1 and Oral O3.
 * Depicts: outdoor Italian café terrace (striped awning, facade arch, potted plant, pavement),
 * two students (woman on left reading an open book, man on right looking at and holding a smartphone)
 * seated at a café table with two espresso/coffee cups on saucers and a croissant on a plate.
 * Zero text labels inside the artwork; accessible title/desc is non-spoiling.
 */
export const CAFE_SCENE_SVG = `<svg viewBox="0 0 680 390" width="680" height="390" role="img" aria-labelledby="cafe-scene-title cafe-scene-desc" class="exam-scene-svg" xmlns="http://www.w3.org/2000/svg">
  <title id="cafe-scene-title">Illustrazione per la prova di descrizione</title>
  <desc id="cafe-scene-desc">Scena illustrata in stile editoriale per l'esercizio di descrizione: ambiente esterno con un tavolo, due persone sedute e alcuni oggetti sul tavolo.</desc>

  <!-- Sky & outdoor background -->
  <rect x="0" y="0" width="680" height="270" fill="#ECEAE2"/>
  <!-- Sidewalk / terrace paving -->
  <rect x="0" y="270" width="680" height="120" fill="#DCD7C9"/>
  <line x1="0" y1="270" x2="680" y2="270" stroke="#B7B09E" stroke-width="2"/>
  <line x1="0" y1="312" x2="680" y2="312" stroke="#CEC8B8" stroke-width="1"/>
  <line x1="0" y1="355" x2="680" y2="355" stroke="#CEC8B8" stroke-width="1"/>

  <!-- Cafe building facade (left & center) -->
  <rect x="34" y="54" width="430" height="216" fill="#F7F5EE" stroke="#9C9584" stroke-width="2"/>
  <!-- Arched cafe window -->
  <path d="M90 270 V142 A68 68 0 0 1 226 142 V270 Z" fill="#DFE7EC" stroke="#858E94" stroke-width="2"/>
  <line x1="158" y1="74" x2="158" y2="270" stroke="#858E94" stroke-width="2"/>
  <line x1="90" y1="172" x2="226" y2="172" stroke="#858E94" stroke-width="2"/>
  <!-- Cafe glass door -->
  <rect x="276" y="108" width="134" height="162" fill="#E4EAEF" stroke="#858E94" stroke-width="2"/>
  <line x1="343" y1="108" x2="343" y2="270" stroke="#858E94" stroke-width="2"/>
  <circle cx="333" cy="196" r="3.5" fill="#5D594F"/>
  <circle cx="353" cy="196" r="3.5" fill="#5D594F"/>

  <!-- Striped cafe awning (clearly signals outdoor cafe, no text) -->
  <g stroke="#5F4336" stroke-width="1.5">
    <polygon points="24,54 474,54 494,104 4,104" fill="#9B3B2E"/>
    <polygon points="80,54 136,54 140,104 72,104" fill="#F5EFE2"/>
    <polygon points="192,54 248,54 252,104 188,104" fill="#F5EFE2"/>
    <polygon points="304,54 360,54 366,104 302,104" fill="#F5EFE2"/>
    <polygon points="416,54 468,54 486,104 420,104" fill="#F5EFE2"/>
  </g>
  <!-- Awning scalloped edge -->
  <path d="M4 104 Q24 118 44 104 Q64 118 84 104 Q104 118 124 104 Q144 118 164 104 Q184 118 204 104 Q224 118 244 104 Q264 118 284 104 Q304 118 324 104 Q344 118 364 104 Q384 118 404 104 Q424 118 444 104 Q464 118 494 104" fill="none" stroke="#5F4336" stroke-width="2"/>

  <!-- Outdoor tree & planter on the right (outdoor setting) -->
  <rect x="556" y="218" width="66" height="52" rx="4" fill="#A66D4F" stroke="#5A3B2B" stroke-width="2"/>
  <rect x="550" y="210" width="78" height="12" rx="2" fill="#BA7E5E" stroke="#5A3B2B" stroke-width="2"/>
  <rect x="583" y="152" width="12" height="58" fill="#6F533E"/>
  <circle cx="589" cy="126" r="44" fill="#6C8A67" stroke="#455E41" stroke-width="2"/>
  <circle cx="562" cy="146" r="24" fill="#7C9A76" stroke="#455E41" stroke-width="1.5"/>
  <circle cx="614" cy="144" r="26" fill="#5D7B59" stroke="#455E41" stroke-width="1.5"/>

  <!-- Sun in upper right sky (outdoor cue) -->
  <circle cx="612" cy="48" r="20" fill="#E9C76B" stroke="#C4A042" stroke-width="1.5"/>

  <!-- Left chair -->
  <g stroke="#3F3C36" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M126 208 V352"/>
    <path d="M126 286 H208 V352"/>
    <path d="M142 286 L132 352"/>
    <path d="M196 286 L206 352"/>
    <rect x="122" y="278" width="90" height="10" rx="3" fill="#6B5E50" stroke="#3F3C36" stroke-width="2"/>
  </g>

  <!-- Right chair -->
  <g stroke="#3F3C36" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M554 208 V352"/>
    <path d="M554 286 H472 V352"/>
    <path d="M538 286 L548 352"/>
    <path d="M484 286 L474 352"/>
    <rect x="468" y="278" width="90" height="10" rx="3" fill="#6B5E50" stroke="#3F3C36" stroke-width="2"/>
  </g>

  <!-- LEFT PERSON: Woman student reading an open book -->
  <g id="person-left">
    <!-- Legs & shoes -->
    <path d="M168 286 L220 296 L232 346" stroke="#2D4356" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M158 288 L208 302 L212 348" stroke="#38536B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <ellipse cx="238" cy="350" rx="14" ry="6" fill="#2B2A28"/>
    <ellipse cx="218" cy="352" rx="13" ry="6" fill="#3D3A36"/>
    <!-- Hair back -->
    <path d="M142 150 C128 168 132 214 146 226 L186 224 C194 202 194 166 182 150 Z" fill="#463125"/>
    <!-- Torso / sweater -->
    <path d="M144 214 C144 198 188 198 196 218 L202 284 H140 Z" fill="#2F6B60" stroke="#224D45" stroke-width="2"/>
    <!-- Neck & Head -->
    <rect x="160" y="182" width="14" height="18" rx="4" fill="#EAC1A4"/>
    <circle cx="168" cy="164" r="22" fill="#EAC1A4" stroke="#8C6348" stroke-width="1.8"/>
    <!-- Hair front / bangs -->
    <path d="M146 160 C148 138 186 136 190 158 C180 150 162 150 146 160 Z" fill="#463125"/>
    <!-- Eye looking down toward book -->
    <path d="M174 165 Q179 169 183 166" fill="none" stroke="#362820" stroke-width="2" stroke-linecap="round"/>
    <!-- Gentle smile -->
    <path d="M174 176 Q180 179 184 175" fill="none" stroke="#8C5B44" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Arms holding open book -->
    <path d="M164 216 L204 238 L228 228" stroke="#2F6B60" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="228" cy="228" r="7" fill="#EAC1A4" stroke="#8C6348" stroke-width="1.5"/>
    <!-- Open book (distinctly visible above table edge) -->
    <g transform="translate(216, 188) rotate(-8)">
      <!-- Left cover & page -->
      <path d="M0 10 L26 2 L28 42 L2 48 Z" fill="#FAF8F2" stroke="#3A4A58" stroke-width="2"/>
      <!-- Right cover & page -->
      <path d="M26 2 L54 12 L52 50 L28 42 Z" fill="#FFFDF8" stroke="#3A4A58" stroke-width="2"/>
      <!-- Book spine & blue outer jacket -->
      <path d="M-2 12 L26 4 L56 14 L54 52 L28 44 L0 50 Z" fill="none" stroke="#2E547A" stroke-width="2.5"/>
      <!-- Printed page lines (no real words) -->
      <line x1="6" y1="16" x2="21" y2="11" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="6" y1="23" x2="21" y2="18" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="6" y1="30" x2="21" y2="25" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="33" y1="13" x2="48" y2="18" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="33" y1="20" x2="48" y2="25" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="33" y1="27" x2="48" y2="32" stroke="#9AA3AB" stroke-width="1.5"/>
    </g>
    <!-- Second hand stabilizing book -->
    <circle cx="250" cy="222" r="6.5" fill="#EAC1A4" stroke="#8C6348" stroke-width="1.5"/>
  </g>

  <!-- RIGHT PERSON: Man student using a smartphone -->
  <g id="person-right">
    <!-- Legs & shoes -->
    <path d="M512 286 L462 296 L450 346" stroke="#3E4348" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M522 288 L472 304 L468 348" stroke="#4D5359" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <ellipse cx="444" cy="350" rx="14" ry="6" fill="#2A2927"/>
    <ellipse cx="464" cy="352" rx="13" ry="6" fill="#3C3B38"/>
    <!-- Torso / shirt -->
    <path d="M484 218 C492 198 536 198 536 214 L540 284 H478 Z" fill="#3D5A80" stroke="#283D58" stroke-width="2"/>
    <!-- Neck & Head -->
    <rect x="504" y="182" width="14" height="18" rx="4" fill="#E3B697"/>
    <circle cx="510" cy="164" r="22" fill="#E3B697" stroke="#845C42" stroke-width="1.8"/>
    <!-- Short dark hair -->
    <path d="M488 158 C490 137 528 136 534 156 C534 164 530 172 526 174 C526 162 522 152 508 152 C498 152 492 156 488 158 Z" fill="#2E2622"/>
    <!-- Eye looking down at phone -->
    <path d="M495 166 Q500 170 504 166" fill="none" stroke="#2C221D" stroke-width="2" stroke-linecap="round"/>
    <!-- Neutral attentive mouth -->
    <path d="M495 176 Q500 178 505 176" fill="none" stroke="#7E523B" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Arms holding smartphone -->
    <path d="M514 216 L474 238 L448 222" stroke="#3D5A80" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <!-- Smartphone held in hands, clearly visible screen glow -->
    <g transform="translate(426, 186) rotate(12)">
      <rect x="0" y="0" width="22" height="38" rx="4" fill="#22262C" stroke="#111317" stroke-width="1.8"/>
      <rect x="3" y="4" width="16" height="29" rx="1.5" fill="#CFE7F5"/>
      <!-- Subtle screen lines -->
      <line x1="6" y1="10" x2="16" y2="10" stroke="#7AA2BC" stroke-width="1.6"/>
      <line x1="6" y1="16" x2="14" y2="16" stroke="#7AA2BC" stroke-width="1.6"/>
      <line x1="6" y1="22" x2="16" y2="22" stroke="#7AA2BC" stroke-width="1.6"/>
    </g>
    <!-- Hands gripping smartphone -->
    <circle cx="445" cy="222" r="7" fill="#E3B697" stroke="#845C42" stroke-width="1.5"/>
    <circle cx="430" cy="214" r="6" fill="#E3B697" stroke="#845C42" stroke-width="1.5"/>
  </g>

  <!-- CAFE TABLE (center foreground) -->
  <g id="cafe-table">
    <!-- Pedestal leg & base -->
    <rect x="334" y="264" width="12" height="86" fill="#3F3C36"/>
    <path d="M294 352 Q340 342 386 352" fill="none" stroke="#3F3C36" stroke-width="7" stroke-linecap="round"/>
    <!-- Tabletop -->
    <rect x="218" y="252" width="244" height="14" rx="4" fill="#F4F1E8" stroke="#4D483F" stroke-width="2.2"/>
    <rect x="224" y="266" width="232" height="5" fill="#C9C2B2"/>
  </g>

  <!-- ITEMS ON TABLE: Two cups (left & right) + one croissant on a plate (center) -->
  <g id="table-items">
    <!-- Cup 1 (left) -->
    <ellipse cx="272" cy="252" rx="22" ry="4" fill="#FFFFFF" stroke="#57534B" stroke-width="1.8"/>
    <path d="M258 232 H286 L283 250 H261 Z" fill="#FFFFFF" stroke="#57534B" stroke-width="2" stroke-linejoin="round"/>
    <path d="M286 236 C294 236 294 246 284 246" fill="none" stroke="#57534B" stroke-width="2"/>
    <!-- Subtle steam above cup 1 -->
    <path d="M267 226 Q264 220 268 214" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M276 225 Q279 219 275 213" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>

    <!-- Plate & Croissant (center) -->
    <ellipse cx="342" cy="251" rx="34" ry="5.5" fill="#FFFFFF" stroke="#57534B" stroke-width="1.8"/>
    <!-- Distinct curved croissant shape -->
    <path d="M316 246 C318 232 332 225 342 225 C352 225 366 232 368 246 C363 249 356 247 353 244 C347 247 337 247 331 244 C328 247 321 249 316 246 Z" fill="#D59445" stroke="#7A4C1A" stroke-width="2" stroke-linejoin="round"/>
    <!-- Croissant segment creases -->
    <path d="M333 227 Q331 236 333 244" fill="none" stroke="#8C5820" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M351 227 Q353 236 351 244" fill="none" stroke="#8C5820" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M342 226 V245" fill="none" stroke="#A66B2A" stroke-width="1.4" stroke-linecap="round"/>

    <!-- Cup 2 (right) -->
    <ellipse cx="412" cy="252" rx="22" ry="4" fill="#FFFFFF" stroke="#57534B" stroke-width="1.8"/>
    <path d="M398 232 H426 L423 250 H401 Z" fill="#FFFFFF" stroke="#57534B" stroke-width="2" stroke-linejoin="round"/>
    <path d="M398 236 C390 236 390 246 400 246" fill="none" stroke="#57534B" stroke-width="2"/>
    <!-- Subtle steam above cup 2 -->
    <path d="M408 226 Q405 220 409 214" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M417 225 Q420 219 416 213" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>
  </g>
</svg>`;
