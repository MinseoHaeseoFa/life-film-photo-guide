import os, subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = '/workspace/work/repos/life-film-photo-guide'
OUT = '/workspace/downloads/life-film-2026-12-12/new-cards'
os.makedirs(OUT, exist_ok=True)
ENV = dict(os.environ)
ENV['LD_LIBRARY_PATH'] = '/workspace/.local/lib/chromedeps/usr/lib/x86_64-linux-gnu:' + ENV.get('LD_LIBRARY_PATH', '')
PORT = 8795
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'],
                       cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
ids = ['glass-reflection', 'thirds-basic', 'lens-flare']
try:
    with sync_playwright() as p:
        b = p.chromium.launch(env=ENV)
        pg = b.new_page(viewport={'width': 800, 'height': 900})
        pg.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='networkidle')
        for cid in ids:
            pg.evaluate("""(cid) => {
              const el = document.querySelector('[data-id="' + cid + '"]');
              el.scrollIntoView(); el.click();
            }""", cid)
            pg.wait_for_function("() => { const im = document.querySelector('#mStage img'); return im && im.complete && im.naturalWidth > 0; }", timeout=8000)
            pg.wait_for_timeout(350)
            pg.wait_for_timeout(500)
            pg.screenshot(path=f'{OUT}/{cid}.png')
            pg.evaluate("() => document.getElementById('modalClose').click()")
            pg.wait_for_timeout(150)
        b.close()
finally:
    srv.terminate()
print('done')
