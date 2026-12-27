// Everything here is an extra: the page is complete without it.

const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const NEWS_SHOWN = 6; // how many news items show before "Show older news"

// ---------- Settings remembered between visits ----------
const remember = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const recall = (key) => { try { return localStorage.getItem(key); } catch { return null; } };

// ---------- Light / dark button (the site opens in light mode) ----------
const isDark = () => root.dataset.mode === 'dark';
const setMode = (mode) => {
  root.dataset.mode = mode;
  $('theme').innerHTML = (isDark() ? 'Light' : 'Dark') + '<span> mode</span>';
};
$('theme').onclick = () => {
  setMode(isDark() ? 'light' : 'dark');
  remember('mode', root.dataset.mode);
};
setMode(recall('mode') || 'light');
$('theme').hidden = false;

// ---------- Pause the drifting colors ----------
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const labelMotion = () => { $('motion').innerHTML = (root.classList.contains('still') ? 'Play' : 'Pause') + '<span> motion</span>'; };
root.classList.toggle('still', recall('motion') === 'off');
$('motion').onclick = () => {
  remember('motion', root.classList.toggle('still') ? 'off' : 'on');
  labelMotion();
};
labelMotion();
$('motion').hidden = calm;

// ---------- News: hide older items behind a button ----------
const olderNews = [...document.querySelectorAll('.news li')].slice(NEWS_SHOWN);
olderNews.forEach((item) => { item.hidden = true; });
$('more-news').hidden = olderNews.length === 0;
$('more-news').onclick = () => {
  const open = olderNews[0].hidden;
  olderNews.forEach((item) => { item.hidden = !open; });
  $('more-news').textContent = open ? 'Show fewer' : 'Show older news';
};

// ---------- Publications: Selected, All, and one button per topic ----------
const papers = [...document.querySelectorAll('.pub')];
const topicsOf = (paper) => paper.dataset.topics.split(',').map((topic) => topic.trim());
const topics = [...new Set(papers.flatMap(topicsOf))]
  .filter((topic) => papers.filter((paper) => topicsOf(paper).includes(topic)).length > 1);

function showPapers(choice) {
  papers.forEach((paper) => {
    paper.hidden = choice === 'Selected' ? !paper.classList.contains('selected')
      : choice !== 'All' && !topicsOf(paper).includes(choice);
  });
  $('filters').querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', button.textContent === choice);
  });
}
['Selected', 'All', ...topics].forEach((name, i) => {
  if (i === 2) $('filters').append(Object.assign(document.createElement('span'), { className: 'gap' }));
  const button = Object.assign(document.createElement('button'), { type: 'button', textContent: name });
  button.onclick = () => showPapers(name);
  $('filters').append(button);
});
$('filters').hidden = false;
showPapers('Selected');

// ---------- Sections ease in as they scroll into view ----------
if (!calm) {
  const arrive = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      entry.target.classList.remove('wait');
      arrive.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.threads, #news, .pub, .rows li').forEach((item) => {
    if (item.getBoundingClientRect().top < innerHeight && !item.hidden) return; // already on screen
    item.classList.add('reveal', 'wait');
    arrive.observe(item);
  });
}
