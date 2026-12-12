/* ==========================================================================
   Hand-drawn style SVG assets for Chokkomi (real plushie proportions!) & Papa
   - Round mochi body, warm plush gray, cream-white belly
   - Wide-set shiny bead eyes for that signature blank & gentle look
   - 2 curved gill lines on the side, stubby rounded fins
   - Soft pink mouth with tiny white embroidered teeth on front/404 views
   ========================================================================== */

(function () {
  const C = {
    body: '#a3a5ac',       // warm plush gray
    bodyDark: '#878a92',
    belly: '#f3f0e8',      // cream white
    stroke: '#464950',     // soft charcoal hand-drawn outline
    gill: '#6b6e76',       // embroidered dark gray gill lines
    mouth: '#e6b2af',      // soft pink mouth
    teeth: '#ffffff',      // tiny white teeth
    eye: '#1c1e22',        // shiny black bead eyes
    papaBody: '#2b5982',   // deep plush petrol/navy blue (fresh & plump)
    papaBelly: '#f0ebe1',  // warm cream ivory belly
    papaStroke: '#1a3650',
    papaGill: '#162433',   // crisp 3 dark gill lines
    sweat: '#8bb8e8'
  };

  function eyesMarkup(mood, cx1, cx2, cy, r = 3.2) {
    if (mood === 'dawn') {
      // Sleeping closed eyes
      return `
        <path d="M ${cx1 - 4} ${cy} Q ${cx1} ${cy + 3.5} ${cx1 + 4} ${cy}" fill="none" stroke="${C.stroke}" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M ${cx2 - 4} ${cy} Q ${cx2} ${cy + 3.5} ${cx2 + 4} ${cy}" fill="none" stroke="${C.stroke}" stroke-width="1.9" stroke-linecap="round"/>
      `;
    }
    if (mood === 'sleepy') {
      // Half-lidded drowsy bead eyes
      return `
        <circle cx="${cx1}" cy="${cy + 1}" r="${r * 0.85}" fill="${C.eye}"/>
        <path d="M ${cx1 - 4.5} ${cy - 0.5} L ${cx1 + 4.5} ${cy - 0.5}" stroke="${C.body}" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${cx1 - 4.5} ${cy - 0.5} L ${cx1 + 4.5} ${cy - 0.5}" stroke="${C.stroke}" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="${cx2}" cy="${cy + 1}" r="${r * 0.85}" fill="${C.eye}"/>
        <path d="M ${cx2 - 4.5} ${cy - 0.5} L ${cx2 + 4.5} ${cy - 0.5}" stroke="${C.body}" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${cx2 - 4.5} ${cy - 0.5} L ${cx2 + 4.5} ${cy - 0.5}" stroke="${C.stroke}" stroke-width="1.5" stroke-linecap="round"/>
      `;
    }
    if (mood === 'grumpy') {
      // Slightly grumpy (> <) when woken up at dawn
      return `
        <path d="M ${cx1 - 3.5} ${cy - 2.2} L ${cx1 + 2.2} ${cy + 0.5} L ${cx1 - 3.5} ${cy + 3}" fill="none" stroke="${C.stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M ${cx2 + 3.5} ${cy - 2.2} L ${cx2 - 2.2} ${cy + 0.5} L ${cx2 + 3.5} ${cy + 3}" fill="none" stroke="${C.stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    }
    if (mood === 'nervous') {
      // Wide nervous eyes + sweat drop
      return `
        <circle cx="${cx1}" cy="${cy}" r="${r + 0.6}" fill="#ffffff" stroke="${C.stroke}" stroke-width="1.6"/>
        <circle cx="${cx1 + 0.6}" cy="${cy}" r="1.5" fill="${C.eye}"/>
        <circle cx="${cx2}" cy="${cy}" r="${r + 0.6}" fill="#ffffff" stroke="${C.stroke}" stroke-width="1.6"/>
        <circle cx="${cx2 + 0.6}" cy="${cy}" r="1.5" fill="${C.eye}"/>
        <path d="M ${cx2 + 8} ${cy - 11} Q ${cx2 + 12} ${cy - 5} ${cx2 + 8} ${cy - 2.5} Q ${cx2 + 4} ${cy - 5} ${cx2 + 8} ${cy - 11} Z"
              fill="${C.sweat}" stroke="${C.stroke}" stroke-width="1.1"/>
      `;
    }
    // Signature wide-set shiny black bead eyes
    return `
      <circle cx="${cx1}" cy="${cy}" r="${r}" fill="${C.eye}"/>
      <circle cx="${cx1 - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.32}" fill="#ffffff"/>
      <circle cx="${cx2}" cy="${cy}" r="${r}" fill="${C.eye}"/>
      <circle cx="${cx2 - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.32}" fill="#ffffff"/>
    `;
  }

  function zzzMarkup(x, y) {
    return `
      <text class="ck-z1" x="${x}" y="${y}" font-family="Georgia, serif" font-style="italic" font-size="11" fill="${C.stroke}" opacity="0.75">z</text>
      <text class="ck-z2" x="${x + 9}" y="${y - 7}" font-family="Georgia, serif" font-style="italic" font-size="13" fill="${C.stroke}" opacity="0.65">z</text>
    `;
  }

  function bubblesMarkup(x, y) {
    return `
      <circle class="ck-b1" cx="${x}" cy="${y}" r="3" fill="none" stroke="${C.bodyDark}" stroke-width="1.3"/>
      <circle class="ck-b2" cx="${x + 7}" cy="${y - 6}" r="2" fill="none" stroke="${C.bodyDark}" stroke-width="1.2"/>
    `;
  }

  const ChokkomiSVG = {
    // 1. Margin trace: stubby, plump rounded dorsal fin peeking from right edge
    finTrace(mood = 'active') {
      return `
        <svg width="56" height="68" viewBox="0 0 56 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${mood === 'dawn' ? zzzMarkup(15, 20) : ''}
          ${mood === 'active' ? bubblesMarkup(14, 24) : ''}
          <path d="M 56 20 C 38 19, 22 25, 21 36 C 20 46, 30 53, 56 53 Z"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 49 32 Q 37 33 31 38" stroke="${C.stroke}" stroke-width="1.15" stroke-linecap="round" opacity="0.3"/>
        </svg>
      `;
    },

    // 2. Margin trace: plump asymmetric rounded tail peeking from bottom edge
    tailTrace(mood = 'active') {
      return `
        <svg width="72" height="60" viewBox="0 0 72 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${mood === 'dawn' ? zzzMarkup(48, 18) : ''}
          ${mood === 'active' ? bubblesMarkup(50, 22) : ''}
          <path d="M 31 60 C 31 46, 28 38, 18 33 C 14 31, 16 25, 22 26 C 29 27, 34 32, 37 36 C 40 26, 44 13, 50 13 C 56 13, 57 22, 53 30 C 46 39, 44 47, 43 60 Z"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    },

    // 3. Peeking Chokkomi (front mochi face peeking up from bottom/side)
    peek(mood = 'active') {
      return `
        <svg width="112" height="94" viewBox="0 0 112 94" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${mood === 'dawn' ? zzzMarkup(82, 22) : ''}
          ${mood === 'active' ? bubblesMarkup(86, 26) : ''}
          <!-- Plump stubby dorsal fin on top -->
          <path d="M 51 22 C 49 11, 61 10, 63 22" fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Stubby side fins sticking out -->
          <path d="M 20 62 C 9 63, 7 73, 19 74" fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 92 62 C 103 63, 105 73, 93 74" fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Round mochi body (gray upper) -->
          <path d="M 18 94 C 16 54, 26 21, 56 21 C 86 21, 96 54, 94 94 Z"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Cream-white lower face/belly with arched boundary -->
          <path d="M 19 94 L 19 67 C 32 54, 80 54, 93 67 L 93 94 Z"
                fill="${C.belly}"/>
          <!-- Re-stroke outer contour cleanly -->
          <path d="M 18 94 C 16 54, 26 21, 56 21 C 86 21, 96 54, 94 94"
                fill="none" stroke="${C.stroke}" stroke-width="2.1" stroke-linecap="round"/>
          <!-- Subtle center seam on plush forehead -->
          <path d="M 56 23 L 56 54" stroke="${C.stroke}" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.22"/>
          <!-- Wide-set bead eyes on the gray upper area -->
          ${eyesMarkup(mood, 34, 78, 48, 3.1)}
          <!-- Soft pink mouth peeking near bottom -->
          <path d="M 33 80 Q 56 89 79 80 Q 77 88 56 91 Q 35 88 33 80 Z"
                fill="${C.mouth}" opacity="0.88"/>
          <!-- Tiny white embroidered teeth -->
          <path d="M 41 82 L 43.5 85.5 L 46 82.8" fill="${C.teeth}"/>
          <path d="M 66 82.8 L 68.5 85.5 L 71 82" fill="${C.teeth}"/>
          <path d="M 53 89.5 L 55.5 86.2 L 58 89.5" fill="${C.teeth}"/>
        </svg>
      `;
    },

    // 4. Full swimming Chokkomi (real side-view plushie: chubby teardrop, blunt white snout, 2 curved gills)
    swim() {
      return `
        <svg width="144" height="82" viewBox="0 0 144 82" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          ${bubblesMarkup(120, 22)}
          <!-- Asymmetric rounded tail fin (longer upper lobe, shorter lower lobe) -->
          <path d="M 36 42 C 26 39, 17 20, 22 16 C 26 13, 33 26, 39 34 C 33 43, 24 51, 21 53 C 18 55, 28 52, 38 48 Z"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Stubby plump dorsal fin -->
          <path d="M 62 24 C 58 10, 73 9, 78 23" fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Chubby mochi side body with blunt rounded snout -->
          <path d="M 34 42 C 36 24, 58 20, 86 22 C 110 24, 126 36, 126 46 C 126 57, 108 63, 80 63 C 52 63, 35 54, 34 42 Z"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Cream-white lower belly & blunt snout tip -->
          <path d="M 52 57 C 72 63, 109 62, 125 50 C 126 47, 126 43, 123 39 C 119 46, 112 52, 96 56 C 78 59, 62 58, 52 57 Z"
                fill="${C.belly}"/>
          <!-- Re-stroke body outline cleanly -->
          <path d="M 34 42 C 36 24, 58 20, 86 22 C 110 24, 126 36, 126 46 C 126 57, 108 63, 80 63 C 52 63, 35 54, 34 42 Z"
                fill="none" stroke="${C.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Stubby rounded pectoral fin -->
          <path d="M 76 54 C 70 64, 59 68, 56 64 C 54 60, 61 54, 68 52"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- 2 signature curved gill lines -->
          <path d="M 80 43 Q 82 50 89 53" fill="none" stroke="${C.gill}" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M 85 42 Q 87 49 94 52" fill="none" stroke="${C.gill}" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Shiny black bead eye -->
          <circle cx="106" cy="41" r="3.1" fill="${C.eye}"/>
          <circle cx="105" cy="40" r="1" fill="#ffffff"/>
        </svg>
      `;
    },

    // 5. 404 Lost Chokkomi (front round mochi view with head tilt, ?, pink mouth & tiny white teeth)
    lost404() {
      return `
        <svg class="ck-tilting" width="176" height="156" viewBox="0 0 176 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="길 잃은 쪼꼬미">
          <!-- Floating question mark -->
          <text x="128" y="34" font-family="Newsreader, Georgia, serif" font-size="26" font-weight="600" fill="${C.stroke}" opacity="0.78">?</text>
          <!-- Soft shadow -->
          <ellipse cx="88" cy="140" rx="46" ry="7" fill="${C.stroke}" opacity="0.08"/>
          <!-- Tail peeking slightly behind -->
          <path d="M 92 34 C 98 21, 108 22, 106 36" fill="${C.bodyDark}" stroke="${C.stroke}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
          <!-- Plump stubby dorsal fin -->
          <path d="M 80 38 C 77 22, 94 20, 96 38" fill="${C.body}" stroke="${C.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Stubby little side fins sticking out -->
          <path d="M 41 84 C 26 85, 25 97, 41 98" fill="${C.body}" stroke="${C.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 135 84 C 150 85, 151 97, 135 98" fill="${C.body}" stroke="${C.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Round mochi body (full circle/oval) -->
          <path d="M 40 86 C 39 54, 58 36, 88 36 C 118 36, 137 54, 136 86 C 135 116, 116 128, 88 128 C 60 128, 41 116, 40 86 Z"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Cream-white lower face & belly (arched split like the real plush) -->
          <path d="M 41 88 C 56 72, 120 72, 135 88 C 134 116, 115 127, 88 127 C 61 127, 42 116, 41 88 Z"
                fill="${C.belly}"/>
          <!-- Clean outer outline -->
          <path d="M 40 86 C 39 54, 58 36, 88 36 C 118 36, 137 54, 136 86 C 135 116, 116 128, 88 128 C 60 128, 41 116, 40 86 Z"
                fill="none" stroke="${C.stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Subtle plush center seam -->
          <path d="M 88 38 L 88 74" stroke="${C.stroke}" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.22"/>
          <!-- Wide-set shiny black bead eyes -->
          <circle cx="62" cy="67" r="4" fill="${C.eye}"/>
          <circle cx="60.8" cy="65.7" r="1.3" fill="#ffffff"/>
          <circle cx="114" cy="67" r="4" fill="${C.eye}"/>
          <circle cx="112.8" cy="65.7" r="1.3" fill="#ffffff"/>
          <!-- Soft pink embroidered mouth -->
          <path d="M 55 104 Q 88 113 121 104 Q 117 116 88 119 Q 59 116 55 104 Z"
                fill="${C.mouth}" opacity="0.9"/>
          <!-- Tiny cute white teeth -->
          <polygon points="66,106.5 70,111.5 74,107.5" fill="${C.teeth}"/>
          <polygon points="102,107.5 106,111.5 110,106.5" fill="${C.teeth}"/>
          <polygon points="84,118.2 88,113.5 92,118.2" fill="${C.teeth}"/>
          <polygon points="69,115.2 72.5,112 75.5,116.5" fill="${C.teeth}"/>
          <polygon points="100.5,116.5 103.5,112 107,115.2" fill="${C.teeth}"/>
        </svg>
      `;
    },

    // 6. Papa Shark (fresh, plump, deep navy blue, wide-set silent eyes, 3 crisp gills)
    papa() {
      return `
        <svg width="214" height="178" viewBox="0 0 214 178" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Plump rounded dorsal fin -->
          <path d="M 96 34 C 93 10, 118 8, 123 34" fill="${C.papaBody}" stroke="${C.papaStroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Sturdy side pectoral fins -->
          <path d="M 28 116 C 8 120, 6 138, 28 140" fill="${C.papaBody}" stroke="${C.papaStroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 186 116 C 206 120, 208 138, 186 140" fill="${C.papaBody}" stroke="${C.papaStroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Big, freshly-stuffed plump oval body -->
          <path d="M 24 178 C 20 96, 40 32, 107 30 C 174 28, 194 96, 190 178 Z"
                fill="${C.papaBody}" stroke="${C.papaStroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Warm cream-ivory lower belly with soft arched split -->
          <path d="M 32 178 L 32 134 C 58 112, 156 112, 182 134 L 182 178 Z"
                fill="${C.papaBelly}"/>
          <!-- Clean outer contour -->
          <path d="M 24 178 C 20 96, 40 32, 107 30 C 174 28, 194 96, 190 178"
                fill="none" stroke="${C.papaStroke}" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Subtle plush center forehead seam -->
          <path d="M 107 33 L 107 110" stroke="${C.papaStroke}" stroke-width="1" stroke-dasharray="2.5 3.5" opacity="0.24"/>
          <!-- Wide-set small, calm, unblinking black eyes (no eyebrows — silent stoic stare) -->
          <circle cx="52" cy="96" r="4.4" fill="${C.eye}"/>
          <circle cx="50.7" cy="94.6" r="1.3" fill="#ffffff"/>
          <circle cx="162" cy="96" r="4.4" fill="${C.eye}"/>
          <circle cx="160.7" cy="94.6" r="1.3" fill="#ffffff"/>
          <!-- 3 crisp embroidered gill lines on the side -->
          <path d="M 34 106 Q 31 114 35 122" fill="none" stroke="${C.papaGill}" stroke-width="2" stroke-linecap="round"/>
          <path d="M 41 107 Q 38 115 42 123" fill="none" stroke="${C.papaGill}" stroke-width="2" stroke-linecap="round"/>
          <path d="M 48 108 Q 45 116 49 124" fill="none" stroke="${C.papaGill}" stroke-width="2" stroke-linecap="round"/>
          <!-- Subtle quiet snout line -->
          <path d="M 94 134 Q 107 137 120 134" fill="none" stroke="${C.papaStroke}" stroke-width="1.5" stroke-linecap="round" opacity="0.38"/>
        </svg>
      `;
    },

    // 7. Chokkomi peeking out from behind Papa (round mochi head, wide-set bead eyes)
    behindPapa() {
      return `
        <svg width="88" height="84" viewBox="0 0 88 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M 49 24 C 48 15, 58 14, 60 24" fill="${C.body}" stroke="${C.stroke}" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M 20 84 C 19 48, 30 23, 54 23 C 74 23, 84 44, 84 84 Z"
                fill="${C.body}" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 22 84 L 22 62 C 34 52, 72 52, 83 62 L 83 84 Z"
                fill="${C.belly}"/>
          <path d="M 20 84 C 19 48, 30 23, 54 23 C 74 23, 84 44, 84 84"
                fill="none" stroke="${C.stroke}" stroke-width="2" stroke-linecap="round"/>
          <circle cx="36" cy="46" r="2.7" fill="${C.eye}"/>
          <circle cx="35.2" cy="45.1" r="0.9" fill="#ffffff"/>
          <circle cx="68" cy="46" r="2.7" fill="${C.eye}"/>
          <circle cx="67.2" cy="45.1" r="0.9" fill="#ffffff"/>
        </svg>
      `;
    },

    // Console ASCII Art Easter Egg
    printConsoleArt(is404 = false) {
      const art = [
        '          /\\',
        '      ___/  \\___',
        '    /  o      o  \\   < ' + (is404 ? '어… 여기도 길 잃었어…?' : '어… 여기 들어오면 안 되는데…'),
        '   (   \\vvvvvv/   )',
        '    \\____________/'
      ].join('\n');

      console.log(
        '%c' + art,
        'color: #7c8996; font-family: monospace; font-size: 12px; line-height: 1.35;'
      );
      console.log(
        '%c(쪼꼬미는 주인 몰래 여기 살고 있습니다. 못 본 척해 주세요.)',
        'color: #9b978d; font-style: italic; font-size: 11px;'
      );
    }
  };

  window.ChokkomiSVG = ChokkomiSVG;
})();
