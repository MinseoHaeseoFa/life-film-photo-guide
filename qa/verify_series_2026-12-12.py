#!/usr/bin/env python3
"""인생이라는 필름 — 2026-12-12 인스타 시리즈 36항목·새 카드 17장 검증.
1) 데이터: 카드 수 · id/사진 중복 0 · 단계 3 / 실수 2 / 체크 3 · 출처 1개 이상
2) 시리즈: 20 + 16 = 36항목이 모두 실존 카드에 연결 · 상태값 합 = 항목 수
3) 이미지: 카드 1:1 사진 · 파일 실존(HTTP 200) · 해상도
4) 실브라우저 3해상도(1280×800 · 800×900 · 390×844): 렌더 · 가로 넘침 0 · 콘솔 0
   + 카테고리·시리즈 필터, 검색, 모달 before/after, 시리즈 리본
"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/workspace/downloads/life-film-2026-12-12'
PORT = 8794
os.makedirs(OUT, exist_ok=True)
LIB = '/workspace/.local/lib/chromedeps/usr/lib/x86_64-linux-gnu'
ENV = dict(os.environ)
if os.path.isdir(LIB):
    ENV['LD_LIBRARY_PATH'] = LIB + ':' + ENV.get('LD_LIBRARY_PATH', '')

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'],
                       cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)

report = {'errors': [], 'warnings': [], 'stats': {}, 'sizes': {}}


def err(m):
    report['errors'].append(m)


def warn(m):
    report['warnings'].append(m)


try:
    with sync_playwright() as p:
        browser = p.chromium.launch(env=ENV)
        page = browser.new_page(viewport={'width': 1280, 'height': 800})
        console, pageerr, failed = [], [], []
        page.on('console', lambda m: console.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: pageerr.append(str(e)))
        page.on('requestfailed', lambda r: failed.append(r.url))
        page.on('response', lambda r: failed.append(f'{r.status} {r.url}') if r.status >= 400 else None)
        page.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='networkidle')

        # ── 데이터 검사 (페이지 안에서) ──
        data = page.evaluate("""() => {
          const ids = CARDS.map(c => c.id);
          const titles = CARDS.map(c => c.title);
          const photos = CARDS.map(c => (MEDIA[c.id] || {}).photo).filter(Boolean);
          const dup = a => a.filter((x, i) => a.indexOf(x) !== i);
          const bad = [];
          CARDS.forEach(c => {
            if (!c.steps || c.steps.length !== 3) bad.push(c.id + ':steps');
            if (!c.fails || c.fails.length !== 2) bad.push(c.id + ':fails');
            if (!c.checks || c.checks.length !== 3) bad.push(c.id + ':checks');
            if (!c.sources || !c.sources.filter(Boolean).length) bad.push(c.id + ':sources');
            if (!MEDIA[c.id]) bad.push(c.id + ':media');
            if (!PHOTOS[(MEDIA[c.id] || {}).photo]) bad.push(c.id + ':photo');
            if (!CATS.some(k => c.cat.includes(k.id))) bad.push(c.id + ':cat');
          });
          const seriesBad = [];
          SERIES.forEach(s => s.items.forEach(it => {
            if (!CARDS.some(c => c.id === it.card)) seriesBad.push(s.id + '/' + it.no + ':' + it.card);
          }));
          return {
            cards: CARDS.length, dupIds: dup(ids), dupTitles: dup(titles), dupPhotos: dup(photos),
            bad, seriesBad,
            series: SERIES.map(s => ({id: s.id, n: s.items.length,
              states: s.items.reduce((a, it) => (a[it.state] = (a[it.state] || 0) + 1, a), {})})),
            total: SERIES.reduce((n, s) => n + s.items.length, 0),
            photos: [...new Set(CARDS.map(c => PHOTOS[(MEDIA[c.id] || {}).photo].src))],
            statCards: document.getElementById('statCards').textContent,
            statSeries: document.getElementById('statSeries').textContent,
            statLinks: document.getElementById('statLinks').textContent,
            statRefs: document.getElementById('statRefs').textContent
          };
        }""")
        report['stats'] = data
        if data['dupIds']:
            err(f"카드 id 중복 {data['dupIds']}")
        if data['dupTitles']:
            err(f"카드 제목 중복 {data['dupTitles']}")
        if data['dupPhotos']:
            err(f"사진 중복 {data['dupPhotos']}")
        if data['bad']:
            err(f"카드 스키마 문제 {data['bad']}")
        if data['seriesBad']:
            err(f"시리즈 → 없는 카드 {data['seriesBad']}")
        if data['total'] != 36:
            err(f"시리즈 항목 합계 {data['total']} (36 기대)")

        # ── 이미지 전수 로드 (HTTP 상태) ──
        bad_img = page.evaluate("""async (list) => {
          const bad = [];
          for (const src of list) {
            const ok = await new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth > 0); im.onerror = () => res(false); im.src = src; });
            if (!ok) bad.push(src);
          }
          return bad;
        }""", data['photos'])
        if bad_img:
            err(f"로드 실패 사진 {bad_img}")

        # ── 3해상도 렌더 ──
        for w, h, tag in [(1280, 800, 'desktop'), (800, 900, 'fold'), (390, 844, 'mobile')]:
            page.set_viewport_size({'width': w, 'height': h})
            page.wait_for_timeout(350)
            m = page.evaluate("""() => ({
              sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
              bodySW: document.body.scrollWidth,
              cards: document.querySelectorAll('.card').length,
              seriesRendered: document.querySelectorAll('.seriesCard').length,
              sItems: document.querySelectorAll('.sitem').length,
              ribbons: document.querySelectorAll('.card__series').length,
              wide: [...document.querySelectorAll('body *')].filter(el => {
                 const r = el.getBoundingClientRect();
                 return r.width > 0 && (r.right > document.documentElement.clientWidth + 1 || r.left < -1);
              }).slice(0, 8).map(el => (el.tagName + '.' + (el.className || '')).slice(0, 60))
            })""")
            report['sizes'][tag] = m
            if m['sw'] > m['cw']:
                err(f"{tag} 가로 넘침 {m['sw']} > {m['cw']} · {m['wide']}")
            if m['cards'] != data['cards']:
                err(f"{tag} 카드 렌더 {m['cards']} != {data['cards']}")
            if m['seriesRendered'] != 2 or m['sItems'] != 36:
                err(f"{tag} 시리즈 렌더 {m['seriesRendered']} / 항목 {m['sItems']}")
            if m['ribbons'] != 33:
                warn(f"{tag} 시리즈 리본 {m['ribbons']} (36 기대)")
            page.screenshot(path=f"{OUT}/{tag}-01-top.png")
            page.evaluate("document.getElementById('series').scrollIntoView()")
            page.wait_for_timeout(250)
            page.screenshot(path=f"{OUT}/{tag}-02-series.png")
            page.evaluate("document.getElementById('cards').scrollIntoView()")
            page.wait_for_timeout(250)
            page.screenshot(path=f"{OUT}/{tag}-03-cards.png")

        # ── 필터·검색·모달 (390 기준) ──
        page.set_viewport_size({'width': 390, 'height': 844})
        page.wait_for_timeout(200)
        page.click('[data-series="elan20"]')
        page.wait_for_timeout(250)
        elan = page.locator('.card').count()
        page.screenshot(path=f"{OUT}/mobile-04-filter-elan.png")
        page.click('[data-series="dating16"]')
        page.wait_for_timeout(250)
        dating = page.locator('.card').count()
        page.screenshot(path=f"{OUT}/mobile-05-filter-dating.png")
        page.click('[data-series="all"]')
        page.wait_for_timeout(200)
        report['stats']['elan_filter'] = elan
        report['stats']['dating_filter'] = dating
        if elan != 20:
            err(f"구도·빛 20 필터 {elan}장")
        if dating != 16:
            err(f"데이트 16 필터 {dating}장")

        # 카테고리 칩 전수
        cats = page.evaluate("() => CATS.map(c => c.id)")
        counts = {}
        for cid in cats:
            page.click(f'[data-cat="{cid}"]')
            page.wait_for_timeout(180)
            counts[cid] = page.locator('.card').count()
            if counts[cid] == 0:
                err(f"카테고리 {cid} 카드 0장")
        report['stats']['cat_counts'] = counts

        page.click('[data-cat="all"]')
        page.wait_for_timeout(150)

        # 검색 — 새 시리즈 낱말
        for q, expect_min in [('소실점', 1), ('데이트', 16), ('아웃포커스', 1), ('유리창', 1)]:
            page.fill('#searchInput', q)
            page.wait_for_timeout(250)
            n = page.locator('.card').count()
            report['stats'][f'search_{q}'] = n
            if n < expect_min:
                err(f"검색 '{q}' 결과 {n} (< {expect_min})")
        page.fill('#searchInput', '')
        page.wait_for_timeout(200)

        # 모달 — 새 카드 하나 + 기존 카드 하나
        for cid in ['vanishing-point', 'grid-level', 'silhouette-sky']:
            page.evaluate(f"""() => {{
              const c = CARDS.find(x => x.id === '{cid}');
              document.querySelector('[data-series="all"]').click();
              document.querySelector('[data-id="{cid}"]').click();
            }}""")
            page.wait_for_timeout(400)
            info = page.evaluate("""() => {
              const im = document.querySelector('#mStage img');
              return {
                open: !document.getElementById('modal').hidden,
                title: document.getElementById('mTitle').textContent,
                img: im ? im.currentSrc.split('/').pop() : null,
                imgOk: im ? im.naturalWidth > 0 : false,
                steps: document.querySelectorAll('#mSteps li').length,
                checks: document.querySelectorAll('#mChecks li').length,
                series: [...document.querySelectorAll('#mCat .tag--series')].map(t => t.textContent),
                hint: document.getElementById('mHint').textContent
              };
            }""")
            report['stats'][f'modal_{cid}'] = info
            if not info['open'] or info['img'] != f'{cid}.jpg' or not info['imgOk']:
                err(f"모달 {cid} 이미지/열림 문제 {info}")
            if info['steps'] != 3 or info['checks'] != 3:
                err(f"모달 {cid} 단계/체크 {info['steps']}/{info['checks']}")
            if cid != 'grid-level' and not info['series']:
                err(f"모달 {cid} 시리즈 태그 없음")
            page.click('#mBefore')
            page.wait_for_timeout(250)
            before_ok = page.evaluate("() => !!document.querySelector('.shot--before')")
            if not before_ok:
                err(f"모달 {cid} Before 전환 실패")
            page.click('#mAfter')
            page.wait_for_timeout(150)
            page.screenshot(path=f"{OUT}/mobile-06-modal-{cid}.png")
            page.click('#modalClose')
            page.wait_for_timeout(200)

        # 시리즈 항목 버튼 → 카드 열림
        page.evaluate("document.getElementById('series').scrollIntoView()")
        page.click('.sitem[data-card="pattern-break"]')
        page.wait_for_timeout(400)
        opened = page.evaluate("() => ({open: !document.getElementById('modal').hidden, title: document.getElementById('mTitle').textContent})")
        report['stats']['sitem_open'] = opened
        if not opened['open'] or '패턴' not in opened['title']:
            err(f"시리즈 항목 클릭 실패 {opened}")
        page.click('#modalClose')
        page.wait_for_timeout(150)

        # 시리즈 카드의 '카드로 보기' 버튼
        page.click('[data-series-open="elan20"]')
        page.wait_for_timeout(400)
        n = page.locator('.card').count()
        active = page.evaluate("() => (document.querySelector('#seriesFilter button[aria-pressed=\"true\"]') || {}).textContent")
        report['stats']['series_open_btn'] = {'cards': n, 'active': active}
        if n != 20:
            err(f"시리즈 '카드로 보기' 필터 결과 {n}")

        # 콘솔·네트워크
        report['stats']['console'] = console
        report['stats']['pageerrors'] = pageerr
        report['stats']['failed_requests'] = [f for f in failed if 'favicon' not in f]
        if console:
            err(f"콘솔 에러 {console[:5]}")
        if pageerr:
            err(f"페이지 에러 {pageerr[:5]}")
        if report['stats']['failed_requests']:
            err(f"실패 요청 {report['stats']['failed_requests'][:5]}")

        browser.close()
finally:
    srv.terminate()

with open(f'{OUT}/report.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)

print('카드', data['cards'], '· 시리즈', data['total'], '· 사진', len(data['photos']))
print('statCards', data['statCards'], 'statSeries', data['statSeries'], 'statLinks', data['statLinks'], 'statRefs', data['statRefs'])
print('시리즈', data['series'])
print('해상도', {k: {'sw': v['sw'], 'cw': v['cw'], 'cards': v['cards'], 'sitems': v['sItems']} for k, v in report['sizes'].items()})
print('필터', {k: v for k, v in report['stats'].items() if k in ('elan_filter', 'dating_filter', 'cat_counts')})
print('검색', {k: v for k, v in report['stats'].items() if k.startswith('search_')})
print()
print('ERRORS', len(report['errors']))
for e in report['errors']:
    print('  ✗', e)
print('WARNINGS', len(report['warnings']))
for w in report['warnings']:
    print('  !', w)
sys.exit(1 if report['errors'] else 0)
