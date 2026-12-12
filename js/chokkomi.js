/* ==========================================================================
   Chokkomi World Engine — Phases 2 & 3 (Static)
   - KST time-of-day mood (morning / active / sleepy / dawn)
   - Quiet margin traces (max 1 per page, hides on click)
   - Stare too long -> Chokkomi fidgets -> Papa appears silently -> both leave
   - Easter eggs: rapid-click "Vis/비스", console ASCII art, type "chokkomi"
   ========================================================================== */

(function () {
  if (!window.ChokkomiSVG) return;

  const SVG = window.ChokkomiSVG;
  let layer = null;
  let hourOverride = null;
  let activeTraceEl = null;
  let papaActive = false;
  let swimmingActive = false;
  let peekerActive = false;

  // --- KST Time & Mood ---
  function getKSTHour() {
    if (typeof hourOverride === 'number') return hourOverride;
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Seoul',
        hour: 'numeric',
        hour12: false
      }).formatToParts(new Date());
      const h = parseInt(parts.find(p => p.type === 'hour').value, 10);
      return Number.isNaN(h) ? new Date().getHours() : h % 24;
    } catch {
      return new Date().getHours();
    }
  }

  function getMood() {
    const h = getKSTHour();
    if (h >= 2 && h <= 5) return 'dawn';     // 수면 (zzz)
    if (h >= 6 && h <= 11) return 'morning'; // 오전 느릿
    if (h >= 12 && h <= 21) return 'active'; // 오후~저녁 활발
    return 'sleepy';                         // 밤 (22~01) 졸림
  }

  function floatClassFor(mood) {
    if (mood === 'active') return 'ck-float-active';
    if (mood === 'morning') return 'ck-float-slow';
    return 'ck-float-sleepy';
  }

  // --- Helper: Show temporary speech or symbol on an element ---
  function flashBubble(hostEl, text, duration = 2200) {
    let bubble = hostEl.querySelector('.ck-bubble-text');
    if (!bubble) {
      bubble = document.createElement('div');
      bubble.className = 'ck-bubble-text';
      hostEl.appendChild(bubble);
    }
    bubble.textContent = text;
    requestAnimationFrame(() => bubble.classList.add('is-shown'));
    setTimeout(() => bubble.classList.remove('is-shown'), duration);
  }

  function flashSymbol(hostEl, sym, duration = 900) {
    let el = hostEl.querySelector('.ck-symbol');
    if (!el) {
      el = document.createElement('div');
      el.className = 'ck-symbol';
      hostEl.appendChild(el);
    }
    el.textContent = sym;
    requestAnimationFrame(() => el.classList.add('is-shown'));
    setTimeout(() => el.classList.remove('is-shown'), duration);
  }

  // --- Papa Sequence (Stare too long) ---
  function triggerPapaSequence(sourceEl) {
    if (papaActive || !layer) return;
    papaActive = true;

    // Hide the stared-at Chokkomi first
    if (sourceEl) {
      sourceEl.classList.remove('is-visible', 'is-up');
      sourceEl.classList.add('is-hiding');
    }

    const papaEl = document.createElement('div');
    papaEl.className = 'ck-papa';
    papaEl.innerHTML = SVG.papa();
    // Papa does NOT react to clicks at all
    papaEl.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    const behindEl = document.createElement('div');
    behindEl.className = 'ck-behind-papa';
    behindEl.innerHTML = SVG.behindPapa();

    layer.appendChild(behindEl);
    layer.appendChild(papaEl);

    // 1. Papa glides in silently
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        papaEl.classList.add('is-here');
      });
    });

    // 2. Chokkomi peeks cautiously from behind Papa
    setTimeout(() => {
      behindEl.classList.add('is-peeking');
    }, 1700);

    // 3. Both leave slowly together
    setTimeout(() => {
      behindEl.classList.remove('is-peeking');
      behindEl.classList.add('is-leaving');
      papaEl.classList.remove('is-here');
      papaEl.classList.add('is-leaving');
    }, 6800);

    // 4. Cleanup
    setTimeout(() => {
      papaEl.remove();
      behindEl.remove();
      if (sourceEl && sourceEl === activeTraceEl) {
        sourceEl.remove();
        activeTraceEl = null;
      }
      papaActive = false;
    }, 9600);
  }

  // --- Attach Stare-Detector (Hovering too long) ---
  function attachStareDetector(el, getCurrentSvgSwap) {
    let fidgetTimer = null;
    let papaTimer = null;
    let fidgeting = false;

    function clearTimers() {
      if (fidgetTimer) clearTimeout(fidgetTimer);
      if (papaTimer) clearTimeout(papaTimer);
      fidgetTimer = null;
      papaTimer = null;
      if (fidgeting) {
        fidgeting = false;
        const inner = el.querySelector('.ck-inner');
        if (inner) inner.classList.remove('ck-fidgeting');
      }
    }

    el.addEventListener('mouseenter', () => {
      if (papaActive || el.classList.contains('is-hiding')) return;

      fidgetTimer = setTimeout(() => {
        if (papaActive || el.classList.contains('is-hiding')) return;
        fidgeting = true;
        const inner = el.querySelector('.ck-inner');
        if (inner) {
          inner.classList.add('ck-fidgeting');
          if (getCurrentSvgSwap) inner.innerHTML = getCurrentSvgSwap();
        }
        flashBubble(el, '어… 왜 자꾸 봐…', 2400);
      }, 2200);

      papaTimer = setTimeout(() => {
        clearTimers();
        triggerPapaSequence(el);
      }, 5000);
    });

    el.addEventListener('mouseleave', clearTimers);
    el.addEventListener('click', clearTimers);
  }

  // --- Phase 2: Quiet Margin Trace (max 1 per page) ---
  function spawnMarginTrace(forcedVariant) {
    if (!layer || papaActive) return;
    if (activeTraceEl) {
      activeTraceEl.remove();
      activeTraceEl = null;
    }

    const mood = getMood();
    const variants = ['right-fin', 'bottom-tail', 'left-peek'];
    const variant = forcedVariant || variants[Math.floor(Math.random() * variants.length)];

    const el = document.createElement('div');
    el.className = `ck-entity ck-trace ck-trace--${variant}`;

    const inner = document.createElement('div');
    inner.className = `ck-inner ${floatClassFor(mood)}`;

    if (variant === 'right-fin') {
      inner.innerHTML = SVG.finTrace(mood);
    } else if (variant === 'bottom-tail') {
      inner.innerHTML = SVG.tailTrace(mood);
    } else {
      inner.innerHTML = SVG.peek(mood);
    }

    el.appendChild(inner);
    layer.appendChild(el);
    activeTraceEl = el;

    // Gentle entrance
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.add('is-visible');
      });
    });

    // Click to hide (grumpy if woken at dawn)
    el.addEventListener('click', () => {
      if (el.classList.contains('is-hiding')) return;
      if (mood === 'dawn') {
        if (variant === 'left-peek') {
          inner.innerHTML = SVG.peek('grumpy');
        }
        flashBubble(el, '으으… 졸린데…', 900);
        setTimeout(() => {
          el.classList.remove('is-visible');
          el.classList.add('is-hiding');
        }, 700);
      } else {
        flashSymbol(el, '!', 500);
        setTimeout(() => {
          el.classList.remove('is-visible');
          el.classList.add('is-hiding');
        }, 160);
      }

      setTimeout(() => {
        el.remove();
        if (activeTraceEl === el) activeTraceEl = null;
      }, 1200);
    });

    // Long stare -> fidget -> Papa
    attachStareDetector(el, variant === 'left-peek' ? () => SVG.peek('nervous') : null);
  }

  // --- Easter Egg 1: Rapid-click "Vis" / "비스" -> Swim across ---
  function triggerSwim() {
    if (swimmingActive || !layer) return;
    swimmingActive = true;

    const swimmer = document.createElement('div');
    swimmer.className = 'ck-swimmer';
    swimmer.innerHTML = `<div class="ck-float-active">${SVG.swim()}</div>`;
    layer.appendChild(swimmer);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        swimmer.classList.add('is-swimming');
      });
    });

    setTimeout(() => {
      swimmer.remove();
      swimmingActive = false;
    }, 7800);
  }

  function setupVisRapidClick() {
    const triggers = [
      document.getElementById('vis-trigger'),
      document.getElementById('vis-trigger-ko')
    ].filter(Boolean);

    if (!triggers.length) return;

    let count = 0;
    let resetTimer = null;

    triggers.forEach((el) => {
      el.addEventListener('click', () => {
        count += 1;
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => { count = 0; }, 2200);

        if (count >= 5) {
          count = 0;
          triggerSwim();
        }
      });
    });
  }

  // --- Easter Egg 2: Type "chokkomi" anywhere -> Peek & greet ---
  function triggerTypedPeek() {
    if (peekerActive || papaActive || !layer) return;
    peekerActive = true;

    const mood = getMood();
    const peeker = document.createElement('div');
    peeker.className = 'ck-peeker';

    const inner = document.createElement('div');
    inner.className = `ck-inner ${floatClassFor(mood)}`;
    inner.innerHTML = SVG.peek(mood);
    peeker.appendChild(inner);
    layer.appendChild(peeker);

    const greeting =
      mood === 'dawn' ? '졸린데… 불렀어…?' :
      mood === 'sleepy' ? '음… 불렀어…?' :
      mood === 'morning' ? '…어, 불렀어?' :
      '어! 불렀어?';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        peeker.classList.add('is-up');
        setTimeout(() => flashBubble(peeker, greeting, 2600), 500);
      });
    });

    let hideTimer = setTimeout(() => hidePeeker(), 4800);

    function hidePeeker() {
      if (!peeker.parentNode) return;
      peeker.classList.remove('is-up');
      setTimeout(() => {
        peeker.remove();
        peekerActive = false;
      }, 1100);
    }

    // Clicking makes it shyly hide right away
    peeker.addEventListener('click', () => {
      clearTimeout(hideTimer);
      flashSymbol(peeker, '!', 450);
      setTimeout(hidePeeker, 180);
    });

    // If the user hovers to stare, pause auto-hide and let Papa watch over
    peeker.addEventListener('mouseenter', () => {
      clearTimeout(hideTimer);
    });
    peeker.addEventListener('mouseleave', () => {
      if (!papaActive) {
        hideTimer = setTimeout(hidePeeker, 2400);
      }
    });

    attachStareDetector(peeker, () => SVG.peek('nervous'));
  }

  function setupKeyboardEasterEgg() {
    const TARGET = 'chokkomi';
    let buffer = '';

    window.addEventListener('keydown', (e) => {
      // Ignore if typing inside an input/textarea
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) {
        return;
      }
      if (e.key.length !== 1) return;

      buffer = (buffer + e.key.toLowerCase()).slice(-TARGET.length);
      if (buffer === TARGET) {
        buffer = '';
        triggerTypedPeek();
      }
    });
  }

  // --- Init ---
  document.addEventListener('DOMContentLoaded', () => {
    layer = document.getElementById('chokkomi-layer');
    if (!layer) return;

    // Easter Egg 3: Console ASCII Art
    SVG.printConsoleArt(false);

    setupVisRapidClick();
    setupKeyboardEasterEgg();

    // Quietly show 1 margin trace after a short pause
    setTimeout(() => {
      spawnMarginTrace();
    }, 2200);
  });

  // --- Debug / Preview Helpers (usable in DevTools console) ---
  window.chokkomi = {
    getMood,
    getKSTHour,
    setHour(h) {
      hourOverride = (typeof h === 'number' && h >= 0 && h <= 23) ? h : null;
      console.log(`[chokkomi] KST hour = ${getKSTHour()} (${getMood()})`);
      spawnMarginTrace('left-peek');
    },
    spawnTrace(variant) {
      spawnMarginTrace(variant);
    },
    swim: triggerSwim,
    peek: triggerTypedPeek,
    summonPapa() {
      triggerPapaSequence(activeTraceEl);
    }
  };
})();
