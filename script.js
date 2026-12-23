// Wangyal Dorjee Bhutia — Portfolio interactions (no dependencies)

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* Theme toggle (remembers choice) */
const root = document.documentElement;
const themeBtn = $('#themeToggle');
const savedTheme = localStorage.getItem('wb-theme');
if (savedTheme) root.dataset.theme = savedTheme;
const paintThemeBtn = () => themeBtn.textContent = root.dataset.theme === 'light' ? '🌙' : '☀️';
paintThemeBtn();
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('wb-theme', root.dataset.theme);
  paintThemeBtn();
});

/* Mobile menu */
const navToggle = $('#navToggle'), navLinks = $('#navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.textContent = open ? '✕' : '☰';
});
$$('#navLinks a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open'); navToggle.textContent = '☰';
}));

/* Typing effect */
const words = ['clear insights', 'dashboards that decide', 'forecasts you can trust', 'stories in the data'];
const typedEl = $('#typedWord');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && typedEl) {
  let wi = 0, ci = words[0].length, deleting = true;
  const tick = () => {
    const word = words[wi];
    ci += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, ci) || '\u00a0';
    let delay = deleting ? 42 : 78;
    if (!deleting && ci === word.length) { delay = 1900; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}

/* Scroll progress, back-to-top, active nav */
const progress = $('#scrollProgress'), backTop = $('#backTop');
const sections = $$('main section[id]');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  backTop.classList.toggle('show', scrollY > 600);
  let current = '';
  sections.forEach(s => { if (scrollY >= s.offsetTop - 160) current = s.id; });
  $$('#navLinks a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, { passive: true });
backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

/* Reveal on scroll + animated counters + chart */
const animateCounter = el => {
  const target = parseFloat(el.dataset.target), decimals = +(el.dataset.decimals || 0);
  const start = performance.now(), dur = 1400;
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(decimals);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const runChart = () => $$('.bar').forEach(b => { b.style.width = '0'; requestAnimationFrame(() => requestAnimationFrame(() => b.style.width = b.dataset.width + '%')); });
$('#replayChart')?.addEventListener('click', runChart);

const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('visible');
  $$('.counter', e.target).forEach(animateCounter);
  if (e.target.querySelector('.bar')) runChart();
  io.unobserve(e.target);
}), { threshold: 0.15 });
$$('.reveal').forEach(el => io.observe(el));

/* Project filter */
$$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
  $$('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  $$('.project-card').forEach(card => {
    card.classList.toggle('hide', f !== 'all' && !card.dataset.category.split(' ').includes(f));
  });
}));

/* Skill search */
const skillSearch = $('#skillSearch'), skillCount = $('#skillCount'), skillEmpty = $('#skillEmpty');
const skillCards = $$('.skill-card');
const totalSkills = $$('#skillsGrid .chips span').length;
const paintSkillCount = n => skillCount.textContent = n === totalSkills ? `${totalSkills} skills` : `${n} matching skill${n === 1 ? '' : 's'}`;
paintSkillCount(totalSkills);
skillSearch.addEventListener('input', () => {
  const q = skillSearch.value.trim().toLowerCase();
  let matches = 0;
  skillCards.forEach(card => {
    let cardMatches = 0;
    $$('.chips span', card).forEach(chip => {
      const hit = !q || chip.textContent.toLowerCase().includes(q);
      chip.style.display = hit ? '' : 'none';
      if (hit) cardMatches++;
    });
    card.style.display = cardMatches ? '' : 'none';
    matches += cardMatches;
  });
  skillEmpty.hidden = matches > 0;
  paintSkillCount(matches);
});

/* Copy email + toast */
const toast = $('#toast');
let toastTimer;
const showToast = msg => {
  toast.textContent = msg; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
};
$('#copyEmail').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('wangyal.d.bhutia10@gmail.com'); showToast('✓ Email copied'); }
  catch { showToast('wangyal.d.bhutia10@gmail.com'); }
});

/* Contact form → opens visitor's email app (no backend needed) */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#cfName').value.trim(), subject = $('#cfSubject').value.trim(), msg = $('#cfMessage').value.trim();
  const body = encodeURIComponent(`Hi Wangyal,\n\n${msg}\n\n— ${name}`);
  location.href = `mailto:wangyal.d.bhutia10@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  showToast('Opening your email app…');
});

$('#year').textContent = new Date().getFullYear();
