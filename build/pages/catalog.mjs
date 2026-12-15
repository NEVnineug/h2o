import { site, houses, prices } from '../site.mjs';
import { page, pic, u, esc, fmt, fmtArea, icon, leadBtn, leadForm, pageHero, ctaBlock, statusBadge, priceFor, crumbs, srcFor } from '../lib.mjs';

const H = Object.fromEntries(houses.map((h) => [h.n, h]));
const roomsWord = (l) => (l.duplex ? `Дворівнева ${l.rooms}-кімнатна` : `${l.rooms}-кімнатна`);
const blockLabel = (b) => `Секція ${b}`;

function features(l) {
  const f = [];
  if (l.duplex) f.push('Дворівнева');
  if (l.terrace) f.push('Тераса');
  if (l.loggia) f.push('Лоджія');
  if (l.balcony) f.push('Балкон');
  if (l.wardrobe) f.push('Гардеробна');
  return f;
}

function estimate(l) {
  const p = priceFor(l);
  if (!p) return null;
  return { p, from: l.area * p.from, to: l.area * p.to };
}

export function planCard(l) {
  const h = H[l.house];
  const est = estimate(l);
  const badges = [`<span class="badge ${h.status === 'ready' ? 'badge--ready' : h.status === 'new' ? 'badge--new' : ''}">Буд. ${l.house} · ${h.short}</span>`];
  if (l.duplex) badges.push('<span class="badge badge--sky">2 рівні</span>');
  else if (l.terrace) badges.push('<span class="badge badge--sky">Тераса</span>');
  return `<article class="plan-card" data-plan data-rooms="${l.rooms}" data-house="${l.house}" data-area="${l.area}" data-fmin="${l.floorMin}" data-fmax="${l.floorMax}" data-duplex="${l.duplex ? 1 : 0}" data-outdoor="${l.terrace || l.loggia || l.balcony ? 1 : 0}" data-price="${est ? Math.round(est.from) : ''}">
  <div class="plan-card__img">${pic(l.plan, { alt: `Планування ${roomsWord(l).toLowerCase()} квартири ${fmtArea(l.area)} м², Будинок ${l.house}`, sizes: '(max-width: 560px) 90vw, 360px' })}</div>
  <div class="plan-card__badges">${badges.join('')}</div>
  <div class="plan-card__body">
    <div class="plan-card__top"><h3 class="plan-card__title"><a href="${u(`kvartyry/${l.slug}/`)}">${roomsWord(l)}</a></h3><div class="plan-card__area">${fmtArea(l.area)} <small>м²</small></div></div>
    <dl class="plan-card__specs"><div><dt>Тип</dt><dd>${esc(l.type_display)}</dd></div><div><dt>Секція</dt><dd>${l.block}</dd></div><div><dt>Поверхи</dt><dd>${esc(shortFloors(l))}</dd></div></dl>
    <div class="plan-card__price">${est ? `<span>від <b>${fmt(est.p.from)} грн</b>/м²</span>` : '<span>Ціну уточнюйте</span>'}${leadBtn('Ціна', { cls: 'btn btn--ghost btn--sm plan-card__cta', context: `Планування ${l.type_display}, ${fmtArea(l.area)} м², Будинок ${l.house}, секція ${l.block}`, title: 'Дізнатися ціну квартири', iconName: '' })}</div>
  </div>
</article>`;
}

function shortFloors(l) {
  if (l.floors.length === 1) return String(l.floors[0]);
  if (l.floors.length <= 3) return l.floors.join(', ');
  return `${l.floorMin}–${l.floorMax}`;
}

export function catalog({ layouts, floors }) {
  const areaMin = Math.floor(Math.min(...layouts.map((l) => l.area)));
  const areaMax = Math.ceil(Math.max(...layouts.map((l) => l.area)));
  const count = (fn) => layouts.filter(fn).length;
  const filters = `<aside class="filters" id="filters" aria-label="Фільтри" data-filters>
  <div class="filters__head"><h2>Фільтри</h2><button type="button" class="filters__reset" data-reset>Скинути</button></div>
  <fieldset class="fgroup"><legend>Кімнати</legend><div class="chips">
    ${[1, 2, 3, 4].map((r) => `<label class="chip"><input type="checkbox" name="rooms" value="${r}"><span>${r}${r === 4 ? '' : ''}<small>${count((l) => l.rooms === r)}</small></span></label>`).join('')}
  </div></fieldset>
  <fieldset class="fgroup"><legend>Будинок</legend><div class="chips">
    ${houses.map((h) => `<label class="chip"><input type="checkbox" name="house" value="${h.n}"><span>№${h.n} <small>${h.short}</small></span></label>`).join('')}
  </div></fieldset>
  <div class="fgroup"><span class="fgroup__label" id="area-l">Площа, м²</span><div class="range" role="group" aria-labelledby="area-l"><input type="number" name="amin" inputmode="decimal" min="${areaMin}" max="${areaMax}" placeholder="від ${areaMin}" aria-label="Площа від"><span>—</span><input type="number" name="amax" inputmode="decimal" min="${areaMin}" max="${areaMax}" placeholder="до ${areaMax}" aria-label="Площа до"></div></div>
  <div class="fgroup"><span class="fgroup__label" id="floor-l">Поверх</span><div class="range" role="group" aria-labelledby="floor-l"><input type="number" name="fmin" inputmode="numeric" min="1" max="26" placeholder="від 1" aria-label="Поверх від"><span>—</span><input type="number" name="fmax" inputmode="numeric" min="1" max="26" placeholder="до 26" aria-label="Поверх до"></div></div>
  <div class="fgroup">
    <label class="switch"><input type="checkbox" name="duplex" value="1">Дворівневі</label>
    <label class="switch"><input type="checkbox" name="outdoor" value="1">З терасою, лоджією або балконом</label>
  </div>
  <button type="button" class="btn btn--dark btn--block filters__apply" data-filters-close>Показати <span data-count-btn>${layouts.length}</span></button>
</aside>`;

  const list = `<div>
  <div class="results-bar">
    <p class="results-bar__count" aria-live="polite">Знайдено <b data-count>${layouts.length}</b> <span data-count-word>планувань</span></p>
    <div class="btn-row">
      <button type="button" class="btn btn--ghost btn--sm filters-toggle" data-filters-open aria-controls="filters">${icon('filter')}Фільтри</button>
      <label class="select"><span class="sr-only">Сортування</span><select name="sort" data-sort>
        <option value="area-asc">Площа: менша спочатку</option><option value="area-desc">Площа: більша спочатку</option><option value="price-asc">Ціна за м²: нижча спочатку</option><option value="house">За будинком</option>
      </select></label>
    </div>
  </div>
  <div class="plans" data-plans>${layouts.map(planCard).join('')}</div>
  <div class="empty" data-empty hidden><h3>Нічого не знайдено</h3><p>Змініть параметри або залиште заявку — менеджер підбере варіанти під ваш запит.</p><div class="btn-row"><button class="btn btn--ghost" type="button" data-reset>Скинути фільтри</button>${leadBtn('Підібрати з менеджером', { context: 'Каталог: нічого не знайдено' })}</div></div>
</div>`;

  // Floor explorer data: compact
  const fx = floors.map((f) => ({ id: f.id, h: f.house, b: f.block, l: f.label, img: srcFor(f.img, 1400), m: f.markers.map((m) => [m.slug, +m.top.toFixed(2), +m.left.toFixed(2), m.type, m.area]) }));
  const explorer = `<section class="section section--mist" id="floors">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Вибір на поверсі</span><h2>Подивіться, як розташована квартира</h2></div>
      <p class="lead">Оберіть будинок, секцію та поверх — натисніть на квартиру на плані, щоб відкрити її планування.</p>
    </div>
    <div class="floorx" data-floorx>
      <div class="floorx__panel">
        <div class="fgroup"><span class="fgroup__label">Будинок</span><div class="chips" data-fx-house>${houses.map((h, i) => `<label class="chip"><input type="radio" name="fx-house" value="${h.n}"${i === 2 ? ' checked' : ''}><span>№${h.n}</span></label>`).join('')}</div></div>
        <div class="fgroup"><span class="fgroup__label">Секція</span><div class="chips" data-fx-block></div></div>
        <div class="fgroup"><span class="fgroup__label">Поверх</span><div class="floorx__floors chips" data-fx-floors></div></div>
        <p class="small muted" data-fx-status></p>
        ${leadBtn('Запитати наявність', { cls: 'btn btn--primary btn--block', context: 'Вибір на поверсі', title: 'Дізнатися наявність квартир' })}
      </div>
      <div class="floorx__stage">
        <div class="floorx__plan" data-fx-plan><img alt="" data-fx-img width="1400" height="900"></div>
        <div class="floorx__legend"><span>${icon('info', 'sr-only')}Цифри на мітках — тип і загальна площа, м²</span><span data-fx-caption></span></div>
      </div>
    </div>
    <script type="application/json" id="floors-data">${JSON.stringify(fx)}</script>
  </div>
</section>`;

  const body = `${pageHero({
    eyebrow: `${layouts.length} планувань · 3 будинки`,
    title: 'Квартири в ЖК H2O',
    lead: 'Квартири від 32 до 185 м², більшість — з видом на воду. Відфільтруйте за кімнатами, будинком, площею й поверхом або оберіть квартиру прямо на плані поверху.',
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Квартири' }],
    split: true,
    aside: `<div class="btn-row" style="justify-self:end"><a class="btn btn--ghost" href="#floors">${icon('grid')}Вибрати на поверсі</a><a class="btn btn--dark" href="${u('tsiny/')}">Актуальні ціни</a></div>`,
  })}
<section class="section" style="padding-top:2.5rem">
  <div class="container catalog" data-catalog>${filters}${list}</div>
</section>
${explorer}
${ctaBlock({ title: 'Не знайшли ідеальне планування?', lead: 'Розкажіть, що шукаєте, — менеджер підбере квартиру за площею, поверхом і бюджетом та розповість про актуальні знижки.', context: 'Каталог: підбір з менеджером' })}`;

  return page({
    title: 'Квартири та планування ЖК H2O — 1, 2, 3-кімнатні та дворівневі | Позняки',
    description: `Каталог з ${layouts.length} планувань ЖК H2O: 1-, 2-, 3-, 4-кімнатні та дворівневі квартири від 32 до 185 м² у трьох будинках. Фільтр за площею, поверхом, вибір на плані поверху.`,
    path: 'kvartyry/',
    body,
    current: 'kvartyry/',
  });
}

export function layoutPage(l, { layouts }) {
  const h = H[l.house];
  const est = estimate(l);
  const ctx = `Планування ${l.type_display}, ${fmtArea(l.area)} м², Будинок ${l.house}, секція ${l.block}`;
  const similar = layouts.filter((x) => x.slug !== l.slug && x.rooms === l.rooms && x.duplex === l.duplex).sort((a, b) => Math.abs(a.area - l.area) - Math.abs(b.area - l.area)).slice(0, 3);
  const feats = features(l);
  const title = `${roomsWord(l)} квартира ${fmtArea(l.area)} м²`;

  const body = `<section class="page-hero" style="padding-bottom:2rem">
  <div class="container page-hero__inner">
    ${crumbs([{ href: '', label: 'Головна' }, { href: 'kvartyry/', label: 'Квартири' }, { label: `${l.type_display} · ${fmtArea(l.area)} м²` }])}
  </div>
</section>
<section class="section" style="padding-top:2rem">
  <div class="container ld">
    <div class="ld__plan">
      <div class="ld__plan-img" data-plan-view>
        ${pic(l.plan, { alt: `Планування: ${title}`, sizes: '(max-width: 1000px) 100vw, 760px', eager: true, cls: 'is-active' })}
      </div>
      <div class="ld__plan-tools">
        ${l.planFurnished ? `<div class="tabs" role="tablist" aria-label="Вигляд планування"><button type="button" class="tab" role="tab" aria-selected="true" data-plan-src="${srcFor(l.plan, 900)}">${icon('plan', 'sr-only')}Без меблів</button><button type="button" class="tab" role="tab" aria-selected="false" data-plan-src="${srcFor(l.planFurnished, 900)}">З меблями</button></div>` : '<span></span>'}
        <button type="button" class="link" data-zoom-plan>${icon('zoom')}Збільшити</button>
      </div>
    </div>
    <div class="ld__aside">
      <div class="ld__title">
        <div class="btn-row">${statusBadge(h)}${feats.map((f) => `<span class="badge">${f}</span>`).join('')}</div>
        <h1>${title}</h1>
        <p class="muted">Будинок №${l.house}, секція ${l.block}, тип ${esc(l.type_display)}</p>
      </div>
      <div class="ld__keys">
        <div class="ld__key"><span>Загальна площа</span><b>${fmtArea(l.area)} м²</b></div>
        <div class="ld__key"><span>Житлова площа</span><b>${l.livingLabel ? `${l.livingLabel} м²` : '—'}</b></div>
        <div class="ld__key"><span>Поверхи</span><b>${esc(l.floorsLabel)}</b></div>
        <div class="ld__key"><span>Здача</span><b>${l.house === 1 ? 'Введено' : h.short}</b></div>
      </div>
      <div class="ld__price">
        ${est ? `<span class="xs" style="color:#8fa9bf;text-transform:uppercase;letter-spacing:.12em;font-weight:600">Орієнтовна вартість</span>
        <div class="ld__price-value">${fmt(Math.round(est.from / 1000) * 1000)} – ${fmt(Math.round(est.to / 1000) * 1000)} грн</div>
        <small>Розраховано за діапазоном цін на ${est.p.label.toLowerCase()} у Будинку №${l.house}: ${fmt(est.p.from)}–${fmt(est.p.to)} грн/м²${l.house !== 1 ? ' (з урахуванням знижки 10% при 100% оплаті)' : ''}. Точна вартість залежить від поверху — уточнюйте у відділі продажу.</small>`
        : `<div class="ld__price-value">Ціну уточнюйте</div><small>Актуальну вартість і наявність цього планування повідомить менеджер відділу продажу.</small>`}
        ${leadBtn('Дізнатися точну ціну', { cls: 'btn btn--primary btn--block', context: ctx, title: 'Дізнатися ціну квартири' })}
        <a class="btn btn--glass btn--block" href="${site.phoneHref}" data-track="phone">${icon('phone')}${site.phone}</a>
      </div>
      <div>
        <h2 class="h3" style="margin-bottom:.5rem">Експлікація приміщень</h2>
        <table class="expl"><tbody>${l.expl.map((e) => `<tr><td>${esc(e.n)}</td><td>${esc(e.name)}</td><td>${esc(e.area)} м²</td></tr>`).join('')}</tbody></table>
      </div>
      <div class="files">
        ${l.pdfPlan ? `<a class="file" href="https://h2o.best${esc(l.pdfPlan)}" target="_blank" rel="noopener">${icon('download')}План квартири, PDF</a>` : ''}
        ${l.floorGroups.filter((g) => g.pdf).slice(0, 1).map((g) => `<a class="file" href="https://h2o.best${esc(g.pdf)}" target="_blank" rel="noopener">${icon('download')}План поверху, PDF</a>`).join('')}
        ${l.tours.map((t) => `<a class="file" href="${esc(t.url)}" target="_blank" rel="noopener">${icon('cube')}${esc(t.label.replace(/^3[DД]\s*-\s*/i, '3D-тур: ').replace('3D-тур: Tour', '3D-тур'))}</a>`).join('')}
      </div>
      <div class="notice">${icon('info')}<span>Купуйте зі знижкою 10% при 100% оплаті, у розстрочку до 3 років${l.house === 1 ? ' або за програмами єОселя та єВідновлення (готовий будинок №1)' : ''}. <a href="${u('tsiny/')}#umovy" style="text-decoration:underline">Умови придбання</a></span></div>
    </div>
  </div>
</section>
${similar.length ? `<section class="section section--mist section--tight">
  <div class="container">
    <div class="section-head section-head--split" style="margin-bottom:2rem"><h2 class="h2">Схожі планування</h2><a class="link" style="justify-self:end" href="${u('kvartyry/')}?rooms=${l.rooms}${l.duplex ? '&duplex=1' : ''}">Усі ${l.duplex ? 'дворівневі' : `${l.rooms}-кімнатні`}${icon('arrow')}</a></div>
    <div class="plans">${similar.map(planCard).join('')}</div>
  </div>
</section>` : ''}
${ctaBlock({ title: 'Запишіться на перегляд у офіс продажу', lead: `Покажемо це планування на плані поверху, розповімо про вид з вікон і розрахуємо вартість з урахуванням знижок.`, context: ctx })}`;

  return page({
    title: `${title} — Будинок ${l.house}, тип ${l.type_display} | ЖК H2O`,
    description: `${title} у ЖК H2O (Будинок №${l.house}, секція ${l.block}, поверхи ${l.floorsLabel}). Житлова площа ${l.livingLabel || '—'} м². ${est ? `Від ${fmt(est.p.from)} грн/м².` : ''} Планування, експлікація, PDF.`,
    path: `kvartyry/${l.slug}/`,
    body,
    current: 'kvartyry/',
    ogImage: l.plan,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Apartment',
      name: `${title}, ЖК H2O`,
      numberOfRooms: l.rooms,
      floorSize: { '@type': 'QuantitativeValue', value: l.area, unitCode: 'MTK' },
      containedInPlace: { '@type': 'ApartmentComplex', name: 'ЖК H2O' },
    },
  });
}
