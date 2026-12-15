import { site, houses, prices, minPrice, eoselia, stats } from '../site.mjs';
import { page, pic, u, esc, fmt, icon, ripples, leadBtn, leadForm, pageHero, ctaBlock, statusBadge, src, IMG } from '../lib.mjs';

const H = Object.fromEntries(houses.map((h) => [h.n, h]));

export function pricesPage({ layouts }) {
  const cols = houses.map((h) => `<article class="pcol" data-reveal>
  <div class="pcol__head">${statusBadge(h)}<h3>Будинок №${h.n}</h3></div>
  <div class="pcol__rows">
    ${prices[h.n].map((p) => `<div class="prow"><span class="prow__name">${p.label}</span><span class="prow__val">від ${fmt(p.from)} ₴</span><span class="prow__range">${p.from === p.to ? `${fmt(p.from)} грн за м²` : `${fmt(p.from)} – ${fmt(p.to)} грн за м²`}</span></div>`).join('')}
  </div>
  <div class="pcol__foot">
    <a class="btn btn--dark btn--block" href="${u('kvartyry/')}?house=${h.n}">Планування Будинку №${h.n}${icon('arrow', 'arrow')}</a>
    ${leadBtn('Запитати наявність', { cls: 'btn btn--ghost btn--block', context: `Ціни: Будинок №${h.n}`, title: `Наявність у Будинку №${h.n}`, iconName: '' })}
  </div>
</article>`).join('');

  const body = `${pageHero({
    eyebrow: 'Актуальні ціни',
    title: 'Ціни та умови придбання',
    lead: `Від ${fmt(minPrice)} грн за м². Для Будинків №2 і №3 ціни вказано з урахуванням знижки 10% за умови 100% оплати. Детальну інформацію про конкретне планування надасть офіс продажу.`,
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Ціни та умови' }],
  })}
<section class="section" style="padding-top:3rem">
  <div class="container">
    <div class="price-cols">${cols}</div>
    <p class="small muted mt-3">Ціни — у гривнях за м² загальної площі. Інформація на сайті не є публічною офертою.</p>
  </div>
</section>

<section class="section section--mist" id="umovy">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Умови придбання</span><h2>Оберіть зручний спосіб оплати</h2></div>
    <div class="terms">
      <article class="term" data-reveal>
        <div class="term__head"><div class="term__big">−10%<small>при 100% оплаті</small></div><span class="badge">Будинки №2 і №3</span></div>
        <ul class="checklist" role="list">
          <li>Знижка 10% діє для Будинку №2 та Будинку №3</li>
          <li>Термін здійснення платежу — 3 банківські дні з моменту укладення договору</li>
          <li>Вартість квартири лишається незмінною, крім випадків зміни її площі за паспортом БТІ</li>
        </ul>
        <div><p class="xs muted" style="margin-bottom:.5rem">Форми договору</p><ul class="docs-list" role="list"><li>Деривативний контракт (опціон)</li><li>Договір відступлення</li><li>Попередній договір купівлі-продажу</li></ul></div>
      </article>
      <article class="term" id="rozstrochka" data-reveal style="--d:.08s">
        <div class="term__head"><div class="term__big">до 3 років<small>розстрочка від забудовника</small></div><span class="badge">Будинки №2 і №3</span></div>
        <ul class="checklist" role="list">
          <li>Мінімальний перший внесок — 30% від вартості квартири</li>
          <li>Прив’язка до курсу долара згідно з НБУ</li>
          <li>Після введення будинку в експлуатацію нараховуються 5% річних на залишок розстрочки</li>
        </ul>
        <div><p class="xs muted" style="margin-bottom:.5rem">Форми договору</p><ul class="docs-list" role="list"><li>Деривативний контракт (опціон)</li><li>Договір відступлення</li></ul></div>
      </article>
      <article class="term" data-reveal>
        <div class="term__head"><div class="term__big">3 або 7%<small>єОселя — кредит до 20 років</small></div><span class="badge badge--ready">Будинок №1</span></div>
        <p class="muted">Квартиру в готовому Будинку №1 можна придбати за державною програмою пільгового кредитування. Перший внесок від 20%, для молоді до 25 років — від 10%.</p>
        <a class="link" href="${u('yeoselia/')}">Умови та 5 кроків до квартири${icon('arrow')}</a>
      </article>
      <article class="term" data-reveal style="--d:.08s">
        <div class="term__head"><div class="term__big">єВідновлення<small>житловий сертифікат</small></div><span class="badge badge--ready">Будинок №1</span></div>
        <p class="muted">Для власників житла, знищеного в результаті бойових дій після 24.02.2022. Квартиру можна обрати в готовому Будинку №1.</p>
        <a class="link" href="${u('yeoselia/')}#yevidnovlennya">Детальніше${icon('arrow')}</a>
      </article>
    </div>
  </div>
</section>

<section class="section" id="terminy">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Терміни</span><h2>Введення в експлуатацію</h2></div>
    <div class="timeline" data-reveal>
      <div class="tl tl--done"><b>Будинок №1</b><span>Введено в експлуатацію</span></div>
      <div class="tl tl--now"><b>Будинок №2</b><span>I квартал 2027 року</span></div>
      <div class="tl"><b>Будинок №3</b><span>I квартал 2028 року · старт продажу</span></div>
    </div>
    <div class="btn-row mt-6"><a class="link" href="${u('hid-budivnytstva/')}">Щомісячні звіти про хід будівництва${icon('arrow')}</a><a class="link" href="${u('dokumenty/')}">Дозвільні документи${icon('arrow')}</a></div>
  </div>
</section>
${ctaBlock({ title: 'Розрахуємо вартість і графік платежів для вашої квартири', lead: 'Менеджер підбере планування, порівняє 100% оплату, розстрочку та єОселю і надішле розрахунок.', context: 'Ціни: розрахунок вартості' })}`;

  return page({
    title: `Ціни на квартири в ЖК H2O — від ${fmt(minPrice)} грн/м², розстрочка, єОселя`,
    description: `Актуальні ціни на квартири в ЖК H2O по будинках: від ${fmt(minPrice)} грн за м². Знижка 10% при 100% оплаті, розстрочка до 3 років, єОселя та єВідновлення. Терміни здачі будинків.`,
    path: 'tsiny/',
    body,
    current: 'tsiny/',
  });
}

export function eoseliaPage({ news }) {
  const e = news.find((n) => n.slug === 'eoselia');
  const ev = news.find((n) => n.slug === 'evidnovlennya');
  const body = `${pageHero({
    eyebrow: 'Державні програми',
    title: 'єОселя та єВідновлення в ЖК H2O',
    lead: 'Квартиру в готовому Будинку №1 можна придбати за державною програмою пільгового іпотечного кредитування єОселя або за житловим сертифікатом єВідновлення.',
    crumbsItems: [{ href: '', label: 'Головна' }, { href: 'tsiny/', label: 'Ціни та умови' }, { label: 'єОселя та єВідновлення' }],
  })}
<section class="section section--dark">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Основні умови єОселі</span><h2>Пільговий кредит на житло</h2></div>
    <div class="offers" data-reveal>
      ${eoselia.facts.map((f) => `<div class="offer"><div class="offer__value">${f.value}${f.unit ? `<small>${f.unit}</small>` : ''}</div><p>${f.label}</p></div>`).join('')}
    </div>
    <div class="notice mt-4" style="background:rgba(43,171,226,.12);color:#d6e3ee">${icon('info')}<span><strong>${eoselia.discount}.</strong> Деталі — у відділі продажу.</span></div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Покроково</span><h2>5 кроків, як отримати квартиру з єОселею</h2></div>
    <ol class="steps" role="list">${eoselia.steps.map((s, i) => `<li class="step" data-reveal style="--d:${i * 0.06}s"><p>${s}</p></li>`).join('')}</ol>
    <div class="btn-row mt-4">${leadBtn('Підібрати квартиру під єОселю', { context: 'єОселя: підбір квартири', title: 'Квартира за програмою єОселя' })}<a class="btn btn--ghost" href="${u('kvartyry/')}?house=1">Планування Будинку №1</a></div>
  </div>
</section>
<section class="section section--mist">
  <div class="container container--narrow">
    <div class="section-head"><span class="eyebrow">Повні умови</span><h2>Хто може скористатися програмою</h2></div>
    <div class="prose" data-reveal>${e ? e.body.replace(/\{\{root\}\}/g, u()) : ''}</div>
  </div>
</section>
<section class="section" id="yevidnovlennya">
  <div class="container split">
    <div class="stack" style="--stack:1.25rem" data-reveal>
      <span class="eyebrow">єВідновлення</span>
      <h2>Квартира в готовому будинку за житловим сертифікатом</h2>
      <p class="lead">Програма поширюється на власників житла, знищеного в результаті бойових дій після 24.02.2022. Обрати квартиру можна в готовому Будинку №1.</p>
      <p class="muted">Детальніше про програму — на сайті <a class="link" href="https://renovation.gov.ua" target="_blank" rel="noopener">renovation.gov.ua</a></p>
      <div class="btn-row">${leadBtn('Отримати консультацію', { context: 'єВідновлення: консультація', title: 'Консультація щодо єВідновлення' })}<a class="btn btn--ghost" href="${u('kvartyry/')}?house=1">Планування Будинку №1</a></div>
    </div>
    <div class="media media--wide" data-reveal style="--d:.1s">${pic('/public/files/visual/6_1_.jpg', { alt: 'Вхідна група будинку ЖК H2O', sizes: '(max-width: 900px) 100vw, 50vw' })}</div>
  </div>
</section>
${ctaBlock({ title: 'Перевіримо, чи підходите ви під умови програми', lead: 'Менеджер розповість про вимоги до площі квартири, підбере варіанти в Будинку №1 та пояснить, з чого почати.', context: 'єОселя: фінальний блок' })}`;

  return page({
    title: 'єОселя та єВідновлення в ЖК H2O — квартири в готовому будинку №1',
    description: 'Купити квартиру в ЖК H2O за програмою єОселя: кредит до 20 років, ставка 3% або 7%, перший внесок від 20% (для молоді — від 10%). Квартири за сертифікатом єВідновлення.',
    path: 'yeoselia/',
    body,
    current: 'tsiny/',
  });
}

export function complexPage({ layouts }) {
  const body = `${pageHero({
    eyebrow: 'Про комплекс',
    title: 'Острів з усіма благами міста',
    lead: 'ЖК H2O — житловий комплекс комфорт-класу з усіма перевагами бізнес-класу. Повністю відокремлена водою, сучасна територія з усією необхідною інфраструктурою.',
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Про комплекс' }],
  })}
<section class="section section--tight">
  <div class="container">
    <div class="media" style="aspect-ratio:21/9" data-reveal>${pic('/public/files/visual/001.jpg', { alt: 'ЖК H2O між двома озерами', sizes: '100vw', eager: true })}</div>
    <div class="stats mt-4" data-reveal>${stats.map((s) => `<div class="stat"><div class="stat__value">${s.value}<small>${s.unit}</small></div><div class="stat__label">${s.label}</div></div>`).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="container split">
    <div class="stack" style="--stack:1.25rem" data-reveal>
      <span class="eyebrow">Концепція</span>
      <h2>Приватність без парканів</h2>
      <p class="lead">Абсолютна більшість людей мріє жити на острові з усіма благами цивілізації.</p>
      <p>ЖК H2O не острів у теплому тропічному морі, але в усьому іншому ми подаруємо такі самі відчуття — приватності, безпеки, власного простору. Унікальна територія відокремлена водоймою від міської метушні, а комплекс має найдовшу берегову лінію, бо розташований поміж двох озер.</p>
    </div>
    <div class="media media--wide" data-reveal style="--d:.1s">${pic('/public/files/visual/002.jpg', { alt: 'Територія ЖК H2O, оточена водою', sizes: '(max-width: 900px) 100vw, 50vw' })}</div>
  </div>
</section>
<section class="section section--mist" id="bezpeka">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Безпека та інфраструктура</span><h2>Безпечна територія в оточенні двох озер</h2></div>
    <div class="grid-2">
      <div class="rows" data-reveal>
        <div class="row"><span class="row__icon">${icon('gate')}</span><div><h3>Закриті двори</h3><p>Комплекс поділено на закриті квартали з власною прибудинковою територією. Вхід у закритий двір — прямо з під’їзду, жодних сторонніх.</p></div></div>
        <div class="row"><span class="row__icon">${icon('car')}</span><div><h3>Наземні паркінги з охороною</h3><p>8 паркінгів на 6 400 машиномісць з охороною та зарядними станціями для електрокарів.</p></div></div>
        <div class="row"><span class="row__icon">${icon('shop')}</span><div><h3>Власний ТЦ</h3><p>Торговий центр і комерційні приміщення загальною площею 40 тис. м² — магазини та послуги у пішій досяжності.</p></div></div>
      </div>
      <div class="rows" data-reveal style="--d:.08s">
        <div class="row"><span class="row__icon">${icon('child')}</span><div><h3>Все для дітей</h3><p>7 нових дитячих садків на території, 2 сучасні школи, дитяча поліклініка. Поруч — садки, гімназія міжнародних відносин, Скандинавська гімназія, ліцей «Інтелект».</p></div></div>
        <div class="row"><span class="row__icon">${icon('wave')}</span><div><h3>Набережна 6 км</h3><p>Набережна для прогулянок і пробіжок, велодоріжки вздовж берегової лінії.</p></div></div>
        <div class="row"><span class="row__icon">${icon('ball')}</span><div><h3>Спорт</h3><p>Сучасні стадіони для футболу, баскетболу та волейболу, спортивні майданчики у дворах і поруч з будинками.</p></div></div>
      </div>
    </div>
    <div class="btn-row mt-4"><a class="btn btn--dark" href="${u('genplan/')}">${icon('layers')}Генплан комплексу</a></div>
  </div>
</section>
<section class="section" id="budynky">
  <div class="container split split--reverse">
    <div class="stack" style="--stack:1.25rem" data-reveal>
      <span class="eyebrow">Будинки та квартири</span>
      <h2>Квартири від ${fmt(Math.min(...layouts.map((l) => l.area)))} до ${fmt(Math.max(...layouts.map((l) => l.area)))} м², більшість — видові</h2>
      <ul class="checklist" role="list">
        <li>Монолітно-каркасна технологія будівництва</li>
        <li>Стіни — газоблок, утеплення — мінеральна вата</li>
        <li>Сучасні лобі: кімната консьєржа з відеонаглядом, зона очікування, колясочні</li>
        <li>Централізоване опалення, лічильники для кожної квартири</li>
        <li>Планування з терасами на останніх поверхах</li>
      </ul>
      <div class="btn-row"><a class="btn btn--primary" href="${u('kvartyry/')}">Обрати планування${icon('arrow', 'arrow')}</a></div>
    </div>
    <div class="grid-2" data-reveal style="--d:.1s;gap:.75rem">
      <div class="media media--tall">${pic('/public/files/visual/visual_lobi/012_min.jpg', { alt: 'Лобі будинку ЖК H2O', sizes: '(max-width: 900px) 50vw, 25vw' })}</div>
      <div class="media media--tall" style="margin-top:3rem">${pic('/public/files/visual/bud2/07.jpg', { alt: 'Лобі з зоною очікування', sizes: '(max-width: 900px) 50vw, 25vw' })}</div>
    </div>
  </div>
</section>
<section class="section section--tight" id="zhyvlennya">
  <div class="container">
    <div class="power" data-reveal>
      <div class="power__media">${pic('/public/files/power_img_new2_min_1.jpg', { alt: 'Гібридна система резервного живлення', sizes: '(max-width: 900px) 100vw, 50vw' })}</div>
      <div class="power__body">
        <span class="eyebrow">Резервне живлення</span>
        <h2>Автоматизовані гібридні системи з накопиченням енергії</h2>
        <p>У сучасному світі альтернативні джерела енергії — це необхідність і вагома перевага при виборі житла. Тому Stolitsa Group впроваджує ці рішення в усіх будинках ЖК H2O. Системи забезпечують безперебійну роботу ключових систем навіть під час тривалих відключень:</p>
        <ul class="checklist power__list" role="list"><li>Освітлення</li><li>Водопостачання*</li><li>Опалення</li><li>Ліфт (один на під’їзд)</li><li>Критичне освітлення в МЗК</li><li>Живлення протипожежних систем</li></ul>
        <p class="xs" style="color:#8fa9bf">* за умови стабільної роботи систем «Київводоканалу»</p>
      </div>
    </div>
    <div class="section-head mt-6" style="margin-bottom:2rem"><h3 class="h2">Переваги перед звичайними генераторами</h3></div>
    <div class="offers" style="background:var(--line);border-color:var(--line)">
      ${[
        ['bolt', 'Повна автоматизація', 'Не потребують контролю за паливом чи складного обслуговування — усе працює автоматично й непомітно для мешканців.'],
        ['silence', 'Тихо та безпечно', 'Системи резервного живлення безшумні, абсолютно безпечні та екологічні.'],
        ['sun', 'Сонячні панелі', 'Є можливість інтеграції із сонячними панелями.'],
        ['clock', 'До 10 годин', 'Безперебійної роботи всіх ключових систем у будинку.'],
      ].map(([ic, t, d]) => `<div class="offer" style="background:#fff"><span class="row__icon">${icon(ic)}</span><h3 style="color:var(--ink)">${t}</h3><p style="color:var(--muted)">${d}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section section--mist" id="developer">
  <div class="container dev">
    <div data-reveal>
      <img class="dev__logo" src="${u('svg/logo-stolytsia-group-dark.svg')}" alt="Stolitsa Group" width="190" height="44" loading="lazy">
      <h2 class="mt-3">Девелопер — Stolitsa Group</h2>
      <p class="lead mt-2">Понад 20 років утілюємо в життя проєкти житлової забудови столиці, враховуючи сучасні світові тенденції в будівництві та архітектурі.</p>
      <p class="mt-2">Іноземний капітал компанії, пов’язаний також з іншим успішним бізнесом в Україні — мережею супермаркетів Novus, — забезпечує SG та її клієнтам високу стійкість до будь-яких можливих ризиків.</p>
      <div class="dev__nums"><div class="dev__num"><b>157</b><span>введених в експлуатацію будинків у Києві</span></div><div class="dev__num"><b>23</b><span>роки на ринку нерухомості</span></div></div>
    </div>
    <div class="media media--wide" data-reveal style="--d:.1s">${pic('/public/files/visual/6.jpg', { alt: 'ЖК H2O ввечері', sizes: '(max-width: 900px) 100vw, 50vw' })}</div>
  </div>
</section>
${ctaBlock({ context: 'Про комплекс: консультація' })}`;

  return page({
    title: 'Про ЖК H2O — територія 57 га, набережна 6 км, закриті двори | Позняки',
    description: 'ЖК H2O на Позняках: 57 га між двома озерами, 6 км набережної, 7 садків, 2 школи, поліклініка, ТЦ 40 тис. м², 8 паркінгів, закриті двори, резервне живлення. Девелопер — Stolitsa Group.',
    path: 'kompleks/',
    body,
    current: 'kompleks/',
  });
}

export function genplanPage() {
  const legend = ['Дитячий садок (120 місць)', 'Дитячий садок (280 місць)', 'Дитяча поліклініка', 'Школа (24 класи, 720 учнів, 2 га)', 'Школа (36+36 класів, 2160 учнів, 3,45 га)', 'Спортивний майданчик', 'Паркінг (300 м/м)', 'Паркінг (629 м/м)', 'Паркінг (952 м/м)'];
  const body = `${pageHero({
    eyebrow: 'Генплан',
    title: 'Генеральний план комплексу',
    lead: 'Розташування будинків, шкіл, садків, паркінгів і спортивних майданчиків на території ЖК H2O.',
    crumbsItems: [{ href: '', label: 'Головна' }, { href: 'kompleks/', label: 'Про комплекс' }, { label: 'Генплан' }],
  })}
<section class="section" style="padding-top:3rem">
  <div class="container genplan">
    <a class="genplan__img" href="${src('/public/files/genplan/genplan4.jpg')}" data-lightbox-single data-title="Генплан ЖК H2O">
      ${pic('/public/files/genplan/genplan4.jpg', { alt: 'Генплан ЖК H2O з експлікацією', sizes: '(max-width: 1000px) 100vw, 900px', eager: true })}
      <span class="btn btn--light btn--sm genplan__zoom">${icon('zoom')}Збільшити</span>
    </a>
    <div class="stack" style="--stack:1.5rem">
      <div><h2 class="h3" style="margin-bottom:.75rem">Експлікація</h2><ol class="legend" role="list">${legend.map((l, i) => `<li><b>${i + 1}</b>${l}</li>`).join('')}</ol></div>
      <div class="notice">${icon('info')}<span>Детальні умовні позначення наведено на самому генплані. Розкажемо більше про розташування квартир в офісі продажу.</span></div>
      ${leadBtn('Обрати квартиру з менеджером', { cls: 'btn btn--primary btn--block', context: 'Генплан: консультація' })}
    </div>
  </div>
</section>
${ctaBlock({ context: 'Генплан: фінальний блок' })}`;
  return page({
    title: 'Генплан ЖК H2O — школи, садки, паркінги, спортивні майданчики',
    description: 'Генеральний план ЖК H2O: 2 дитячі садки (120 і 280 місць), дитяча поліклініка, 2 школи, спортивний майданчик, паркінги на 300, 629 та 952 машиномісця.',
    path: 'genplan/',
    body,
    current: 'kompleks/',
  });
}

export function docsPage() {
  const docs = [
    ['/public/files/docs/dozvil_na_bud_2_cherga_korugyvan.pdf', '/public/files/docs/dozvil_27_12_2024.png', 'Дозвіл на виконання будівельних робіт'],
    ['/public/files/docs/licenzia_sbm_vid_31_10_18_r.pdf', '/public/files/docs/licenzia_27_12_2024.png', 'Ліцензія СБМ від 31.10.18'],
    ['/public/files/docs/rent_0008.pdf', '/public/files/docs/doc_rent_0008.png', 'Зареєстроване право оренди земельної ділянки'],
  ];
  const body = `${pageHero({
    eyebrow: 'Покупцям',
    title: 'Документація',
    lead: 'Дозвільні документи на будівництво ЖК H2O. Відкриваються у форматі PDF.',
    crumbsItems: [{ href: '', label: 'Головна' }, { label: 'Документи' }],
  })}
<section class="section" style="padding-top:3rem">
  <div class="container">
    <div class="docs">${docs.map(([pdf, img, t], i) => `<a class="doc" href="${u(IMG[pdf]?.src)}" target="_blank" rel="noopener" data-reveal style="--d:${i * 0.06}s"><div class="doc__img">${pic(img, { alt: t, sizes: '300px' })}</div><div class="doc__title">${icon('file')}<span>${t}<br><span class="xs muted">PDF</span></span></div></a>`).join('')}</div>
    <div class="article-aside"><p>Маєте питання щодо документів або юридичних аспектів купівлі?</p>${leadBtn('Поставити питання', { context: 'Документи: питання' })}</div>
  </div>
</section>`;
  return page({
    title: 'Документи ЖК H2O — дозвіл на будівництво, ліцензія, право оренди землі',
    description: 'Дозвільна документація ЖК H2O: дозвіл на виконання будівельних робіт, ліцензія СБМ, зареєстроване право оренди земельної ділянки.',
    path: 'dokumenty/',
    body,
    current: '',
  });
}
