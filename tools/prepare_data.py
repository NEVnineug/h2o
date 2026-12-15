"""Turns the raw scrape of h2o.best (orig/*.json) into clean data files for the site generator.

Usage: python3 -I tools/prepare_data.py <scrape_dir> <out_dir>
"""
import json, re, sys, collections

SRC, OUT = sys.argv[1], sys.argv[2]

TRANS = str.maketrans({'С': 's', 'C': 's', 'Д': 'd', 'D': 'd', 'с': 's', 'д': 'd'})


def norm_type(t):
    return t.replace('*', '').strip()


def slug_type(t):
    return norm_type(t).translate(TRANS).lower()


def num(s):
    return float(s.replace(',', '.').replace(' ', ''))


def expand_floors(label):
    out = set()
    for part in re.split(r'[,\s]+', label):
        if not part:
            continue
        if '-' in part:
            a, b = part.split('-')
            out.update(range(int(a), int(b) + 1))
        else:
            out.add(int(part))
    return out


def compress(nums):
    nums = sorted(nums)
    res, start, prev = [], None, None
    for n in nums:
        if start is None:
            start = prev = n
        elif n == prev + 1:
            prev = n
        else:
            res.append((start, prev))
            start = prev = n
    if start is not None:
        res.append((start, prev))
    return ', '.join(f'{a}' if a == b else (f'{a}, {b}' if b == a + 1 else f'{a}–{b}') for a, b in res)


BLOCK_LAT = {'А': 'a', 'Б': 'b'}

flats = json.load(open(f'{SRC}/flats.json'))
floors = json.load(open(f'{SRC}/floors.json'))

groups = collections.OrderedDict()
flat_to_slug = {}
for f in flats:
    slug = f"b{f['house']}-{BLOCK_LAT[f['block']]}-{slug_type(f['type'])}-{f['area'].replace(',', '-')}"
    key = slug
    flat_to_slug[f['id']] = slug
    g = groups.get(key)
    if not g:
        rooms = int(re.match(r'(\d)', f['title']).group(1))
        expl = [dict(n=a, name=re.sub(r'\s*-\s*', '-', b) if 'Кухня' in b else b,
                     area=c.replace(' м2', '').strip()) for a, b, c in f['expl']]
        outdoor = [e['name'] for e in expl if re.search(r'Балкон|Лоджія|Тераса', e['name'])]
        g = groups[key] = dict(
            slug=slug, house=int(f['house']), block=f['block'], type=norm_type(f['type']),
            rooms=rooms, title=f['title'], duplex='Д' in f['type'] or 'D' in f['type'],
            type_display=norm_type(f['type']).replace('C', 'С').replace('D', 'Д'),
            area=num(f['area']), areaLabel=f['area'],
            living=num(f['living']) if f['living'] else None, livingLabel=f['living'],
            expl=expl,
            terrace=any('Тераса' in o for o in outdoor),
            loggia=any('Лоджія' in o for o in outdoor),
            balcony=any('Балкон' in o for o in outdoor),
            wardrobe=any(e['name'] == 'Гардеробна' for e in expl),
            plan=f['imgs'][0] if f['imgs'] else None,
            planFurnished=f['imgs'][1] if len(f['imgs']) > 1 else None,
            pdfPlan=f['pdfs'][0] if f['pdfs'] else None,
            tours=[dict(url=u, label=l) for u, l in f['tours']],
            floorsSet=set(), floorGroups=[],
        )
    g['floorsSet'] |= expand_floors(f['floor'])
    if f['floorId'] not in [x['id'] for x in g['floorGroups']]:
        g['floorGroups'].append(dict(id=f['floorId'], label=f['floor'], pdf=f['pdfs'][1] if len(f['pdfs']) > 1 else None))

out = []
for g in groups.values():
    fs = sorted(g.pop('floorsSet'))
    g['floors'] = fs
    g['floorMin'], g['floorMax'] = fs[0], fs[-1]
    g['floorsLabel'] = compress(fs)
    out.append(g)

out.sort(key=lambda g: (g['rooms'], g['area']))
json.dump(out, open(f'{OUT}/layouts.json', 'w'), ensure_ascii=False, indent=1)

# floor explorer
fx = []
for fl in floors:
    c = fl['crumbs']
    fx.append(dict(
        id=fl['url'].strip('/').split('/')[-1], house=int(c['Будинок']), block=c['Блок'], queue=c['Черга'],
        label=re.sub(r'\s*,\s*', ', ', fl['label']), img=fl['img'],
        floors=sorted(expand_floors(fl['label'])),
        markers=[dict(slug=flat_to_slug.get(m['id']), top=m['top'], left=m['left'], type=norm_type(m['type']),
                      area=m['area']) for m in fl['markers'] if flat_to_slug.get(m['id'])],
    ))
fx.sort(key=lambda x: (x['house'], x['block'], x['floors'][0]))
json.dump(fx, open(f'{OUT}/floors.json', 'w'), ensure_ascii=False, indent=1)

# news
news = json.load(open(f'{SRC}/news.json'))
MONTHS = {'січня': 1, 'лютого': 2, 'березня': 3, 'квітня': 4, 'травня': 5, 'червня': 6, 'липня': 7,
          'серпня': 8, 'вересня': 9, 'жовтня': 10, 'листопада': 11, 'грудня': 12}


def iso(d):
    dd, mm, yy = d.split()
    return f'{yy}-{MONTHS[mm]:02d}-{int(dd):02d}'


def cat(t):
    if t.startswith('Хід будівництва'):
        return 'progress'
    if re.search(r'продаж|єОселя|єВідновлення|комори|експлуатацію|Резервне|прав власності|Графік роботи|інвесторів', t):
        return 'sales'
    return 'official'


for n in news:
    n['iso'] = iso(n['date'])
    n['cat'] = cat(n['title'])
    # rewrite internal links to the new structure
    b = n['body']
    b = re.sub(r'href="(?:https?://h2o\.best)?/ua/gallery/8/?"', 'href="{{root}}hid-budivnytstva/"', b)
    b = re.sub(r'href="(?:https?://h2o\.best)?/ua/kvartiry/[^"]*"', 'href="{{root}}kvartyry/"', b)
    b = re.sub(r'href="(?:https?://h2o\.best)?/ua/contacts/?"', 'href="{{root}}kontakty/"', b)
    b = re.sub(r'href="(?:https?://h2o\.best)?/ua/about/prices/?"', 'href="{{root}}tsiny/"', b)
    b = re.sub(r'href="(?:https?://h2o\.best)?/ua/about/umovi/?"', 'href="{{root}}tsiny/#umovy"', b)
    b = re.sub(r'href="(?:https?://h2o\.best)?/ua/news/(\w[\w-]*)/?"', r'href="{{root}}novyny/\1/"', b)
    b = re.sub(r'href="(?:https?://h2o\.best)?/ua/?"', 'href="{{root}}"', b)
    b = re.sub(r'href="/(public/[^"]+)"', r'href="https://h2o.best/\1"', b)
    b = re.sub(r'target=_blank', 'target="_blank"', b)
    b = re.sub(r'rel=noopener', 'rel="noopener"', b)
    b = b.replace('<br/>', '<br>')
    b = re.sub(r'(<br>\s*)+</p>', '</p>', b)
    b = re.sub(r'<p>\s*(<br>\s*)+', '<p>', b)
    b = re.sub(r'<p>(\s|&nbsp;)*</p>', '', b)
    b = re.sub(r'<(\w+)>\s*</\1>', '', b)
    n['body'] = b.strip()
news.sort(key=lambda n: n['iso'], reverse=True)
json.dump(news, open(f'{OUT}/news.json', 'w'), ensure_ascii=False, indent=1)

gal = json.load(open(f'{SRC}/gallery.json'))
json.dump(gal, open(f'{OUT}/gallery.json', 'w'), ensure_ascii=False, indent=1)

print(len(out), 'layouts', len(fx), 'floors', len(news), 'news')
print(collections.Counter((g['house'], g['rooms']) for g in out))
print('duplex', sum(g['duplex'] for g in out))
