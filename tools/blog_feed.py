# 네이버 블로그 RSS에서 '정보 글'만 골라 assets/blog/posts.json 과 썸네일을 만든다.
# 공인중개사법: 매물 글(가격·거래완료)은 사이트에 싣지 않는다. 카테고리 허용 목록 + 금지어 이중 필터.
import json, os, re, html, urllib.request, xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
RSS = 'https://rss.blog.naver.com/jiwonrea.xml'
ALLOW = {'안산 토지·매매', '부동산소식', '부동산 정보', '부동산 상식'}
BAN = re.compile(r'계약완료|분양완료|거래완료|매물|\d{5}[A-Z]?\b|만원|억')
OUT = 'assets/blog'
MAX = 6
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30).read()
root = ET.fromstring(get(RSS))
posts = []
for it in root.iter('item'):
    cat = (it.findtext('category') or '').replace('\xa0', ' ').strip()
    title = html.unescape(it.findtext('title') or '').strip()
    if cat not in ALLOW or BAN.search(title):
        continue
    link = (it.findtext('link') or '').split('?')[0]
    no = link.rstrip('/').split('/')[-1]
    desc = it.findtext('description') or ''
    text = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', desc))).strip()
    text = re.sub(r'^안녕하세요[^.]*?(입니다|이에요)\.?\s*', '', text)
    m = re.search(r'<img[^>]+src="([^"]+)"', desc)
    thumb = ''
    if m and not re.search(r'360_F_|shutterstock|istock|gettyimages|adobestock', m.group(1), re.I):
        fn = f'{no}.jpg'
        p = os.path.join(OUT, fn)
        src = m.group(1).split('?')[0]
        mp = os.path.join(OUT, 'thumb_src.json')
        srcmap = json.load(open(mp)) if os.path.exists(mp) else {}
        if not os.path.exists(p) or srcmap.get(no) != src:
            try:
                data = get(m.group(1).split('?')[0] + '?type=w2')
                open(p, 'wb').write(data)
                srcmap[no] = src
                json.dump(srcmap, open(mp, 'w'), indent=1)
            except Exception as e:
                print('thumb fail', no, e)
        if os.path.exists(p):
            thumb = f'{OUT}/{fn}'
    d = parsedate_to_datetime(it.findtext('pubDate'))
    posts.append({'title': title, 'url': link, 'date': d.strftime('%Y.%m.%d'), 'category': cat,
                  'summary': text[:90] + ('…' if len(text) > 90 else ''), 'thumb': thumb})
    if len(posts) >= MAX:
        break
os.makedirs(OUT, exist_ok=True)
new = json.dumps({'blog': 'https://blog.naver.com/jiwonrea', 'posts': posts}, ensure_ascii=False, indent=1)
path = os.path.join(OUT, 'posts.json')
old = open(path, encoding='utf-8').read() if os.path.exists(path) else ''
if new != old:
    open(path, 'w', encoding='utf-8').write(new)
    print('updated', len(posts))
else:
    print('no change')
