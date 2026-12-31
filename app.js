'use strict';

const $ = selector => document.querySelector(selector);
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const root = document.documentElement;
const dialog = $('#case');
const grid = $('#grid');
const showAll = $('#show-all');
const filters = [...document.querySelectorAll('.filters button')];
const initialCount = 6;
let filter = 'all';
let expanded = false;

function sprite(index) {
  if (typeof index === 'string') {
    return '<img class="sprite" src="./assets/' + esc(index) + '.svg" alt="" width="64" height="64">';
  }
  const extra = index >= 6;
  const n = extra ? index - 6 : index;
  const columns = extra ? 4 : 3;
  const rows = extra ? 3 : 2;
  const x = n % columns * 100 / (columns - 1);
  const y = Math.floor(n / columns) * 100 / (rows - 1);
  const dx = extra ? 0 : [-4, 0, 4, -4, 1, 4][n];
  const dy = extra ? [-7, -2, 0][Math.floor(n / 4)] : [-3,-3,-5,2,1,1][n];
  return '<span class="sprite' + (extra ? ' atlas' : '') + '" style="--x:' + x + '%;--y:' + y +
    '%;--dx:' + dx + '%;--dy:' + dy + '%"></span>';
}
function cover(item, sparkles = true) {
  const stars = '<span class="sparks"><i></i><i></i><i></i><i></i></span>';
  return '<span class="cover ' + esc(item.color) + '" aria-hidden="true">' +
    sprite(item.sprite) + (sparkles ? stars : '') + '</span>';
}
function tags(stack) {
  return '<ul class="tags" aria-label="Технологии">' + stack.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>';
}
function card(item) {
  const link = document.createElement('a');
  link.href = '#project/' + item.id;
  link.className = 'project-card';
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-label', item.name + ' — ' + item.role + '. ' + item.summary + ' Подробнее о проекте');
  link.innerHTML = cover(item) + '<div class="card-info"><h3>' + esc(item.name) + icon('plus') +
    '</h3><p class="byline">' + esc(item.role) + '</p><p class="description">' + esc(item.summary) +
    '</p>' + tags(item.stack.slice(0, 3)) + '</div>';
  return link;
}
function renderProjects() {
  const matches = projects.filter(p => filter === 'all' || p.type === filter || (filter === 'team' && p.type === 'hack'));
  const visible = filter === 'all' && !expanded ? matches.slice(0, initialCount) : matches;
  grid.replaceChildren(...visible.map(card));
  showAll.hidden = filter !== 'all' || projects.length <= initialCount;
  showAll.setAttribute('aria-expanded', String(expanded));
  showAll.innerHTML = expanded ? icon('minus') + 'Свернуть список' : icon('plus') + 'Показать все проекты (' + projects.length + ')';
  $('#count').textContent = 'Отображается проектов ' + visible.length + ' из ' + matches.length;
}
const category = $('#category');
function setFilter(value) {
  filter = value;
  category.value = value;
  expanded = false;
  filters.forEach(other => other.setAttribute('aria-pressed', String(other.dataset.filter === value)));
  renderProjects();
}
filters.forEach(button => {
  const value = button.dataset.filter;
  const label = value === 'all' ? 'Все проекты' : button.textContent;
  category.add(new Option(label, value));
  button.addEventListener('click', () => setFilter(value));
});
category.addEventListener('change', () => setFilter(category.value));
showAll.addEventListener('click', () => {
  expanded = !expanded;
  renderProjects();
  if (expanded) {
    grid.children[initialCount].focus({preventScroll:true});
    grid.children[initialCount].scrollIntoView({block:'start'});
  } else {
    (category.offsetWidth ? category : filters[0]).focus({preventScroll:true});
    $('#projects').scrollIntoView();
  }
});
renderProjects();

function externalLink(href, iconName, label, style) {
  return '<a rel="noopener noreferrer" target="_blank" href="' + esc(href) +
    '" class="button compact ' + style + '">' + icon(iconName) + esc(label) + '</a>';
}
function showCase(item) {
  const repo = 'https://github.com/' + item.repo;
  const target = location.href;
  let links = item.repo ? externalLink(repo, 'github', item.repoLabel || 'Код на GitHub', 'dark-button') :
    externalLink('https://t.me/trydov1k', 'telegram', 'Обсудить проект', 'dark-button');
  if (item.proof) {
    links += externalLink(repo + '/' + item.proof[0], item.proof[0].startsWith('pull') ? 'pr' : 'github', item.proof[1], 'outline');
  }
  if (item.demo) links += externalLink(item.demo[0], 'link', item.demo[1], 'outline');
  if (/^https?:/.test(target)) {
    links += '<button type="button" class="icon-button" data-copy="' + esc(target) + '" aria-label="Скопировать ссылку на проект" title="Скопировать ссылку">' + icon('link') + '</button>';
  }
  $('#case-body').innerHTML = '<header class="case-heading">' + cover(item, false) + '<div>' +
    '<p class="case-meta">' + esc(item.context) + '</p><h2 id="case-name">' + esc(item.name) +
    '</h2><p class="byline">' + esc(item.role) + '</p></div></header>' +
    '<div class="case-main"><p>' + esc(item.problem) + '</p><h3>' +
    (item.teamWork ? 'Что сделала команда' : 'Что я сделал') + '</h3>' +
    '<ul class="work">' + item.contribution.map(t => '<li>' + esc(t) + '</li>').join('') +
    '</ul><h3>Результат</h3><p>' + esc(item.result) + '</p>' + tags(item.stack) +
    '<div class="case-links">' + links + '</div></div>';
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.close').focus({preventScroll:true});
}
function fromLocation() {
  const item = projects.find(p => location.hash === '#project/' + p.id);
  if (item) showCase(item);
  else if (dialog.open) dialog.close();
}
grid.addEventListener('click', event => {
  const link = event.target.closest('.project-card');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
  event.preventDefault();
  history.pushState({portfolioCase:true}, '', link.hash);
  fromLocation();
});
function closeCase() {
  if (!dialog.open) return;
  dialog.close();
  if (history.state?.portfolioCase) history.back();
  else {
    history.replaceState(null, '', '#projects');
    $('#projects').scrollIntoView({behavior:'instant'});
  }
}
dialog.addEventListener('cancel', event => {event.preventDefault(); closeCase()});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeCase();
});
$('.close').addEventListener('click', closeCase);
window.addEventListener('hashchange', fromLocation);
fromLocation();

const theme = $('.theme-toggle');
function applyTheme(mode) {
  root.dataset.theme = mode;
  theme.setAttribute('aria-pressed', String(mode === 'dark'));
  theme.title = mode === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему';
  $('meta[name=theme-color]').content = mode === 'dark' ? '#111615' : '#ffffff';
}
applyTheme(root.dataset.theme);
theme.addEventListener('click', () => {
  applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
  try {localStorage.setItem('trydov1k-theme',root.dataset.theme)} catch { /* Optional preference */ }
});

const menu = $('.menu-button');
const nav = $('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menu.innerHTML = icon(open ? 'close' : 'menu');
}
menu.addEventListener('click', () => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening) nav.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !menu.contains(e.target) && !e.composedPath().includes(menu)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {setMenu(false); menu.focus()}
});
document.addEventListener('focusin', e => {
  if (nav.classList.contains('open') && !e.target.closest('.site-header')) setMenu(false);
});
const navLinks = [...nav.querySelectorAll('a')];
const sections = navLinks.map(link => $(link.hash));
let scheduled = false;
function updateNav() {
  scheduled = false;
  const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 3;
  const index = bottom ? (location.hash === '#education' ? sections.length - 2 : sections.length - 1) : sections.reduce((i, section, n) =>
    section.getBoundingClientRect().top <= $('.site-header').offsetHeight + 75 ? n : i, 0);
  navLinks.forEach((link,i) => {
    if (i === index) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', () => {
  if (!scheduled) {scheduled = true; requestAnimationFrame(updateNav)}
}, {passive:true});
window.addEventListener('resize', () => {
  if (window.innerWidth > 800 && nav.classList.contains('open')) setMenu(false);
  updateNav();
});
window.addEventListener('hashchange', updateNav);
updateNav();

let timer;
document.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;
  const value = button.dataset.copy;
  const notice = dialog.open ? $('#case .feedback') : $('body > .feedback');
  clearTimeout(timer);
  document.querySelectorAll('.feedback').forEach(el => el.replaceChildren());
  try {
    await navigator.clipboard.writeText(value);
    notice.textContent = dialog.open ? 'Ссылка скопирована' : 'Почта скопирована';
  } catch {
    const field = document.createElement('input');
    field.readOnly = true;
    field.value = value;
    field.setAttribute('aria-label','Текст для копирования');
    notice.textContent = 'Скопируйте выделенный текст';
    notice.append(field);
    field.focus();
    field.select();
  }
  timer = setTimeout(() => notice.replaceChildren(), notice.querySelector('input') ? 14000 : 2200);
});
