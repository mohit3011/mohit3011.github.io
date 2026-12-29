// Everything here is an extra: the page is complete without it.

const $ = (id) => document.getElementById(id);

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

// ---------- Paper and news links open in a new tab ----------
document.querySelectorAll('.links a, #news a').forEach((link) => {
  link.target = '_blank';
  link.rel = 'noopener';
});

// ---------- Sections ease in as they scroll into view ----------
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const arrive = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      entry.target.classList.remove('wait');
      arrive.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.research, #awards, #news, .pub, #experience li').forEach((item) => {
    if (item.getBoundingClientRect().top < innerHeight && !item.hidden) return; // already on screen
    item.classList.add('reveal', 'wait');
    arrive.observe(item);
  });
}
