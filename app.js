const node = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};

const nav = document.querySelector('#era-nav');
const timeline = document.querySelector('#eras');
const orderedEras = [...historyEras].sort((a, b) => a.start - b.start);
const years = orderedEras.flatMap(era => era.events.map(event => event.year));
document.querySelector('#range').textContent = Math.min(...years) + '–' + Math.max(...years);

for (const era of orderedEras) {
  const jump = node('a', era.period);
  jump.href = '#' + era.id;
  jump.setAttribute('aria-label', era.period + '. ' + era.title);
  nav.append(jump);

  const section = node('section', '', 'era');
  section.id = era.id;
  const heading = node('header', '', 'era-heading');
  heading.style.setProperty('--tone', era.color);
  const title = node('div');
  title.append(node('span', era.period, 'era-period'), node('h3', era.title));
  title.lastChild.id = era.id + '-title';
  section.setAttribute('aria-labelledby', title.lastChild.id);
  const layers = [node('span', '', 'layer'), node('span', '', 'layer')];
  layers.forEach(layer => layer.setAttribute('aria-hidden', 'true'));
  heading.append(title, node('p', era.intro), ...layers);

  const grid = node('div', '', 'event-grid');
  for (const event of [...era.events].sort((a, b) => a.year - b.year)) {
    const card = node('article', '', 'event');
    card.id = event.id;
    const date = node('time', String(event.year));
    date.dateTime = String(event.year);
    const details = node('details');
    const summary = node('summary', 'Читати докладніше');
    summary.setAttribute('aria-label', 'Читати докладніше: ' + event.title);
    const source = node('a', event.source[0]);
    source.href = event.source[1];
    details.append(summary, node('p', event.detail), source);
    card.append(date, node('h4', event.title), node('p', event.story), details);
    grid.append(card);
  }
  section.append(heading, grid);
  timeline.append(section);
}

// Use one animation frame at a time and update only the banners in view.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const visibleBanners = new Set();
let frame = 0;
function paintParallax() {
  frame = 0;
  for (const banner of visibleBanners) {
    const box = banner.getBoundingClientRect();
    const displacement = (box.top + box.height / 2 - innerHeight / 2) * -.045;
    banner.style.setProperty('--shift', Math.max(-22, Math.min(22, displacement)) + 'px');
  }
}
function scheduleParallax() {
  if (!frame && !reduceMotion.matches && visibleBanners.size) {
    frame = requestAnimationFrame(paintParallax);
  }
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleBanners.add(entry.target);
      else visibleBanners.delete(entry.target);
    }
    scheduleParallax();
  });
  document.querySelectorAll('.era-heading').forEach(banner => observer.observe(banner));
  addEventListener('scroll', scheduleParallax, {passive: true});
  addEventListener('resize', scheduleParallax);
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      scheduleParallax();
    }
  });
}

// An original editorial illustration of a network with four layers.
const canvas = document.querySelector('#cover-art');
const ctx = canvas.getContext('2d');
if (ctx) {
  const gradient = ctx.createLinearGradient(0, 0, 900, 900);
  gradient.addColorStop(0, '#132d2b');
  gradient.addColorStop(1, '#23463d');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 900, 900);
  for (let x = 25; x < 900; x += 31) {
    for (let y = 20; y < 900; y += 31) {
      ctx.fillStyle = 'rgba(225, 238, 210, .16)';
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const sizes = [5, 8, 7, 4];
  const points = sizes.map((size, column) => Array.from({length: size}, (_, row) => ({
    x: 133 + column * 205 + (row - size / 2) * 11,
    y: 437 + (row - (size - 1) / 2) * 77 + (column - 1.5) * 28
  })));
  points.slice(1).forEach((layer, index) => {
    for (const a of points[index]) {
      for (const b of layer) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(219, 229, 191, .25)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
  });
  points.forEach((layer, column) => layer.forEach((point, row) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, (row + column) % 3 === 0 ? 13 : 7, 0, Math.PI * 2);
    ctx.fillStyle = column === 3 ? '#ed9e77' : '#e8e8c8';
    ctx.fill();
  }));
}
