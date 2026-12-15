import { site, stats, houses, prices, minPrice, eoselia } from '../site.mjs';
import { page, pic, src, u, esc, fmt, icon, ripples, leadBtn, ctaBlock, statusBadge, IMG } from '../lib.mjs';

export function home({ layouts, news, gallery, progress }) {
  const byRooms = [1, 2, 3, 4].map((r) => {
    const list = layouts.filter((l) => l.rooms === r && !l.duplex);
    return { r, list, min: Math.min(...list.map((l) => l.area)), max: Math.max(...list.map((l) => l.area)) };
  });
  const duplex = layouts.filter((l) => l.duplex);
  const pickPlan = (list) => list.slice().sort((a, b) => a.area - b.area)[Math.floor(list.length / 2)];
  const houseCover = { 1: gallery.houses['1']?.[0]?.cover, 2: gallery.houses['2']?.[0]?.cover, 3: gallery.houses['3']?.[0]?.cover };
  const latest = gallery.progress[0];

  const hero = `<section class="hero">
  <div class="hero__media">
    ${pic('/public/img/bg_main_new.jpg', { alt: 'ЖК H2O на березі озера, Позняки', eager: true, sizes: '100vw' })}
  </div>
 <div class="container hero__inner">
    <a class="hero__badge" href="${u('kvartyry/')}?house=3">
      <span class="dot" aria-hidden="true"></span>
      <span><b>Старт продажу Будинку №3</b><small>Здача — I квартал 2028</small></span>
      <span class="chev">${icon('arrow')}</span>
    </a>
    <div class="hero__content">
      <span class="eyebrow">Аж два озера · Позняки · Stolitsa Group</span>
      <h1 class="display">Житловий комплекс з&nbsp;<em>найдовшою береговою лінією</em> в&nbsp;Києві</h1>
      <p class="hero__lead">57 гектарів між двома озерами: закриті двори, 6&nbsp;км набережної, власні школи й садки. Квартири від ${fmt(Math.min(...layouts.map((l) => l.area)))} до ${fmt(Math.max(...layouts.map((l) => l.area)))}&nbsp;м², більшість — з видом на воду.</p>
      <div class="hero__ctas">
        <a class="btn btn--primary" href="${u('kvartyry/')}">Підібрати квартиру${icon('arrow', 'arrow')}</a>
        ${leadBtn('Дізнатись ціни', { cls: 'btn btn--glass', context: 'Головна: перший екран', title: 'Дізнатися ціни та наявність', iconName: '' })}
      </div>
    </div>
    <div class="hero__bar">
      <a class="hero__fact" href="${u('tsiny/')}"><b>від ${fmt(minPrice)} грн</b><span>за м² — актуальні ціни</span></a>
      <a class="hero__fact" href="${u('tsiny/')}#umovy"><b>−10%</b><span>при 100% оплаті (будинки 2 і 3)</span></a>
      <a class="hero__fact" href="${u('tsiny/')}#rozstrochka"><b>до 3 років</b><span>розстрочка, перший внесок від 30%</span></a>
      <a class="hero__fact" href="${u('yeoselia/')}"><b>єОселя</b><span>квартири в готовому будинку №1</span></a>
    </div>
  </div>
</section>`;

  const picker = `<section class="container overlap">
  <div class="picker" data-reveal>
    <span class="picker__label">Швидкий підбір:</span>
    <div class="picker__chips">
      ${byRooms.filter((b) => b.list.length).map((b) => `<a href="${u('kvartyry/')}?rooms=${b.r}">${b.r}-кімнатні <small>від ${fmt(b.min)} м²</small></a>`).join('')}
      <a href="${u('kvartyry/')}?duplex=1">Дворівневі <small>до ${fmt(Math.max(...duplex.map((d) => d.area)))} м²</small></a>
    </div>
    <a class="link" href="${u('kvartyry/')}#floors">Вибрати на поверсі${icon('arrow')}</a>
  </div>
</section>`;

  const island = `<section class="section" id="ostriv">
  <div class="container">
    <div class="split split--wide-media">
      <div class="stack" style="--stack:1.4rem" data-reveal>
        <span class="eyebrow">Острів ЖК H2O</span>
        <h2>Приватність без парканів</h2>
        <p class="lead">Територія відокремлена водоймою від міської метушні. Комфорт-клас з усіма перевагами бізнес-класу: власна інфраструктура, закриті двори та набережна вздовж берега.</p>
        <p class="muted">Звісно, ЖК H2O — не острів у тропічному морі. Але відчуття ті самі: приватність, безпека і власний простір.</p>
        <div class="btn-row mt-2"><a class="link" href="${u('kompleks/')}">Більше про комплекс${icon('arrow')}</a><a class="link" href="${u('genplan/')}">Генплан${icon('arrow')}</a></div>
      </div>
      <div class="media media--wide" data-reveal style="--d:.1s">
        ${pic('/public/files/visual/4.jpg', { alt: 'Вид на ЖК H2O з боку озера', sizes: '(max-width: 900px) 100vw, 58vw' })}
        <div class="media__caption"><span class="chip-dark">${icon('wave')}Між двома озерами на Позняках</span></div>
      </div>
    </div>
    <div class="stats mt-6" data-reveal>
      ${stats.map((s) => `<div class="stat"><div class="stat__value">${s.value}<small>${s.unit}</small></div><div class="stat__label">${s.label}</div></div>`).join('')}
    </div>
  </div>
</section>`;

  const housesBlock = `<section class="section section--mist" id="budynky">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Черги будівництва</span><h2>Оберіть будинок під свій сценарій</h2></div>
      <p class="lead">Готове житло, щоб заїхати вже зараз, або квартира в будинку, що будується, — з вигіднішою ціною та розстрочкою.</p>
    </div>
    <div class="houses">
      ${houses.map((h, i) => {
        const p = prices[h.n];
        const from = Math.min(...p.map((x) => x.from));
        const count = layouts.filter((l) => l.house === h.n).length;
        return `<article class="house" data-reveal style="--d:${i * 0.08}s">
        <div class="house__media">${pic(houseCover[h.n], { alt: `Будинок ${h.n} ЖК H2O — фото з будмайданчика`, sizes: '(max-width: 980px) 50vw, 33vw', max: 640 })}<span class="house__num" aria-hidden="true">${h.n}</span></div>
        <div class="house__body">
          ${statusBadge(h)}
          <h3 class="house__title">Будинок №${h.n}</h3>
          <div class="house__price">від <b>${fmt(from)} грн</b> за м²</div>
          <p class="house__note">${h.note}</p>
          <div class="house__links">
            <a class="btn btn--dark btn--sm" href="${u('kvartyry/')}?house=${h.n}">${count} планувань${icon('arrow', 'arrow')}</a>
            ${leadBtn('Ціни', { cls: 'btn btn--ghost btn--sm', context: `Будинок №${h.n}: ціни та наявність`, title: `Ціни в Будинку №${h.n}`, iconName: '' })}
          </div>
        </div>
      </article>`;
      }).join('')}
    </div>
  </div>
</section>`;

  const types = `<section class="section" id="planuvannya">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Квартири</span><h2>${layouts.length} планувань від ${fmt(Math.min(...layouts.map((l) => l.area)))} до ${fmt(Math.max(...layouts.map((l) => l.area)))}&nbsp;м²</h2></div>
      <p class="lead">Більшість квартир — видові. На останніх поверхах — дворівневі квартири та планування з терасами.</p>
    </div>
    <div class="types">
      ${[...byRooms.filter((b) => b.list.length).map((b) => ({ href: `?rooms=${b.r}`, title: `${b.r}-кімнатні`, list: b.list, meta: `${fmt(b.min)}–${fmt(b.max)} м²` })),
        { href: '?duplex=1', title: 'Дворівневі', list: duplex, meta: `${fmt(Math.min(...duplex.map((d) => d.area)))}–${fmt(Math.max(...duplex.map((d) => d.area)))} м²` }]
        .map((t, i) => {
          const pl = pickPlan(t.list);
          return `<a class="type" href="${u('kvartyry/')}${t.href}" data-reveal style="--d:${i * 0.06}s">
          <span class="type__count">${t.list.length}</span>
          <div class="type__img">${pic(pl.plan, { alt: `Планування: ${t.title}`, sizes: '220px' })}</div>
          <div><div class="type__title">${t.title}</div><div class="type__meta">${t.meta}</div></div>
          <span class="type__go">Дивитись${icon('arrow')}</span>
        </a>`;
        }).join('')}
    </div>
    <div class="grid-2 mt-6" data-reveal>
      <ul class="checklist" role="list">
        <li>Монолітно-каркасна технологія будівництва</li>
        <li>Стіни — газоблок, утеплення — мінеральна вата</li>
        <li>Централізоване опалення, лічильники для кожної квартири</li>
      </ul>
      <ul class="checklist" role="list">
        <li>Сучасні лобі: кімната консьєржа з відеонаглядом, зона очікування, колясочні</li>
        <li>Планування з терасами на останніх поверхах</li>
        <li>Резервне живлення в усіх будинках</li>
      </ul>
    </div>
  </div>
</section>`;

  const offers = `<section class="section section--dark" id="umovy">
  ${ripples('ripples', 10).replace('class="ripples"', 'class="ripples" style="right:-200px;top:-160px;width:760px;color:#2babe2;opacity:.12"')}
  <div class="container" style="position:relative">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Умови придбання</span><h2>Зручний спосіб купівлі для кожного</h2></div>
      <p class="lead">Оплата повністю зі знижкою, розстрочка від забудовника або державні програми пільгового кредитування.</p>
    </div>
    <div class="offers" data-reveal>
      <div class="offer"><div class="offer__value">−10<small>%</small></div><h3>100% оплата</h3><p>Знижка для Будинків №2 і №3. Вартість незмінна, крім зміни площі за БТІ.</p><a class="link" href="${u('tsiny/')}#umovy">Деталі${icon('arrow')}</a></div>
      <div class="offer"><div class="offer__value">3<small>роки</small></div><h3>Розстрочка</h3><p>Перший внесок від 30%. Для Будинків №2 і №3.</p><a class="link" href="${u('tsiny/')}#rozstrochka">Деталі${icon('arrow')}</a></div>
      <div class="offer"><div class="offer__value">3–7<small>%</small></div><h3>єОселя</h3><p>Кредит до 20 років, внесок від 20%, для молоді до 25 років — від 10%.</p><a class="link" href="${u('yeoselia/')}">Як отримати${icon('arrow')}</a></div>
      <div class="offer"><div class="offer__value">№1<small>готовий</small></div><h3>єВідновлення</h3><p>Для власників житла, знищеного внаслідок бойових дій після 24.02.2022.</p><a class="link" href="${u('yeoselia/')}#yevidnovlennya">Деталі${icon('arrow')}</a></div>
    </div>
    <div class="btn-row mt-4" data-reveal>
      ${leadBtn('Розрахувати вартість квартири', { context: 'Головна: умови придбання', title: 'Розрахувати вартість квартири' })}
      <a class="btn btn--glass" href="${u('tsiny/')}">Усі ціни</a>
    </div>
  </div>
</section>`;

  const life = `<section class="section" id="zhyttya">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Життя в комплексі</span><h2>Усе потрібне — у пішій досяжності</h2><p class="lead">Існуючу інфраструктуру Позняків доповнюємо власною: торговий центр, школи, садки, поліклініка, спорт і набережна.</p></div>
    <div class="life">
      <article class="life__item life__item--7" data-reveal>${pic('/public/files/visual/5_2.jpg', { alt: 'Закритий двір ЖК H2O', sizes: '(max-width: 900px) 100vw, 58vw' })}
        <div class="life__body"><h3>Закриті двори</h3><p>Комплекс поділено на закриті квартали з власною прибудинковою територією. Вхід у двір — прямо з під’їзду, жодних сторонніх.</p></div></article>
      <article class="life__item life__item--5" data-reveal style="--d:.08s">${pic('/public/files/visual/1.jpg', { alt: 'Квартали ЖК H2O з висоти', sizes: '(max-width: 900px) 100vw, 42vw' })}
        <div class="life__body"><h3>8 паркінгів на 6 400 машиномісць</h3><p>Наземні паркінги з охороною та зарядними станціями для електрокарів.</p></div></article>
      <article class="life__item life__item--5" data-reveal>${pic('/public/files/visual/7.jpg', { alt: 'Вхід у будинок ЖК H2O, діти на території', sizes: '(max-width: 900px) 100vw, 42vw' })}
        <div class="life__body"><h3>Все для освіти та розвитку дітей</h3><div class="life__tags"><span>7 нових дитячих садків</span><span>2 сучасні школи</span><span>Дитяча поліклініка</span></div></div></article>
      <article class="life__item life__item--7" data-reveal style="--d:.08s">${pic('/public/files/visual/7_2.jpg', { alt: 'Набережна ЖК H2O', sizes: '(max-width: 900px) 100vw, 58vw' })}
        <div class="life__body"><h3>Спорт — частина життя</h3><div class="life__tags"><span>Набережна для прогулянок і пробіжок</span><span>Велодоріжки вздовж берега</span><span>Стадіони для футболу, баскетболу, волейболу</span><span>Майданчики у дворах</span></div></div></article>
    </div>
  </div>
</section>`;

  const infraIcons = [
    ['medical', 'Аптеки та медзаклади'], ['metro', 'Metro'], ['novus', 'Novus'], ['school', 'Школи'],
    ['cinema', 'Кінотеатри'], ['det-sad', 'Садки'], ['epicentr', 'Епіцентр'], ['trc', 'ТРЦ'],
  ];
  const location = `<section class="section section--mist" id="lokatsiya">
  <div class="container">
    <div class="split">
      <div class="stack" style="--stack:1.4rem" data-reveal>
        <span class="eyebrow">Локація</span>
        <h2>Виняткова локація Позняків</h2>
        <p class="lead">Проспект Петра Григоренка, поруч з «Епіцентром». У районі — безліч об’єктів соціальної та побутової інфраструктури.</p>
        <ul class="infra" role="list">${infraIcons.map(([k, l]) => `<li><img src="${u(`svg/home-icons-icon-${k}.svg`)}" alt="" width="32" height="32" loading="lazy">${l}</li>`).join('')}</ul>
        <p class="muted">На території комплексу — власний ТЦ та комерційні приміщення загальною площею <strong>40 тис. м²</strong>: магазини та послуги у пішій досяжності. Поруч — гімназія міжнародних відносин, Скандинавська гімназія, ліцей «Інтелект».</p>
        <div class="btn-row"><a class="btn btn--dark" href="${site.office.route}" target="_blank" rel="noopener">${icon('route')}Прокласти маршрут</a><a class="link" href="${u('genplan/')}">Генплан комплексу${icon('arrow')}</a></div>
      </div>
      <div class="media media--tall" data-reveal style="--d:.1s">${pic('/public/files/visual/001.jpg', { alt: 'ЖК H2O між двома озерами, вид з висоти', sizes: '(max-width: 900px) 100vw, 50vw' })}</div>
    </div>
  </div>
</section>`;

  const power = `<section class="section section--tight" id="zhyvlennya">
  <div class="container">
    <div class="power" data-reveal>
      <div class="power__media">${pic('/public/files/power_img_new2_min_1.jpg', { alt: 'Гібридна система резервного живлення', sizes: '(max-width: 900px) 100vw, 50vw' })}</div>
      <div class="power__body">
        <span class="eyebrow">Резервне живлення</span>
        <h2>Світло, вода й тепло — навіть під час відключень</h2>
        <p>Усі будинки забезпечені автоматизованою гібридною системою з накопиченням енергії. Безшумно, безпечно й без контролю за пальним.</p>
        <div class="power__hours"><b>до 10</b><span>годин безперебійної роботи всіх ключових систем будинку</span></div>
        <ul class="checklist power__list" role="list"><li>Освітлення</li><li>Водопостачання*</li><li>Опалення</li><li>Ліфт (один на під’їзд)</li><li>Критичне освітлення МЗК</li><li>Протипожежні системи</li></ul>
        <p class="xs" style="color:#8fa9bf">* за умови стабільної роботи систем «Київводоканалу»</p>
        <a class="link" href="${u('kompleks/')}#zhyvlennya">Як це працює${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>`;

  const tours = `<section class="section" id="3d">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">3D-тури</span><h2>Прогуляйтеся вашою майбутньою квартирою</h2></div>
      <p class="lead">Так може виглядати ваша квартира з нашими плануваннями. 3D-планування доступні для Будинку №2.</p>
    </div>
    <div class="stack" style="--stack:1.25rem" data-reveal>
      <div class="tabs" role="tablist" aria-label="Тип квартири">${site.tours3d.map((t, i) => `<button class="tab" role="tab" type="button" aria-selected="${i === 0}" data-tour="${esc(t.url)}">${t.label}</button>`).join('')}</div>
      <div class="facade" data-facade data-tour-stage>
        ${pic('/public/files/home/preview_1k_flat_3d_tour.png', { alt: 'Превʼю 3D-туру квартирою', sizes: '(max-width: 1320px) 100vw, 1320px' })}
        <button class="facade__btn" type="button" data-facade-src="${esc(site.tours3d[0].url)}" data-facade-title="3D-тур квартирою"><span class="facade__play">${icon('cube')}</span>Почати 3D-тур</button>
      </div>
    </div>
  </div>
</section>`;

  const progressBlock = progress ? `<section class="section section--mist" id="hid">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Хід будівництва · ${esc(progress.label)}</span><h2>Будуємо відкрито — звіт щомісяця</h2></div>
      <p class="lead">Будинок №1 введено в експлуатацію. По інших будинках — щомісячний фотозвіт і відсоток виконання робіт.</p>
    </div>
    <div class="split split--wide-media">
      <div class="progress-houses" style="grid-template-columns:1fr" data-reveal>
        ${progress.houses.filter((h) => h.items.length).slice(0, 2).map((h) => `<div class="phouse"><div class="phouse__head"><h3>Будинок ${h.n}</h3><span class="muted small">${esc(progress.label)}</span></div><div class="bars">${h.items.slice(0, 4).map((it) => `<div class="bar"><div class="bar__top"><span>${esc(it.name)}</span><b>${it.v}%</b></div><div class="bar__track"><div class="bar__fill" style="--v:${it.v}%"></div></div></div>`).join('')}</div></div>`).join('')}
      </div>
      <a class="media media--wide month" href="${u('hid-budivnytstva/')}" data-reveal style="--d:.1s;aspect-ratio:auto;min-height:100%">
        ${pic(latest.cover, { alt: `Хід будівництва: ${latest.month} ${latest.year}`, sizes: '(max-width: 900px) 100vw, 58vw' })}
        <span class="month__label"><span><b>${esc(latest.month)} ${esc(latest.year)}</b><span>Свіжий фотозвіт з будмайданчика</span></span><span class="month__count">Дивитися ${icon('arrow')}</span></span>
      </a>
    </div>
  </div>
</section>` : '';

  const dev = `<section class="section" id="developer">
  <div class="container dev">
    <div class="media media--wide" data-reveal>${pic('/public/files/visual/6.jpg', { alt: 'ЖК H2O ввечері', sizes: '(max-width: 900px) 100vw, 50vw' })}</div>
    <div data-reveal style="--d:.1s">
      <img class="dev__logo" src="${u('svg/logo-stolytsia-group-dark.svg')}" alt="Stolitsa Group" width="190" height="44" loading="lazy">
      <h2 class="mt-3">Створюємо комфортне житло з 2003 року</h2>
      <p class="lead mt-2">Stolitsa Group — лідер у будівництві столичного житла. Іноземний капітал компанії, пов’язаний також з мережею супермаркетів Novus, забезпечує SG та її клієнтам високу стійкість до можливих ризиків.</p>
      <div class="dev__nums">
        <div class="dev__num"><b>157</b><span>введених в експлуатацію будинків у Києві</span></div>
        <div class="dev__num"><b>23</b><span>роки на ринку нерухомості</span></div>
      </div>
      <div class="btn-row mt-4"><a class="link" href="${u('dokumenty/')}">Дозвільні документи${icon('arrow')}</a><a class="link" href="${site.developerUrl}" target="_blank" rel="noopener">Сайт Stolitsa Group${icon('arrow')}</a></div>
    </div>
  </div>
</section>`;

  const newsBlock = `<section class="section section--tight">
  <div class="container">
    <div class="section-head section-head--split" style="margin-bottom:2.5rem">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Новини</span><h2>Останні події</h2></div>
      <a class="link" href="${u('novyny/')}" style="justify-self:end">Усі новини${icon('arrow')}</a>
    </div>
    <div class="news-grid">${news.filter((n) => n.cat === 'sales').slice(0, 3).map((n, i) => newsCard(n, i)).join('')}</div>
  </div>
</section>`;

  const body = [hero, picker, island, housesBlock, types, offers, life, location, power, tours, progressBlock, dev, newsBlock, ctaBlock({ context: 'Головна: фінальний блок' })].join('\n');

  return page({
    title: 'ЖК H2O — квартири на Позняках між двома озерами | Stolitsa Group',
    description: `ЖК H2O — житловий комплекс у Києві з найдовшою береговою лінією. Квартири від 40 до 190 м², від ${fmt(minPrice)} грн/м², розстрочка до 3 років, єОселя. Будинок №1 введено в експлуатацію.`,
    path: '',
    body,
    overlayHeader: true,
    current: '',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ApartmentComplex',
      name: 'ЖК H2O',
      url: site.url,
      description: 'Житловий комплекс у Києві з найдовшою береговою лінією',
      telephone: '+380671717897',
      address: { '@type': 'PostalAddress', streetAddress: 'проспект Петра Григоренка', addressLocality: 'Київ', addressCountry: 'UA' },
      geo: { '@type': 'GeoCoordinates', latitude: 50.4069692, longitude: 30.6288102 },
      brand: { '@type': 'Organization', name: 'Stolitsa Group', url: site.developerUrl },
    },
  });
}

export const CAT = { progress: 'Хід будівництва', sales: 'Продажі та програми', official: 'Офіційно' };

export function newsCard(n, i = 0) {
  return `<a class="news-card" href="${u(`novyny/${n.slug}/`)}" data-reveal style="--d:${(i % 3) * 0.06}s" data-cat="${n.cat}">
  <div class="news-card__img">${pic(n.thumb, { alt: '', sizes: '(max-width: 620px) 100vw, (max-width: 980px) 50vw, 33vw', max: 640 })}</div>
  <div class="news-card__meta"><span class="news-card__cat">${CAT[n.cat]}</span><time datetime="${n.iso}">${n.date}</time></div>
  <h3>${esc(n.title)}</h3>
</a>`;
}
