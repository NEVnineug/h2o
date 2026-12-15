// Facts about the complex. Every value here comes from h2o.best (December 2026).
export const site = {
  name: 'ЖК H2O',
  url: 'https://h2o.best/',
  developer: 'Stolitsa Group',
  developerUrl: 'https://stolitsagroup.com/',
  // Lead form endpoint: same request the original site sends (JSON, same field names).
  // Works when the site is served from h2o.best. See README for other hosting.
  formEndpoint: '/applications/_ajax/call_back.php',
  gtmId: 'GTM-MC8HDVJ',
  gtmHost: 'h2o.best',
  phone: '067 171 78 97',
  phoneHref: 'tel:+380671717897',
  phoneCentral: '067 261 14 77',
  phoneCentralHref: 'tel:+380672611477',
  office: {
    title: 'Офіс продажу ЖК H2O',
    address: 'проспект Петра Григоренка, Київ',
    addressShort: 'просп. П. Григоренка (поруч з «Епіцентром»)',
    hours: [['Пн – Пт', '10:00 – 18:00'], ['Сб – Нд', '10:00 – 17:00']],
    route: 'https://maps.app.goo.gl/3R53L4uaJ3Ng4ufn6',
    map: 'https://www.google.com/maps/place/%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82+%D0%9F%D0%B5%D1%82%D1%80%D0%B0+%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D0%B5%D0%BD%D0%BA%D0%B0,+%D0%9A%D0%B8%D1%97%D0%B2,+02000/@50.4069692,30.6288102,17z',
    embed: 'https://maps.google.com/maps?q=50.4069692,30.6288102&z=15&output=embed&hl=uk',
  },
  headOffice: {
    title: 'Головний офіс Stolitsa Group',
    address: 'вул. Богдана Хмельницького, 12А, Київ',
    note: 'неподалік метро «Театральна»',
    phone: '+38 044 334 31 26',
    phoneHref: 'tel:+380443343126',
    hours: [['Пн – Пт', '09:00 – 18:00']],
  },
  socials: [
    { id: 'instagram', label: 'Instagram ЖК H2O', url: 'https://www.instagram.com/h2o.zhk' },
    { id: 'facebook', label: 'Facebook ЖК H2O', url: 'https://www.facebook.com/profile.php?id=61571331707383' },
    { id: 'telegram', label: 'Telegram Stolitsa Group', url: 'https://t.me/stolitsa_group' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UC3Xl88pe-49oy_INA_cB4aA' },
  ],
  telegramBot: { label: 'Телеграм-бот інвестора SG', url: 'https://t.me/stolitsa_group' },
  video: '20UUkQ2EzJI',
  panorama: 'https://realtour360.realist.digital/ua/tour/ruh/',
  tours3d: [
    { label: '1-кімнатна', url: 'https://s5-maps3d.vrnet.io/view1/?model=409633/409640&lang=detect' },
    { label: '2-кімнатна', url: 'https://s5-maps3d.vrnet.io/view1/?model=409633/409644&lang=detect' },
    { label: '3-кімнатна', url: 'https://s5-maps3d.vrnet.io/view1/?model=409633/409646&lang=detect' },
  ],
};

export const stats = [
  { value: '57', unit: 'га', label: 'територія комплексу' },
  { value: '6', unit: 'км', label: 'сучасної набережної' },
  { value: '120', unit: 'тис. м²', label: 'озеленення' },
  { value: '30', unit: 'тис. м²', label: 'спортивних і дитячих майданчиків' },
];

export const houses = [
  { n: 1, status: 'ready', statusLabel: 'Введено в експлуатацію', short: 'Готовий будинок', note: 'Можна купити за програмами єОселя та єВідновлення' },
  { n: 2, status: 'building', statusLabel: 'Здача — I квартал 2027', short: 'I кв. 2027', note: '−10% при 100% оплаті · розстрочка до 3 років' },
  { n: 3, status: 'new', statusLabel: 'Здача — I квартал 2028', short: 'I кв. 2028', note: 'Старт продажу · −10% при 100% оплаті · розстрочка до 3 років' },
];

// грн за м². Для будинків 2 і 3 ціни з урахуванням знижки 10% за умови 100% оплати.
export const prices = {
  1: [
    { key: 2, label: '2-кімнатні', from: 53397, to: 58675 },
    { key: 3, label: '3-кімнатні', from: 47722, to: 53128 },
    { key: 4, label: '4-кімнатні', from: 47194, to: 47194 },
    { key: 'd', label: 'Дворівневі', from: 43133, to: 47194 },
  ],
  2: [
    { key: 1, label: '1-кімнатні', from: 57765, to: 68636 },
    { key: 2, label: '2-кімнатні', from: 46929, to: 59898 },
    { key: 3, label: '3-кімнатні', from: 43853, to: 46808 },
    { key: 'd', label: 'Дворівневі', from: 36261, to: 45692 },
  ],
  3: [
    { key: 1, label: '1-кімнатні', from: 49524, to: 56007 },
    { key: 2, label: '2-кімнатні', from: 42985, to: 48445 },
    { key: 3, label: '3-кімнатні', from: 39532, to: 42280 },
    { key: 'd', label: 'Дворівневі', from: 37483, to: 41463 },
  ],
};

export const minPrice = Math.min(...Object.values(prices).flat().map((p) => p.from));

export const eoselia = {
  facts: [
    { value: 'до 20', unit: 'років', label: 'строк кредиту' },
    { value: '20%', unit: '', label: 'мінімальний перший внесок, для молоді до 25 років — 10%' },
    { value: '3 або 7%', unit: '', label: 'ставка в перші 10 років' },
    { value: '6 або 10%', unit: '', label: 'ставка з 11-го року' },
  ],
  steps: [
    'Подайте заявку через Дію',
    'Отримайте пропозиції від банків',
    'Пройдіть перевірку даних і документів в обраних банках',
    'Оберіть квартиру в ЖК H2O',
    'Придбайте житло за державною програмою',
  ],
  discount: 'Додаткова знижка від Stolitsa Group для військових, медиків, вчителів та науковців',
};

export const nav = [
  { href: 'kvartyry/', label: 'Квартири' },
  { href: 'tsiny/', label: 'Ціни та умови' },
  { href: 'kompleks/', label: 'Про комплекс' },
  { href: 'hid-budivnytstva/', label: 'Хід будівництва' },
  { href: 'galereya/', label: 'Галерея' },
  { href: 'novyny/', label: 'Новини' },
  { href: 'kontakty/', label: 'Контакти' },
];
