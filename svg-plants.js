/**
 * MY FARM - Trình tạo đồ họa SVG cho từng giống cây qua 5 giai đoạn phát triển
 */
window.MyFarmSVG = (function () {
  let gradSeq = 0;

  function renderSoilBase(moisture) {
    gradSeq += 1;
    const gid = `soilGrad-${gradSeq}`;
    const soilColor = moisture > 70 ? "#5c3a21" : moisture > 45 ? "#784c2b" : "#9c6b43";
    const soilRim = moisture > 70 ? "#472c18" : "#613c20";
    return `
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${soilColor}"/>
          <stop offset="100%" stop-color="${soilRim}"/>
        </linearGradient>
      </defs>
      <!-- Drip irrigation line -->
      <path d="M 18 148 Q 100 142 182 148" stroke="#334155" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="145" r="2.2" fill="#38bdf8"/>
      <circle cx="100" cy="144" r="2.2" fill="#38bdf8"/>
      <circle cx="140" cy="145" r="2.2" fill="#38bdf8"/>
      <!-- Raised organic bed -->
      <ellipse cx="100" cy="156" rx="76" ry="20" fill="url(#${gid})" stroke="#3f2715" stroke-width="1.5"/>
      <ellipse cx="100" cy="151" rx="68" ry="13" fill="${soilColor}" opacity="0.7"/>
      <circle cx="62" cy="152" r="1.8" fill="#3f2715" opacity="0.45"/>
      <circle cx="84" cy="158" r="2.2" fill="#3f2715" opacity="0.35"/>
      <circle cx="122" cy="154" r="1.6" fill="#3f2715" opacity="0.4"/>
      <circle cx="138" cy="149" r="2" fill="#3f2715" opacity="0.35"/>
    `;
  }

  function renderSeeds(accent) {
    return `
      <g class="plant-sway">
        <ellipse cx="78" cy="148" rx="4.5" ry="2.8" fill="#d97706" stroke="#78350f" stroke-width="1"/>
        <ellipse cx="100" cy="146" rx="4.5" ry="2.8" fill="#d97706" stroke="#78350f" stroke-width="1"/>
        <ellipse cx="122" cy="148" rx="4.5" ry="2.8" fill="#d97706" stroke="#78350f" stroke-width="1"/>
        <path d="M 100 143 Q 102 135 107 132" stroke="${accent}" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>
    `;
  }

  function renderSprout(color, accent) {
    return `
      <g class="plant-sway">
        ${[74, 100, 126].map((x, idx) => `
          <g transform="translate(${x}, ${idx === 1 ? 145 : 147})">
            <path d="M 0 0 Q 0 -16 0 -22" stroke="${accent}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <ellipse cx="-7" cy="-22" rx="7" ry="4" transform="rotate(-22 -7 -22)" fill="${color}"/>
            <ellipse cx="7" cy="-22" rx="7" ry="4" transform="rotate(22 7 -22)" fill="${color}"/>
          </g>
        `).join("")}
      </g>
    `;
  }

  function renderBrassica(stageKey, color, accent) {
    if (stageKey === "seedling") {
      return `
        <g class="plant-sway">
          ${[70, 100, 130].map((x, i) => `
            <g transform="translate(${x}, ${i === 1 ? 145 : 148}) scale(${i === 1 ? 1 : 0.85})">
              <path d="M 0 0 L -2 -26" stroke="#bbf7d0" stroke-width="3.5" stroke-linecap="round"/>
              <path d="M 0 0 L 2 -26" stroke="#bbf7d0" stroke-width="3.5" stroke-linecap="round"/>
              <ellipse cx="-10" cy="-28" rx="10" ry="14" transform="rotate(-28 -10 -28)" fill="${color}"/>
              <ellipse cx="10" cy="-28" rx="10" ry="14" transform="rotate(28 10 -28)" fill="${color}"/>
              <ellipse cx="0" cy="-34" rx="8" ry="12" fill="#4ade80"/>
            </g>
          `).join("")}
        </g>
      `;
    }
    const scale = stageKey === "harvest" ? 1.16 : 0.96;
    return `
      <g class="plant-sway" transform="translate(100, 147) scale(${scale}) translate(-100, -147)">
        ${[68, 100, 132].map((x, i) => `
          <g transform="translate(${x}, ${i === 1 ? 146 : 149})">
            <path d="M -3 0 Q -8 -20 -16 -38" stroke="#dcfce7" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <path d="M 3 0 Q 8 -20 16 -38" stroke="#dcfce7" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <path d="M 0 0 L 0 -44" stroke="#ecfdf5" stroke-width="5" stroke-linecap="round"/>
            <ellipse cx="-17" cy="-42" rx="12" ry="18" transform="rotate(-24 -17 -42)" fill="${accent}"/>
            <ellipse cx="17" cy="-42" rx="12" ry="18" transform="rotate(24 17 -42)" fill="${accent}"/>
            <ellipse cx="-8" cy="-48" rx="11" ry="17" transform="rotate(-10 -8 -48)" fill="${color}"/>
            <ellipse cx="8" cy="-48" rx="11" ry="17" transform="rotate(10 8 -48)" fill="${color}"/>
            <ellipse cx="0" cy="-54" rx="10" ry="15" fill="#4ade80"/>
            ${stageKey === "harvest" ? `<circle cx="0" cy="-56" r="2.5" fill="#fef08a" opacity="0.9"/>` : ""}
          </g>
        `).join("")}
      </g>
    `;
  }

  function renderLettuce(stageKey, color, accent) {
    if (stageKey === "seedling") {
      return `
        <g class="plant-sway">
          ${[72, 100, 128].map((x) => `
            <g transform="translate(${x}, 146)">
              <circle cx="-10" cy="-12" r="10" fill="${accent}"/>
              <circle cx="10" cy="-12" r="10" fill="${accent}"/>
              <circle cx="0" cy="-16" r="11" fill="${color}"/>
              <circle cx="0" cy="-12" r="7" fill="#bef264"/>
            </g>
          `).join("")}
        </g>
      `;
    }
    const r = stageKey === "harvest" ? 1.15 : 0.94;
    return `
      <g class="plant-sway" transform="translate(100, 146) scale(${r}) translate(-100, -146)">
        ${[68, 132, 100].map((x, idx) => `
          <g transform="translate(${x}, ${idx === 2 ? 148 : 144}) scale(${idx === 2 ? 1.12 : 0.88})">
            <path d="M -24 -8 C -28 -26, -12 -36, 0 -30 C 12 -36, 28 -26, 24 -8 C 20 2, -20 2, -24 -8 Z" fill="${accent}"/>
            <path d="M -18 -10 C -22 -24, -8 -32, 0 -26 C 8 -32, 22 -24, 18 -10 C 14 -2, -14 -2, -18 -10 Z" fill="${color}"/>
            <path d="M -11 -12 C -14 -21, -5 -26, 0 -22 C 5 -26, 14 -21, 11 -12 C 8 -6, -8 -6, -11 -12 Z" fill="#bef264"/>
            <path d="M -6 -13 Q 0 -21 6 -13 Q 0 -9 -6 -13" fill="#ecfccb" opacity="0.7"/>
          </g>
        `).join("")}
      </g>
    `;
  }

  function renderWaterSpinach(stageKey, color, accent) {
    const count = stageKey === "seedling" ? 5 : stageKey === "vegetative" ? 7 : 9;
    const h = stageKey === "seedling" ? 36 : stageKey === "vegetative" ? 56 : 70;
    let stems = "";
    for (let i = 0; i < count; i++) {
      const x = 60 + (i * 80) / (count - 1);
      const lean = (i - (count - 1) / 2) * 4;
      const stemH = h + (i % 2 === 0 ? 6 : -4);
      stems += `
        <path d="M ${x} 148 Q ${x + lean * 0.5} ${148 - stemH * 0.5} ${x + lean} ${148 - stemH}" stroke="${accent}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M ${x + lean} ${148 - stemH} L ${x + lean - 7} ${148 - stemH - 14} L ${x + lean + 2} ${148 - stemH - 6} Z" fill="${color}"/>
        <path d="M ${x + lean * 0.7} ${148 - stemH * 0.68} L ${x + lean + 11} ${148 - stemH * 0.68 - 10} L ${x + lean * 0.7 + 1} ${148 - stemH * 0.68 - 1} Z" fill="#4ade80"/>
      `;
    }
    return `<g class="plant-sway">${stems}</g>`;
  }

  function renderTomato(stageKey, color, accent) {
    const trellis = `
      <line x1="65" y1="148" x2="95" y2="34" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>
      <line x1="135" y1="148" x2="105" y2="34" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>
      <line x1="78" y1="102" x2="122" y2="102" stroke="#ca8a04" stroke-width="2"/>
      <line x1="86" y1="68" x2="114" y2="68" stroke="#ca8a04" stroke-width="2"/>
    `;
    if (stageKey === "seedling") {
      return `${trellis}<g class="plant-sway">
        <path d="M 100 148 Q 95 120 100 94" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="86" cy="118" rx="11" ry="5.5" transform="rotate(-18 86 118)" fill="#22c55e"/>
        <ellipse cx="114" cy="108" rx="11" ry="5.5" transform="rotate(18 114 108)" fill="#22c55e"/>
        <ellipse cx="92" cy="94" rx="9" ry="5" transform="rotate(-12 92 94)" fill="#4ade80"/>
      </g>`;
    }
    const isHarvest = stageKey === "harvest";
    const fruits = isHarvest
      ? `<circle cx="80" cy="88" r="6.5" fill="#ef4444"/><circle cx="78" cy="86" r="1.8" fill="#fecaca"/>
         <circle cx="90" cy="96" r="6" fill="#dc2626"/>
         <circle cx="118" cy="76" r="6.5" fill="#ef4444"/><circle cx="116" cy="74" r="1.8" fill="#fecaca"/>
         <circle cx="110" cy="112" r="6" fill="#f97316"/>
         <circle cx="84" cy="118" r="6" fill="#ef4444"/>`
      : `<circle cx="82" cy="86" r="4" fill="#facc15"/><circle cx="116" cy="74" r="4" fill="#facc15"/>
         <circle cx="88" cy="112" r="4.5" fill="#84cc16"/><circle cx="112" cy="104" r="4.5" fill="#84cc16"/>`;

    return `
      ${trellis}
      <g class="plant-sway">
        <path d="M 100 148 Q 92 110 102 74 Q 108 55 98 44" stroke="#15803d" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="80" cy="122" rx="13" ry="6.5" transform="rotate(-18 80 122)" fill="#16a34a"/>
        <ellipse cx="119" cy="110" rx="13" ry="6.5" transform="rotate(15 119 110)" fill="#16a34a"/>
        <ellipse cx="82" cy="94" rx="12" ry="6" transform="rotate(-22 82 94)" fill="#22c55e"/>
        <ellipse cx="118" cy="82" rx="12" ry="6" transform="rotate(20 118 82)" fill="#22c55e"/>
        <ellipse cx="94" cy="60" rx="11" ry="5.5" transform="rotate(-10 94 60)" fill="#4ade80"/>
        ${fruits}
      </g>
    `;
  }

  function renderCucumber(stageKey) {
    const trellis = `
      <rect x="64" y="42" width="72" height="106" fill="none" stroke="#a3e635" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.65"/>
      <line x1="64" y1="42" x2="64" y2="148" stroke="#92400e" stroke-width="3"/>
      <line x1="136" y1="42" x2="136" y2="148" stroke="#92400e" stroke-width="3"/>
      <line x1="62" y1="42" x2="138" y2="42" stroke="#92400e" stroke-width="3"/>
    `;
    if (stageKey === "seedling") {
      return `${trellis}<g class="plant-sway">
        <path d="M 100 148 Q 108 122 94 96" stroke="#15803d" stroke-width="3.5" fill="none"/>
        <path d="M 94 96 Q 82 88 76 94" stroke="#4ade80" stroke-width="1.5" fill="none"/>
        <polygon points="86,118 72,110 74,126" fill="#22c55e"/>
        <polygon points="108,108 124,100 120,118" fill="#16a34a"/>
      </g>`;
    }
    const isHarvest = stageKey === "harvest";
    return `
      ${trellis}
      <g class="plant-sway">
        <path d="M 100 148 Q 112 115 92 84 Q 82 64 106 48" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
        <polygon points="94,124 72,112 76,134" fill="#16a34a"/>
        <polygon points="108,100 128,88 124,112" fill="#22c55e"/>
        <polygon points="90,78 68,66 74,88" fill="#16a34a"/>
        <polygon points="104,58 124,48 120,70" fill="#22c55e"/>
        ${isHarvest ? `
          <rect x="78" y="96" width="8" height="24" rx="4" fill="#10b981" stroke="#065f46" stroke-width="1"/>
          <rect x="115" y="72" width="8" height="26" rx="4" fill="#059669" stroke="#064e3b" stroke-width="1"/>
          <rect x="94" y="60" width="7.5" height="22" rx="3.7" fill="#10b981" stroke="#065f46" stroke-width="1"/>
        ` : `
          <circle cx="82" cy="100" r="4" fill="#facc15"/>
          <circle cx="118" cy="74" r="4" fill="#facc15"/>
          <rect x="95" y="68" width="5" height="12" rx="2.5" fill="#84cc16"/>
        `}
      </g>
    `;
  }

  function renderSpinachOrAmaranth(stageKey, color, accent, isRed) {
    const scale = stageKey === "seedling" ? 0.72 : stageKey === "vegetative" ? 0.95 : 1.12;
    const leafCenter = isRed ? "#f472b6" : "#34d399";
    return `
      <g class="plant-sway" transform="translate(100, 146) scale(${scale}) translate(-100, -146)">
        ${[70, 100, 130].map((x, idx) => `
          <g transform="translate(${x}, ${idx === 1 ? 147 : 149})">
            <path d="M 0 0 L -12 -28" stroke="${accent}" stroke-width="2.5"/>
            <path d="M 0 0 L 12 -28" stroke="${accent}" stroke-width="2.5"/>
            <path d="M 0 0 L 0 -34" stroke="${accent}" stroke-width="2.8"/>
            <ellipse cx="-14" cy="-32" rx="9" ry="12" transform="rotate(-24 -14 -32)" fill="${accent}"/>
            <ellipse cx="14" cy="-32" rx="9" ry="12" transform="rotate(24 14 -32)" fill="${accent}"/>
            <ellipse cx="0" cy="-40" rx="10" ry="13" fill="${color}"/>
            <ellipse cx="0" cy="-39" rx="5" ry="7" fill="${leafCenter}" opacity="0.65"/>
          </g>
        `).join("")}
      </g>
    `;
  }

  function renderHerbs(stageKey, color, accent) {
    const h = stageKey === "seedling" ? 0.72 : stageKey === "vegetative" ? 0.95 : 1.1;
    return `
      <g class="plant-sway" transform="translate(100, 147) scale(${h}) translate(-100, -147)">
        <!-- Chives/Scallions left -->
        <path d="M 68 148 Q 64 114 58 92" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M 74 148 Q 74 110 75 84" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M 80 148 Q 84 118 88 96" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <!-- Basil bush right -->
        <path d="M 118 148 L 118 106" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="104" cy="120" rx="10" ry="6" transform="rotate(-20 104 120)" fill="${color}"/>
        <ellipse cx="132" cy="120" rx="10" ry="6" transform="rotate(20 132 120)" fill="${color}"/>
        <ellipse cx="106" cy="104" rx="9" ry="5.5" transform="rotate(-15 106 104)" fill="#2dd4bf"/>
        <ellipse cx="130" cy="104" rx="9" ry="5.5" transform="rotate(15 130 104)" fill="#2dd4bf"/>
        <ellipse cx="118" cy="95" rx="8" ry="6" fill="#5eead4"/>
      </g>
    `;
  }

  function renderPlant(crop, stageKey, moisture, options = {}) {
    if (!crop) {
      return `
        <svg viewBox="0 0 200 180" class="plant-svg" aria-label="Ô đất trống sẵn sàng gieo giống">
          ${renderSoilBase(moisture ?? 62)}
          <g opacity="0.75">
            <circle cx="100" cy="100" r="26" fill="#dcfce7" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="4 4"/>
            <path d="M 100 88 L 100 112 M 88 100 L 112 100" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
          </g>
        </svg>
      `;
    }

    let plantMarkup = "";
    if (stageKey === "seed") {
      plantMarkup = renderSeeds(crop.accentColor);
    } else if (stageKey === "sprout") {
      plantMarkup = renderSprout(crop.color, crop.accentColor);
    } else {
      switch (crop.svgType) {
        case "leafy-brassica":
          plantMarkup = renderBrassica(stageKey, crop.color, crop.accentColor);
          break;
        case "lettuce-crisp":
          plantMarkup = renderLettuce(stageKey, crop.color, crop.accentColor);
          break;
        case "water-spinach":
          plantMarkup = renderWaterSpinach(stageKey, crop.color, crop.accentColor);
          break;
        case "cherry-tomato":
          plantMarkup = renderTomato(stageKey, crop.color, crop.accentColor);
          break;
        case "baby-cucumber":
          plantMarkup = renderCucumber(stageKey);
          break;
        case "spinach":
          plantMarkup = renderSpinachOrAmaranth(stageKey, crop.color, crop.accentColor, false);
          break;
        case "red-amaranth":
          plantMarkup = renderSpinachOrAmaranth(stageKey, crop.color, crop.accentColor, true);
          break;
        case "herbs-combo":
          plantMarkup = renderHerbs(stageKey, crop.color, crop.accentColor);
          break;
        default:
          plantMarkup = renderBrassica(stageKey, crop.color, crop.accentColor);
      }
    }

    const droplets = options.watering
      ? `<g class="water-drops">
           <path d="M 70 42 Q 73 50 70 53 Q 67 50 70 42 Z" fill="#38bdf8"/>
           <path d="M 100 32 Q 103 40 100 43 Q 97 40 100 32 Z" fill="#0ea5e9"/>
           <path d="M 130 46 Q 133 54 130 57 Q 127 54 130 46 Z" fill="#38bdf8"/>
         </g>`
      : "";

    const harvestSparkle = stageKey === "harvest"
      ? `<g class="harvest-sparkles">
           <path d="M 44 68 L 47 75 L 54 78 L 47 81 L 44 88 L 41 81 L 34 78 L 41 75 Z" fill="#facc15"/>
           <path d="M 156 58 L 158 63 L 163 65 L 158 67 L 156 72 L 154 67 L 149 65 L 154 63 Z" fill="#fbbf24"/>
         </g>`
      : "";

    return `
      <svg viewBox="0 0 200 180" class="plant-svg" aria-label="${crop.name} - ${stageKey}">
        ${renderSoilBase(moisture)}
        ${plantMarkup}
        ${droplets}
        ${harvestSparkle}
      </svg>
    `;
  }

  return { renderPlant };
})();
