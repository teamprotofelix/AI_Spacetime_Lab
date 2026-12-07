"""GENESIS v2.1 integration checks against a static HTTP subpath."""
import json
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        return


with ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=root.parent)) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    address = f'http://127.0.0.1:{server.server_port}/{root.name}/'

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'),
            args=['--no-sandbox'],
        )
        page = browser.new_page(accept_downloads=True, viewport={'width': 1440, 'height': 950})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(address)
        initial = page.evaluate('performance.getEntriesByType("resource").reduce((n,e)=>n+e.encodedBodySize,0)')
        assert initial < 1_500_000, initial
        page.evaluate("""localStorage.setItem('genesis.records', JSON.stringify([{
          question:'v2.0 기록', date:'2026-12-01T00:00:00.000Z', roleId:'math', role:'AI 수학자',
          evidence:'', prompt:'', response:'이전 모형', verdict:'미검증 가설', assessment:''
        }]))""")

        def go(fragment, selector):
            page.goto(address + '#' + fragment)
            page.locator(selector).first.wait_for()

        go('genesis-hub', '.program-card')
        expect(page.locator('.program-card')).to_have_count(4)
        decoded = page.evaluate("""async () => {
          const art = [...document.querySelectorAll('img[src^="assets/research/"]')];
          art.forEach(img=>img.loading='eager');
          await Promise.all(art.map(img=>img.decode()));
          return art.map(img=>[img.naturalWidth,img.naturalHeight]);
        }""")
        assert decoded == [[1920,1080]] * 5
        if os.getenv('SAVE_PREVIEW'):
            page.screenshot(path=os.environ['SAVE_PREVIEW'], full_page=True)

        routes = [
            ('genesis/C02','k','0.2'), ('genesis-s/S01','radius','2'),
            ('genesis-s/S02','n','10'),('genesis-i/I01','temperature','600'),
            ('genesis-i/I02','q','0.5'),('genesis-i/I03','theta','45'),
            ('genesis-v/V01','simulated','10'),('genesis-v/V02','k','0.2'),
            ('genesis-v/V03','prior','0.7'),
        ]
        for fragment, parameter, value in routes:
            go(fragment, '#program-experiment dd')
            metrics = page.locator('#program-experiment dl')
            original = metrics.text_content()
            page.locator('#research-' + parameter).fill(value)
            expect(metrics).not_to_have_text(original)
            camera = page.locator('[data-camera=right]')
            if camera.is_visible():
                canvas = page.locator('#program-experiment .stage canvas')
                camera.scroll_into_view_if_needed()
                page.wait_for_timeout(80)
                before = canvas.evaluate('c=>c.toDataURL()')
                camera.press('Enter')
                page.wait_for_timeout(80)
                assert canvas.evaluate('c=>c.toDataURL()') != before, fragment
            page.get_by_role('button',name='초기화',exact=True).click()
            expect(metrics).to_have_text(original)

        go('genesis/C02', '#program-experiment dd')
        expected = page.locator('#program-experiment dl').text_content()
        go('genesis-v/V02', '#program-experiment dd')
        expect(page.locator('#program-experiment dl')).to_have_text(expected)
        page.go_back()
        expect(page.locator('#program-experiment h2')).to_contain_text('C02')
        page.reload()
        expect(page.locator('#program-experiment h2')).to_contain_text('C02')

        go('genesis-i/I03', '#program-experiment dd')
        page.locator('[data-ai]').click()
        expect(page.locator('#research-project')).to_have_value('I')
        assert 'I03' in page.locator('#evidence').input_value()
        page.locator('#hypothesis').fill('<img src=x onerror=alert(1)>')
        page.locator('#response').fill('가설 검토')
        page.locator('#save-research').click()
        expect(page.locator('#archive article')).to_have_count(2)
        expect(page.locator('#archive img')).to_have_count(0)
        with page.expect_download() as captured:
            page.locator('#archive-json').click()
        data = json.loads(captured.value.path().read_text())
        assert data['records'][0]['snapshot']['experiment'] == 'I03'
        page.locator('#archive-import').set_input_files({
            'name':'backup.json','mimeType':'application/json','buffer':json.dumps(data).encode()
        })
        expect(page.locator('#research-status')).to_contain_text('가져오기 완료')
        expect(page.locator('#archive article')).to_have_count(2)
        page.reload()
        expect(page.locator('#archive article')).to_have_count(2)
        assert 'v2.0 기록' in page.locator('#archive').inner_text()

        page.locator('#api-panel summary').click()
        page.locator('#endpoint').fill('https://example.invalid/v1/chat/completions')
        page.locator('#model').fill('mock')
        page.locator('#api-key').fill('private-test-key')
        page.evaluate("""() => { window.fetch = (_, options) => new Promise((resolve, reject) => {
          options.signal.addEventListener('abort',()=>reject(new DOMException('cancel','AbortError')));
        }); }""")
        page.locator('#send-consent').check()
        page.locator('#api-send').click()
        page.locator('#api-cancel').click()
        expect(page.locator('#api-status')).to_contain_text('중단')
        page.evaluate("() => { window.fetch = async () => ({ok:false,status:429}); }")
        page.locator('#api-send').click()
        expect(page.locator('#api-status')).to_contain_text('429')
        assert page.evaluate("!JSON.stringify(Object.values(localStorage)).includes('private-test-key')")

        for width in (390,768,1440):
            page.set_viewport_size({'width':width,'height':950})
            for fragment in ['home','genesis-hub','genesis-s/S01','genesis-i/I03','genesis-v/V02','agents/V']:
                go(fragment,'h1')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), (fragment,width)
            page.locator('#theme').select_option('light')
            expect(page.locator('html')).to_have_attribute('data-theme','light')
        page.goto((root/'index.html').as_uri()+'#genesis-i/I01')
        expect(page.locator('#program-experiment dl')).to_contain_text('등확률 소거 하한')
        assert not errors, errors
        browser.close()
        print(f'PASS: 4 programs, 9 new experiment views, subpath HTTP, persistence and backup, XSS rendering, API mock cancel/error, 390/768/1440px, initial resource bytes {initial:,}')
    server.shutdown()
