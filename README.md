# ЖК H2O — новий сайт

Повний редизайн сайту [h2o.best](https://h2o.best/) (ЖК H2O, Позняки, Stolitsa Group).
Статичний сайт без залежностей: генератор на Node.js збирає сторінки в `docs/`.

## Структура

```
build/            генератор (build.mjs), сторінки (pages/*.mjs), факти (site.mjs), дані (data/*.json)
src/css/main.css  дизайн-система та всі стилі
src/js/main.js    інтерактив: меню, форми заявок, фільтри, вибір на поверсі, лайтбокс
src/static/       favicon та іконки
public/           оптимізовані зображення (WebP), SVG, PDF, шрифти Fira Sans
tools/            скрипти підготовки даних і зображень з оригінального сайту
docs/             зібраний сайт (готовий до публікації)
```

## Збірка

```bash
node build/build.mjs
```

Перегляд локально:

```bash
cd docs && python3 -m http.server 8080
```

Оновлення даних з нового скрапу оригіналу (необов'язково):

```bash
python3 -I tools/prepare_data.py <scrape-dir> build/data
python3 -I tools/optimize_images.py <raw-media-dir> .
```

## Сторінки

Головна · Квартири (каталог 99 планувань із фільтрами + вибір на плані поверху) ·
сторінка кожного планування · Ціни та умови · єОселя та єВідновлення · Про комплекс ·
Генплан · Документи · Хід будівництва · Галерея, відео, 3D · Новини (45) · Контакти · 404.

## Важливо для запуску

- **Форма заявки** надсилає дані на той самий endpoint, що й оригінал
  (`/applications/_ajax/call_back.php`), тому працює лише на домені h2o.best.
  На іншому хості користувач бачить повідомлення з номером телефону.
- **GTM** (`GTM-MC8HDVJ`) підключається лише на домені h2o.best. Події в dataLayer:
  `lead_submit`, `lead_form_open`, `phone_click`.
- PDF-плани квартир ведуть на h2o.best.
- URL нові (`/kvartyry/`, `/tsiny/` …); редиректи зі старих `/ua/...` потрібно налаштувати на сервері.
- GitHub Pages: https://nevnineug.github.io/h2o/docs/ (Pages публікує корінь гілки).
  Збірка для Pages: `PAGES_BASE=/h2o/docs/ node build/build.mjs` — додає в корінь репозиторію
  `index.html` (перенаправлення на `docs/`), `404.html` і `.nojekyll`.
  Якщо в налаштуваннях Pages обрати джерело `/docs`, збирайте з `BASE=/h2o/`.
