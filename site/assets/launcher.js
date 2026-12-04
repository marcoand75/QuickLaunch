// QuickLaunch — hero launcher animation
// Replays the real app behaviour inside the hero: the popup opens, the rows
// slide in, the pointer glides over a row and clicks it, then the list swaps to
// the other folder (Google apps / video tools), like the two screenshots of the
// running app. Progressive enhancement: without JavaScript (or with reduced
// motion) the static list stays visible.

const LISTS = [
  {
    rows: [
      { label: 'Find Hub', glyph: 'F', color: '#1a73e8' },
      { label: 'Gemini', glyph: 'G', color: '#4285f4' },
      { label: 'Gmail', glyph: 'M', color: '#ea4335' },
      { label: 'Google Calendar', glyph: '31', color: '#1a73e8' },
      { label: 'Google Chat', glyph: 'C', color: '#34a853' },
      { label: 'Google Photos', glyph: 'P', color: '#fbbc04' },
      { label: 'Google Keep', glyph: 'K', color: '#f9ab00' },
    ],
  },
  {
    rows: [
      { label: 'Audacity', glyph: 'A', color: '#0b4a99' },
      { label: 'Filmo 14', glyph: 'F', color: '#7b2ff2' },
      { label: 'REAL Video Enhancer', glyph: 'R', color: '#20242b' },
      { label: 'video2x', glyph: 'v2', color: '#1f2937' },
      { label: 'AI Video FaceSwap', glyph: 'AI', color: '#0e7490' },
    ],
  },
];

const rowMarkup = (row, index) =>
  `<li class="launcher-row" style="--i:${index}">` +
  `<span class="launcher-icon" style="background:${row.color}">${row.glyph}</span>` +
  `<span class="t">${row.label}</span></li>`;

const listMarkup = (list) => list.rows.map(rowMarkup).join('');

export function initLauncher(root) {
  if (!root) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const listEl = root.querySelector('.launcher-list');
  const cursor = root.querySelector('.launcher-cursor');
  const win = root.querySelector('.launcher-window');
  if (!listEl || !cursor || !win) return;

  let timer = 0;
  let paused = false;
  let index = 0;

  const rows = () => [...listEl.querySelectorAll('.launcher-row')];

  const render = (i) => {
    listEl.innerHTML = listMarkup(LISTS[i]);
  };

  const wait = (ms) =>
    new Promise((resolve) => {
      timer = setTimeout(resolve, ms);
    });

  const moveTo = (row) => {
    const wr = win.getBoundingClientRect();
    const rr = row.getBoundingClientRect();
    cursor.style.left = `${rr.left - wr.left + rr.width * 0.55}px`;
    cursor.style.top = `${rr.top - wr.top + rr.height / 2}px`;
  };

  async function cycle() {
    if (paused) return;

    index = (index + 1) % LISTS.length;
    root.classList.add('is-live');
    root.classList.remove('is-open');
    cursor.style.opacity = '0';
    render(index);

    await wait(360);
    if (paused) return;
    root.classList.add('is-open');
    await wait(280);
    if (paused) return;
    rows().forEach((row) => row.classList.add('is-in'));
    await wait(950);
    if (paused) return;

    const all = rows();
    const target = all[2] || all[0];
    if (!target) return;

    cursor.style.opacity = '1';
    moveTo(target);
    await wait(480);
    if (paused) return;

    target.classList.add('is-hot');
    cursor.classList.add('is-click');
    await wait(200);
    cursor.classList.remove('is-click');
    rows().forEach((row) => row.classList.remove('is-in'));
    await wait(320);
    if (paused) return;

    root.classList.remove('is-open');
    await wait(360);
    cycle();
  }

  function start() {
    root.classList.add('is-live');
    render(index);
    rows().forEach((row) => row.classList.add('is-in'));
    cycle();
  }

  const pause = () => {
    paused = true;
    clearTimeout(timer);
  };

  const resume = () => {
    if (paused) {
      paused = false;
      cycle();
    }
  };

  if (reduce.matches) return; // static list, no animation

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!root.classList.contains('is-live')) start();
            else resume();
          } else {
            pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(root);
  } else {
    start();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else resume();
  });

  reduce.addEventListener('change', (event) => {
    if (event.matches) {
      pause();
      root.classList.remove('is-live', 'is-open');
      render(0);
      rows().forEach((row) => row.classList.add('is-in'));
    } else {
      start();
    }
  });
}
