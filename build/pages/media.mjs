import { site } from '../site.mjs';
import { page, pic, u, esc, icon, leadBtn, leadForm, pageHero, ctaBlock, srcFor, IMG } from '../lib.mjs';
import { newsCard, CAT } from './home.mjs';

export function progressPage({ gallery, progress }) {
  const months = gallery.progress;
  const data = months.map((m) => ({ t: `${m.month} ${m.year}`, p: (m.photos.slice(0, 6).length ? m.photos.slice(0, 6) : [m.cover]).filter((x) => IMG[x]).map((x) => [srcFor(x, 1600), srcFor(x, 640)]) }));
  const body = `${pageHero({
    eyebrow: `Оновлено: ${progress.label}`,
    title: 'Хід будівництва',
    lead: 'Щомісячні фотозвіти з будівельного майданчика та відсоток виконання робіт по кожному будинку. Будинок №1 уже введено в експлуатацію.',
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Хід будівництва' }],
  })}
<section class="section" style="padding-top:3rem">
  <div class="container">
    <div class="section-head section-head--split" style="margin-bottom:2rem">
      <h2 class="h2">Звіт за ${esc(progress.label.toLowerCase())}</h2>
      ${progress.slug ? `<a class="link" style="justify-self:end" href="${u(`novyny/${progress.slug}/`)}">Повний текст звіту${icon('arrow')}</a>` : ''}
    </div>
    <div class="progress-houses">
      <div class="phouse" data-reveal><div class="phouse__head"><h3>Будинок 1</h3><span class="status status--ready">Готовий</span></div><p class="phouse__note">Введено в експлуатацію. Триває оформлення прав власності на квартири.</p><a class="link" href="${u('kvartyry/')}?house=1">Квартири в готовому будинку${icon('arrow')}</a></div>
      ${progress.houses.filter((h) => h.items.length || h.notes.length).map((h, i) => `<div class="phouse" data-reveal style="--d:${(i + 1) * 0.06}s"><div class="phouse__head"><h3>Будинок ${h.n}</h3></div><div class="bars">${h.items.map((it) => `<div class="bar"><div class="bar__top"><span>${esc(it.name)}</span><b>${it.v}%</b></div><div class="bar__track"><div class="bar__fill" style="--v:${it.v}%"></div></div></div>`).join('')}</div>${h.notes.map((n) => `<p class="phouse__note">${esc(n)}</p>`).join('')}</div>`).join('')}
    </div>
  </div>
</section>
<section class="section section--mist">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Фотозвіти</span><h2>Динаміка по місяцях</h2><p class="lead">Натисніть на місяць, щоб переглянути фото з будмайданчика.</p></div>
    <div class="months">${months.map((m, i) => `<button type="button" class="month${i === 0 ? ' month--featured' : ''}" data-month="${i}" data-reveal style="--d:${(i % 4) * 0.04}s">${pic(m.cover, { alt: `Хід будівництва ЖК H2O: ${m.month} ${m.year}`, sizes: i === 0 ? '(max-width: 700px) 100vw, 50vw' : '(max-width: 700px) 50vw, 25vw', max: i === 0 ? 1600 : 640 })}<span class="month__label"><span><b>${esc(m.month)}</b><span>${esc(m.year)}</span></span><span class="month__count">${icon('zoom', 'sr-only')}${data[i].p.length} фото</span></span></button>`).join('')}</div>
    <script type="application/json" id="months-data">${JSON.stringify(data)}</script>
  </div>
</section>
${ctaBlock({ title: 'Хочете побачити будинок наживо?', lead: 'Запишіться на зустріч в офісі продажу — розповімо про етапи будівництва та покажемо квартири, які зараз у продажу.', context: 'Хід будівництва: запис на зустріч' })}`;
  return page({
    title: `Хід будівництва ЖК H2O — фотозвіт за ${progress.label.toLowerCase()}`,
    description: 'Щомісячні фотозвіти з будівельного майданчика ЖК H2O та відсоток виконання робіт по будинках. Будинок №1 введено в експлуатацію.',
    path: 'hid-budivnytstva/',
    body,
    current: 'hid-budivnytstva/',
  });
}

export function galleryPage({ gallery }) {
  const ext = gallery.visuals.filter((v) => !/visual_lobi|bud2\//.test(v));
  const lobby = gallery.visuals.filter((v) => /visual_lobi|bud2\//.test(v));
  const grid = (list, name) => `<div class="masonry">${list.filter((v) => IMG[v]).map((v, i) => `<a class="gitem" href="${srcFor(v, 1920)}" data-gallery="${name}" data-reveal style="--d:${(i % 3) * 0.05}s">${pic(v, { alt: name === 'ext' ? 'Візуалізація ЖК H2O' : 'Візуалізація лобі ЖК H2O', sizes: '(max-width: 700px) 100vw, 33vw', max: 1280 })}</a>`).join('')}</div>`;
  const body = `${pageHero({
    eyebrow: 'Галерея',
    title: 'Візуалізації, відео та 3D',
    lead: 'Подивіться, яким буде життя в ЖК H2O: архітектура, двори, набережна, лобі. Прогуляйтеся 3D-панорамою та квартирами в 3D.',
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Галерея' }],
  })}
<section class="section" style="padding-top:2.5rem">
  <div class="container">
    <div class="btn-row" style="margin-bottom:2rem">
      <a class="btn btn--ghost btn--sm" href="#vizualizatsii">Візуалізації</a><a class="btn btn--ghost btn--sm" href="#lobi">Лобі</a><a class="btn btn--ghost btn--sm" href="#video">Відео</a><a class="btn btn--ghost btn--sm" href="#panorama">3D-панорама</a><a class="btn btn--ghost btn--sm" href="#tury">3D-тури квартирами</a>
    </div>
    <h2 class="h2" id="vizualizatsii" style="margin-bottom:1.5rem">Архітектура та територія</h2>
    ${grid(ext, 'ext')}
    <h2 class="h2 mt-6" id="lobi" style="margin-bottom:1.5rem">Лобі та місця загального користування</h2>
    ${grid(lobby, 'lobby')}
  </div>
</section>
<section class="section section--dark" id="video">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Відео</span><h2>ЖК H2O у відео</h2></div>
    <div class="facade" data-facade>
      ${pic('/public/files/visual/2.jpg', { alt: '', sizes: '(min-width: 1320px) 1240px, 100vw' }) || `<img src="https://i.ytimg.com/vi/${site.video}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">`}
      <button class="facade__btn" type="button" data-facade-src="https://www.youtube-nocookie.com/embed/${site.video}?autoplay=1&rel=0" data-facade-title="Відео ЖК H2O"><span class="facade__play">${icon('play')}</span>Дивитися відео</button>
    </div>
  </div>
</section>
<section class="section" id="panorama">
  <div class="container">
    <div class="section-head section-head--split"><div class="stack" style="--stack:1rem"><span class="eyebrow">3D-панорама</span><h2>Огляньте комплекс на 360°</h2></div><a class="link" style="justify-self:end" href="${site.panorama}" target="_blank" rel="noopener">Відкрити на весь екран${icon('arrow')}</a></div>
    <div class="facade" data-facade>
      ${pic('/public/files/visual/003.jpg', { alt: '', sizes: '100vw', max: 1280 })}
      <button class="facade__btn" type="button" data-facade-src="${site.panorama}" data-facade-title="3D-панорама ЖК H2O"><span class="facade__play">${icon('panorama')}</span>Запустити 3D-панораму</button>
    </div>
  </div>
</section>
<section class="section section--mist" id="tury">
  <div class="container">
    <div class="section-head"><span class="eyebrow">3D-тури</span><h2>Прогуляйтеся квартирами</h2><p class="lead">Так може виглядати ваша квартира з нашими плануваннями. 3D-планування доступні для Будинку №2.</p></div>
    <div class="stack" style="--stack:1.25rem">
      <div class="tabs" role="tablist" aria-label="Тип квартири">${site.tours3d.map((t, i) => `<button class="tab" role="tab" type="button" aria-selected="${i === 0}" data-tour="${esc(t.url)}">${t.label}</button>`).join('')}</div>
      <div class="facade" data-facade data-tour-stage>
        ${pic('/public/files/home/preview_1k_flat_3d_tour.png', { alt: '', sizes: '100vw', max: 1280 })}
        <button class="facade__btn" type="button" data-facade-src="${esc(site.tours3d[0].url)}" data-facade-title="3D-тур квартирою"><span class="facade__play">${icon('cube')}</span>Почати 3D-тур</button>
      </div>
    </div>
  </div>
</section>
${ctaBlock({ context: 'Галерея: консультація' })}`;
  return page({
    title: 'Галерея ЖК H2O — візуалізації, відео, 3D-панорама та 3D-тури',
    description: 'Візуалізації ЖК H2O: архітектура, двори, набережна, лобі. Відео комплексу, 3D-панорама території та 3D-тури квартирами.',
    path: 'galereya/',
    body,
    current: 'galereya/',
    ogImage: '/public/files/visual/001.jpg',
  });
}

export function newsList({ news }) {
  const cats = Object.entries(CAT);
  const body = `${pageHero({
    eyebrow: 'Новини',
    title: 'Новини ЖК H2O',
    lead: 'Старт продажів, звіти про хід будівництва, державні програми та офіційні заяви компанії.',
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Новини' }],
  })}
<section class="section" style="padding-top:2.5rem">
  <div class="container">
    <div class="filter-row" role="group" aria-label="Фільтр новин" data-news-filter>
      <label class="chip"><input type="radio" name="cat" value="" checked><span>Усі <small>${news.length}</small></span></label>
      ${cats.map(([k, v]) => `<label class="chip"><input type="radio" name="cat" value="${k}"><span>${v} <small>${news.filter((n) => n.cat === k).length}</small></span></label>`).join('')}
    </div>
    <div class="news-grid" data-news>${news.map((n, i) => newsCard(n, i)).join('')}</div>
  </div>
</section>
${ctaBlock({ context: 'Новини: консультація' })}`;
  return page({
    title: 'Новини ЖК H2O — хід будівництва, старт продажів, офіційні заяви',
    description: 'Новини житлового комплексу H2O на Позняках: хід будівництва, старт продажів будинків, єОселя, офіційні позиції Stolitsa Group.',
    path: 'novyny/',
    body,
    current: 'novyny/',
  });
}

export function newsArticle(n, { news }) {
  const idx = news.indexOf(n);
  const more = news.filter((x) => x !== n && (x.cat === n.cat || x.cat !== 'progress')).slice(0, 3);
  const bodyHtml = n.body.replace(/\{\{root\}\}/g, u());
  const body = `<section class="page-hero" style="padding-bottom:0;background:#fff">
  <div class="container container--narrow page-hero__inner">
    ${pageCrumbs(n)}
    <div class="article-head">
      <div class="news-card__meta"><span class="news-card__cat">${CAT[n.cat]}</span><time datetime="${n.iso}">${n.date}</time></div>
      <h1 style="max-width:none;font-size:clamp(2rem,1.4rem + 2.4vw,3.2rem)">${esc(n.title)}</h1>
    </div>
  </div>
</section>
<article class="section" style="padding-top:0">
  <div class="container container--narrow">
    <div class="article-cover">${pic(n.cover, { alt: esc(n.title), sizes: '(max-width: 900px) 100vw, 860px', eager: true, max: 1600 })}</div>
    <div class="prose">${bodyHtml}</div>
    ${n.videos.length ? `<div class="facade mt-4" data-facade><img src="https://i.ytimg.com/vi/${n.videos[0]}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><button class="facade__btn" type="button" data-facade-src="https://www.youtube-nocookie.com/embed/${n.videos[0]}?autoplay=1&rel=0" data-facade-title="Відео"><span class="facade__play">${icon('play')}</span>Дивитися відео</button></div>` : ''}
    <div class="article-aside"><p>Дізнайтеся актуальні ціни та наявність квартир у ЖК H2O</p>${leadBtn('Отримати консультацію', { context: `Новина: ${n.title}` })}</div>
  </div>
</article>
<section class="section section--mist section--tight">
  <div class="container">
    <div class="section-head section-head--split" style="margin-bottom:2rem"><h2 class="h2">Інші новини</h2><a class="link" style="justify-self:end" href="${u('novyny/')}">Усі новини${icon('arrow')}</a></div>
    <div class="news-grid">${more.map((x, i) => newsCard(x, i)).join('')}</div>
  </div>
</section>`;
  const plain = n.body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/&[a-z]+;/g, ' ').trim();
  return page({
    title: `${n.title} — новини ЖК H2O`,
    description: plain.slice(0, 155) || n.title,
    path: `novyny/${n.slug}/`,
    body,
    current: 'novyny/',
    ogImage: n.cover,
    schema: { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title, datePublished: n.iso, publisher: { '@type': 'Organization', name: 'Stolitsa Group' } },
  });
}

function pageCrumbs(n) {
  return `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs" role="list"><li><a href="${u()}">Головна</a></li><li><a href="${u('novyny/')}">Новини</a></li><li aria-current="page">${esc(n.title.length > 40 ? n.title.slice(0, 40) + '…' : n.title)}</li></ol></nav>`;
}

export function contactsPage() {
  const o = site.office;
  const ho = site.headOffice;
  const body = `${pageHero({
    eyebrow: 'Контакти',
    title: 'Завітайте в офіс продажу',
    lead: 'Розповімо про всі вигідні пропозиції на житло, покажемо планування та розрахуємо вартість.',
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Контакти' }],
  })}
<section class="section" style="padding-top:3rem">
  <div class="container">
    <div class="contacts">
      <div class="ccard" data-reveal>
        <span class="eyebrow">Офіс продажу ЖК H2O</span>
        <dl>
          <div><dt>Телефон</dt><dd><a class="big" href="${site.phoneHref}" data-track="phone">${site.phone}</a></dd></div>
          <div><dt>Адреса</dt><dd>${o.addressShort}</dd></div>
          <div><dt>Графік</dt><dd>${o.hours.map(([d, t]) => `${d}: ${t}`).join('<br>')}</dd></div>
        </dl>
        <div class="btn-row"><a class="btn btn--dark" href="${o.route}" target="_blank" rel="noopener">${icon('route')}Прокласти маршрут</a>${leadBtn('Записатися на зустріч', { cls: 'btn btn--primary', context: 'Контакти: запис на зустріч', title: 'Записатися на зустріч в офісі' })}</div>
      </div>
      <div class="ccard" data-reveal style="--d:.08s">
        <span class="eyebrow">${ho.title}</span>
        <dl>
          <div><dt>Телефон</dt><dd><a class="big" href="${ho.phoneHref}">${ho.phone}</a></dd></div>
          <div><dt>Центральний офіс продажу</dt><dd><a href="${site.phoneCentralHref}">${site.phoneCentral}</a></dd></div>
          <div><dt>Адреса</dt><dd>${ho.address}<br><span class="muted small">${ho.note}</span></dd></div>
          <div><dt>Графік</dt><dd>${ho.hours.map(([d, t]) => `${d}: ${t}`).join('<br>')}</dd></div>
        </dl>
      </div>
    </div>
    <div class="map mt-3" data-reveal>
      <div class="facade" data-facade style="aspect-ratio:auto;height:100%;border-radius:0">
        ${pic('/public/img/bl_9_img.jpg', { alt: '', sizes: '100vw' })}
        <button class="facade__btn" type="button" data-facade-src="${o.embed}" data-facade-title="Карта: офіс продажу ЖК H2O" style="color:var(--ink)"><span class="facade__play" style="color:var(--navy)">${icon('pin')}</span><span class="btn btn--light btn--sm">Показати на карті</span></button>
      </div>
    </div>
  </div>
</section>
<section class="section section--mist">
  <div class="container split">
    <div class="stack" style="--stack:1.25rem">
      <span class="eyebrow">Залишилися питання?</span>
      <h2>Заповніть заявку — менеджер передзвонить і проконсультує</h2>
      <p class="lead">Підпишіться на нас у соцмережах, щоб стежити за новинами та цікавими пропозиціями.</p>
      <div class="socials" style="--c:var(--navy)">${site.socials.map((x) => `<a href="${x.url}" target="_blank" rel="noopener" aria-label="${esc(x.label)}" style="color:var(--navy);border-color:var(--line-strong)">${icon(x.id)}</a>`).join('')}</div>
      <a class="link" href="${site.telegramBot.url}" target="_blank" rel="noopener">${icon('telegram')}${site.telegramBot.label}</a>
    </div>
    ${leadForm({ id: 'contacts', title: 'Зворотний зв’язок', sub: 'Залиште контактні дані — менеджер зв’яжеться з вами.', context: 'Контакти: форма', message: true })}
  </div>
</section>`;
  return page({
    title: 'Контакти ЖК H2O — офіс продажу на просп. П. Григоренка, 067 171 78 97',
    description: 'Офіс продажу ЖК H2O: просп. Петра Григоренка, поруч з «Епіцентром». Тел. 067 171 78 97. Пн–Пт 10:00–18:00, Сб–Нд 10:00–17:00. Головний офіс Stolitsa Group: вул. Б. Хмельницького, 12А.',
    path: 'kontakty/',
    body,
    current: 'kontakty/',
    schema: {
      '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: 'Офіс продажу ЖК H2O', telephone: '+380671717897',
      address: { '@type': 'PostalAddress', streetAddress: 'проспект Петра Григоренка', addressLocality: 'Київ', addressCountry: 'UA' },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '17:00' },
      ],
    },
  });
}

export function notFound() {
  const body = `<section class="notfound"><div class="container stack" style="--stack:1.25rem;justify-items:center;display:grid">
  <div class="display">404</div>
  <h1 class="h2">Сторінку не знайдено</h1>
  <p class="lead">Можливо, її перенесли після оновлення сайту. Почніть з головної або перейдіть до квартир.</p>
  <div class="btn-row" style="justify-content:center"><a class="btn btn--primary" href="${u('kvartyry/')}">Квартири${icon('arrow', 'arrow')}</a><a class="btn btn--ghost" href="${u()}">На головну</a></div>
</div></section>`;
  return body;
}
