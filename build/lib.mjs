import fs from 'node:fs';
import path from 'node:path';
import { site, nav, prices } from './site.mjs';
import { icon, ripples } from './icons.mjs';

const DATA = path.resolve(path.dirname(new URL(import.meta.url).pathname), 'data');
export const IMG = JSON.parse(fs.readFileSync(path.join(DATA, 'images.json'), 'utf8'));

// Relative prefix to the site root for the page being rendered.
export let R = '';
export function setDepth(depth) { R = depth ? '../'.repeat(depth) : ''; }
export const u = (p = '') => R + p;

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const fmt = (n) => Math.round(n).toLocaleString('uk-UA').replace(/ | /g, ' ');
export const fmtArea = (n) => n.toFixed(2).replace('.', ',');

const missing = new Set();
export function imgData(orig) {
  const m = IMG[orig];
  if (!m) missing.add(orig);
  return m;
}
export function reportMissing() {
  if (missing.size) console.warn('⚠ missing images:', [...missing].join('\n  '));
}

/** Responsive <img>. */
export function pic(orig, { alt = '', sizes = '100vw', cls = '', eager = false, max } = {}) {
  const m = imgData(orig);
  if (!m) return '';
  const set = m.srcset.filter(([, w]) => !max || w <= max);
  const list = set.length ? set : [m.srcset[0]];
  const best = list[list.length - 1];
  const h = Math.round((m.h / m.w) * best[1]);
  const srcset = list.length > 1 ? ` srcset="${list.map(([p, w]) => `${R}${p} ${w}w`).join(', ')}" sizes="${sizes}"` : '';
  return `<img src="${R}${best[0]}"${srcset} width="${best[1]}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export function src(orig, prefer = 'max') {
  const m = imgData(orig);
  if (!m) return '';
  const s = prefer === 'min' ? m.srcset[0] : m.srcset[m.srcset.length - 1];
  return R + s[0];
}
export function srcFor(orig, w) {
  const m = imgData(orig);
  if (!m) return '';
  const s = m.srcset.find(([, x]) => x >= w) || m.srcset[m.srcset.length - 1];
  return R + s[0];
}

export { icon, ripples };

export function priceFor(layout) {
  const key = layout.duplex ? 'd' : layout.rooms;
  return (prices[layout.house] || []).find((p) => p.key === key) || null;
}

/* ---------------------------------------------------------------- logo */
export function logo(variant = 'auto') {
  const dark = `<img class="logo__img logo__img--dark" src="${R}svg/logo-h2o-new.svg" alt="ЖК H2O" width="52" height="52">`;
  const light = `<img class="logo__img logo__img--light" src="${R}svg/logo-h2o-white.svg" alt="ЖК H2O" width="52" height="52">`;
  if (variant === 'light') return light.replace('logo__img--light', '');
  return dark + light;
}

/* ---------------------------------------------------------------- forms */
export function leadForm({ id = 'lead', title = 'Отримати консультацію', sub = 'Залиште номер — менеджер відділу продажу передзвонить і відповість на всі питання.', context = '', cta = 'Надіслати заявку', message = false } = {}) {
  return `<form class="form form--card" data-lead-form novalidate${context ? ` data-context="${esc(context)}"` : ''}>
  ${title ? `<h3 class="form__title">${title}</h3>` : ''}
  ${sub ? `<p class="form__sub">${sub}</p>` : ''}
  <div class="field"><input id="${id}-name" name="name" type="text" autocomplete="name" placeholder=" " required><label for="${id}-name">Ваше ім’я</label><span class="field__error">Вкажіть, як до вас звертатися</span></div>
  <div class="field"><input id="${id}-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder=" " required data-phone><label for="${id}-tel">Телефон</label><span class="field__error">Вкажіть номер у форматі +38 (0XX) XXX-XX-XX</span></div>
  ${message ? `<div class="field"><textarea id="${id}-msg" name="message" placeholder=" " rows="3"></textarea><label for="${id}-msg">Питання (необов’язково)</label></div>` : ''}
  <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="btn btn--primary btn--block" type="submit">${cta}${icon('arrow', 'arrow')}</button>
  <p class="form__legal">Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних для зворотного зв’язку.</p>
  <div class="form__status form__status--error" role="alert" hidden></div>
</form>`;
}

export function leadBtn(label, { cls = 'btn btn--primary', context = '', title = '', iconName = 'arrow' } = {}) {
  return `<button type="button" class="${cls}" data-lead${context ? ` data-context="${esc(context)}"` : ''}${title ? ` data-title="${esc(title)}"` : ''}>${label}${iconName ? icon(iconName, iconName === 'arrow' ? 'arrow' : '') : ''}</button>`;
}

/* ---------------------------------------------------------------- page shell */
export function page({ title, description, path: pagePath = '', body, overlayHeader = false, current = '', schema = null, ogImage = '/public/img/bg_main_new.jpg', bodyClass = '', noindex = false, base = null }) {
  const canonical = site.url + pagePath;
  const og = IMG[ogImage] ? site.url.replace(/\/$/, '') + '/' + IMG[ogImage].srcset[1]?.[0] : '';
  const navHtml = nav.map((n) => `<li><a class="nav__link" href="${u(n.href)}"${current === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  const mnav = [{ href: '', label: 'Головна' }, ...nav].map((n) => `<li><a href="${u(n.href)}"${current === n.href ? ' aria-current="page"' : ''}>${n.label}${icon('chevron')}</a></li>`).join('');
  const schemaJson = schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : '';
  return `<!doctype html>
<html lang="uk" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
${base ? `<base href="${base}">` : ''}
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="ЖК H2O">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
${og ? `<meta property="og:image" content="${og}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#23577e">
<link rel="icon" href="${u('assets/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${u('assets/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${u('assets/apple-touch-icon.png')}">
<link rel="preload" href="${u('fonts/fira-300-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u('fonts/fira-400-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('assets/css/main.css')}?v=${globalThis.BUILD_ID}">
<script>document.documentElement.className='js';window.H2O={endpoint:${JSON.stringify(site.formEndpoint)},gtm:${JSON.stringify(site.gtmId)},gtmHost:${JSON.stringify(site.gtmHost)},phone:${JSON.stringify(site.phone)},phoneHref:${JSON.stringify(site.phoneHref)}};</script>
${schemaJson}
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main">Перейти до змісту</a>
<header class="header${overlayHeader ? ' header--overlay' : ''}" data-header>
  <div class="container header__inner">
    <a class="logo" href="${u()}" aria-label="ЖК H2O — на головну">${logo()}<span class="logo__sub">Аж два озера<br>Stolitsa Group</span></a>
    <nav class="nav" aria-label="Головне меню"><ul class="nav__list">${navHtml}</ul></nav>
    <div class="header__actions">
      <a class="header__phone" href="${site.phoneHref}" data-track="phone">${icon('phone')}${site.phone}</a>
      ${leadBtn('Консультація', { cls: 'btn btn--primary header__cta', context: 'Шапка сайту: консультація', iconName: '' })}
      <a class="header__call" href="${site.phoneHref}" aria-label="Подзвонити ${site.phone}" data-track="phone">${icon('phone')}</a>
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mmenu" data-burger><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mmenu" id="mmenu" data-mmenu>
  <div class="container mmenu__inner">
    <nav aria-label="Мобільне меню"><ul class="mmenu__list">${mnav}</ul></nav>
    <div class="mmenu__contacts">
      <a class="btn btn--dark" href="${site.phoneHref}" data-track="phone">${icon('phone')}${site.phone}</a>
      ${leadBtn('Залишити заявку', { context: 'Мобільне меню' })}
      <p class="small muted">${icon('pin', 'sr-only')}${site.office.addressShort}<br>Пн–Пт 10:00–18:00, Сб–Нд 10:00–17:00</p>
    </div>
  </div>
</div>
<main id="main">
${body}
</main>
${footer()}
<div class="actionbar" data-actionbar>
  <a class="ab-icon" href="${site.phoneHref}" aria-label="Подзвонити" data-track="phone">${icon('phone')}</a>
  <a class="ab-icon" href="${site.socials.find((s) => s.id === 'telegram').url}" target="_blank" rel="noopener" aria-label="Telegram">${icon('telegram')}</a>
  <button class="ab-main" type="button" data-lead data-context="Мобільна панель: заявка">Дізнатись ціну${icon('arrow')}</button>
</div>
${modal()}
<script src="${u('assets/js/main.js')}?v=${globalThis.BUILD_ID}" defer></script>
</body>
</html>`;
}

function footer() {
  const s = site;
  return `<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <a class="logo" href="${u()}" aria-label="ЖК H2O — на головну">${logo('light')}<span class="logo__sub">Аж два озера<br>Позняки, Київ</span></a>
        <p>Житловий комплекс з найдовшою береговою лінією в Києві. Позняки, між двома озерами.</p>
        <div class="socials">${s.socials.map((x) => `<a href="${x.url}" target="_blank" rel="noopener" aria-label="${esc(x.label)}">${icon(x.id)}</a>`).join('')}</div>
      </div>
      <div>
        <h2>Покупцям</h2>
        <ul class="footer__links" role="list">
          <li><a href="${u('kvartyry/')}">Квартири та планування</a></li>
          <li><a href="${u('tsiny/')}">Ціни та умови придбання</a></li>
          <li><a href="${u('yeoselia/')}">єОселя та єВідновлення</a></li>
          <li><a href="${u('dokumenty/')}">Документи</a></li>
          <li><a href="${u('genplan/')}">Генплан</a></li>
        </ul>
      </div>
      <div>
        <h2>Комплекс</h2>
        <ul class="footer__links" role="list">
          <li><a href="${u('kompleks/')}">Про комплекс</a></li>
          <li><a href="${u('kompleks/')}#zhyvlennya">Резервне живлення</a></li>
          <li><a href="${u('hid-budivnytstva/')}">Хід будівництва</a></li>
          <li><a href="${u('galereya/')}">Галерея, відео, 3D</a></li>
          <li><a href="${u('novyny/')}">Новини</a></li>
          <li><a href="${s.telegramBot.url}" target="_blank" rel="noopener">${s.telegramBot.label}</a></li>
        </ul>
      </div>
      <div>
        <h2>Офіс продажу</h2>
        <ul class="footer__links" role="list">
          <li><a class="footer__phone" href="${s.phoneHref}" data-track="phone">${s.phone}</a></li>
          <li><a href="${s.office.route}" target="_blank" rel="noopener">${s.office.addressShort}</a></li>
          <li>Пн–Пт 10:00–18:00<br>Сб–Нд 10:00–17:00</li>
          <li><a href="${u('kontakty/')}" class="link">Усі контакти${icon('arrow')}</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="container footer__bottom">
    <span>© ${new Date().getFullYear()} ЖК H2O. Інформація на сайті не є публічною офертою.</span>
    <a class="footer__dev" href="${s.developerUrl}" target="_blank" rel="noopener">Девелопер<img src="${u('svg/logo-stolytsia-group-mono.svg')}" alt="Stolitsa Group" width="120" height="28" loading="lazy"></a>
  </div>
</footer>`;
}

function modal() {
  return `<div class="modal" id="lead-modal" role="dialog" aria-modal="true" aria-labelledby="lead-modal-title" data-modal>
  <div class="modal__backdrop" data-close></div>
  <div class="modal__dialog">
    <button class="modal__close" type="button" aria-label="Закрити" data-close>${icon('close')}</button>
    <div class="modal__content">
      <span class="modal__context" data-modal-context hidden></span>
      <form class="form" data-lead-form novalidate>
        <h2 class="form__title" id="lead-modal-title" data-modal-title>Дізнатися ціну та наявність</h2>
        <p class="form__sub">Менеджер відділу продажу передзвонить, розповість про актуальні ціни, наявність і вигідні умови.</p>
        <div class="field"><input id="m-name" name="name" type="text" autocomplete="name" placeholder=" " required><label for="m-name">Ваше ім’я</label><span class="field__error">Вкажіть, як до вас звертатися</span></div>
        <div class="field"><input id="m-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder=" " required data-phone><label for="m-tel">Телефон</label><span class="field__error">Вкажіть номер у форматі +38 (0XX) XXX-XX-XX</span></div>
        <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn--primary btn--block" type="submit">Надіслати заявку${icon('arrow', 'arrow')}</button>
        <div class="form__alt">Або одразу: <a href="${site.phoneHref}" data-track="phone">${site.phone}</a> · <a href="${site.socials.find((s) => s.id === 'telegram').url}" target="_blank" rel="noopener">Telegram</a></div>
        <p class="form__legal">Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних для зворотного зв’язку.</p>
        <div class="form__status form__status--error" role="alert" hidden></div>
      </form>
    </div>
  </div>
</div>
<div class="lightbox" role="dialog" aria-modal="true" aria-label="Перегляд зображень" data-lightbox>
  <div class="lightbox__top"><span class="lightbox__title" data-lb-title></span><button class="lightbox__btn" type="button" aria-label="Закрити" data-lb-close>${icon('close')}</button></div>
  <div class="lightbox__stage">
    <button class="lightbox__nav lightbox__prev" type="button" aria-label="Попереднє" data-lb-prev>${icon('chevronLeft')}</button>
    <img alt="" data-lb-img>
    <button class="lightbox__nav lightbox__next" type="button" aria-label="Наступне" data-lb-next>${icon('chevron')}</button>
  </div>
  <div class="lightbox__thumbs" data-lb-thumbs></div>
</div>
<div class="scrim" data-scrim></div>`;
}

/* ---------------------------------------------------------------- shared blocks */
export function crumbs(items) {
  return `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs" role="list">${items
    .map((it, i) => (i < items.length - 1 ? `<li><a href="${u(it.href)}">${esc(it.label)}</a></li>` : `<li aria-current="page">${esc(it.label)}</li>`))
    .join('')}</ol></nav>`;
}

export function pageHero({ eyebrow = '', title, lead = '', crumbsItems = null, aside = '', split = false }) {
  return `<section class="page-hero${split ? ' page-hero--split' : ''}">
  ${ripples()}
  <div class="container page-hero__inner">
    <div class="stack" style="--stack:1.25rem">
      ${crumbsItems ? crumbs(crumbsItems) : ''}
      ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}
      <h1>${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>
    ${aside}
  </div>
</section>`;
}

export function ctaBlock({ title = 'Приїжджайте в офіс продажу — покажемо квартири та розрахуємо вартість', lead = 'Залиште заявку, і менеджер підбере планування під ваш бюджет, розповість про знижки, розстрочку та єОселю.', context = 'Блок «Консультація»' } = {}) {
  return `<section class="section section--tight">
  <div class="container">
    <div class="cta" data-reveal>
      ${ripples()}
      <div>
        <span class="eyebrow">Консультація</span>
        <h2 class="mt-2">${title}</h2>
        <p class="lead mt-2">${lead}</p>
        <div class="cta__contacts">
          <div class="cta__contact"><span class="ic">${icon('phone')}</span><a href="${site.phoneHref}" data-track="phone"><b>${site.phone}</b><span>Відділ продажу ЖК H2O</span></a></div>
          <div class="cta__contact"><span class="ic">${icon('pin')}</span><a href="${site.office.route}" target="_blank" rel="noopener"><b>${site.office.addressShort}</b><span>Пн–Пт 10:00–18:00 · Сб–Нд 10:00–17:00</span></a></div>
          <div class="cta__contact"><span class="ic">${icon('telegram')}</span><a href="${site.telegramBot.url}" target="_blank" rel="noopener"><b>${site.telegramBot.label}</b><span>Новини та пропозиції в Telegram</span></a></div>
        </div>
      </div>
      ${leadForm({ id: 'cta', title: 'Отримати консультацію', context })}
    </div>
  </div>
</section>`;
}

export function statusBadge(house) {
  return `<span class="status status--${house.status}">${house.statusLabel}</span>`;
}
