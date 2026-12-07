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
        prediction = '예측은 간섭 증가\n반증은 간섭 불변'
        page.locator('#prediction').fill(prediction)
        page.locator('#response').fill('가설 검토')
        page.locator('#save-research').click()
        expect(page.locator('#archive article')).to_have_count(2)
        expect(page.locator('#archive img')).to_have_count(0)
        with page.expect_download() as captured:
            page.locator('#archive-json').click()
        data = json.loads(captured.value.path().read_text())
        saved = data['records'][0]
        assert saved['snapshot']['experiment'] == 'I03'
        assert saved['prediction'] == prediction
        page.locator('#archive-import').set_input_files({
            'name':'backup.json','mimeType':'application/json','buffer':json.dumps(data).encode()
        })
        expect(page.locator('#research-status')).to_contain_text('가져오기 완료')
        expect(page.locator('#archive article')).to_have_count(2)
        page.reload()
        expect(page.locator('#archive article')).to_have_count(2)
        assert 'v2.0 기록' in page.locator('#archive').inner_text()

        page.locator('#archive [data-restore="0"]').click()
        expect(page.locator('#prediction')).to_have_value(prediction)
        page.locator('#build').click()
        assert prediction in page.locator('#gen-prompt').input_value()
        with page.expect_download() as proposed:
            page.locator('#copy-proposal').click()
        assert json.loads(proposed.value.path().read_text())['predictionAndFalsifier'] == prediction
        page.locator('#save-research').click()
        expect(page.locator('#archive article')).to_have_count(3)
        assert [r['prediction'] for r in page.evaluate("ResearchArchive.records()")] == [prediction,prediction]

        old_v1 = {key:value for key,value in saved.items() if key != 'prediction'}
        old_v1.update(id='old-v1-record-00001', prompt='원래 프롬프트의 예측과 반증')
        page.locator('#archive-import').set_input_files({
            'name':'earlier-v1.json','mimeType':'application/json',
            'buffer':json.dumps({'schemaVersion':1,'records':[old_v1]}).encode()
        })
        expect(page.locator('#archive article')).to_have_count(4)
        page.locator('#archive article').filter(
            has=page.locator('pre').filter(has_text=old_v1['id'])
        ).get_by_role('button',name='불러오기').click()
        expect(page.locator('#research-status')).to_contain_text('별도로 저장된 예측·반증 조건이 없어')
        expect(page.locator('#gen-prompt')).to_have_value(old_v1['prompt'])
        with page.expect_download() as original:
            page.locator('#export-gen').click()
        assert original.value.path().read_text() == old_v1['prompt']

        # Download the exact byte limit from the UI and import after clearing storage.
        key = 'genesis.program.records.v1'
        previous = page.evaluate('(key)=>localStorage.getItem(key)',key)
        page.evaluate("""record => {
          const records=Array.from({length:11},(_,i)=>({...record,id:'boundary-record-'+i,
            response:i<10?'한'.repeat(33000):''}));
          const used=new TextEncoder().encode(ResearchArchive.serialize(records)).length;
          records.at(-1).response='x'.repeat(ResearchArchive.maxBytes-used);
          ResearchArchive.update(()=>records);
        }""",saved)
        with page.expect_download() as captured:
            page.locator('#archive-json').click()
        boundary_file=captured.value.path()
        assert boundary_file.stat().st_size == 1024*1024
        page.evaluate('(key)=>localStorage.removeItem(key)',key)
        page.reload()
        page.locator('#archive-import').set_input_files(boundary_file)
        expect(page.locator('#archive article')).to_have_count(12)
        assert page.evaluate('(key)=>localStorage.getItem(key)',key).encode() == boundary_file.read_bytes()
        page.evaluate('([key,value])=>localStorage.setItem(key,value)',[key,previous])
        go('agents/C','#api-panel')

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

        # A cancelled transport may still deliver a response while a new request is active.
        page.evaluate("""() => {
          window.requests=[];
          window.fetch=(_,options)=>new Promise(resolve=>requests.push({
            signal:options.signal, prompt:JSON.parse(options.body).messages[0].content,
            answer(text){resolve({ok:true,json:async()=>({choices:[{message:{content:text}}]})});}
          }));
        }""")
        project=page.locator('#research-project')
        response=page.locator('#response')
        assessment=page.locator('#assessment')
        verdict=page.locator('#verdict')
        send=page.locator('#api-send')
        consent=page.locator('#send-consent')
        page.locator('#hypothesis').fill('GENESIS-C 전용 연구 질문')
        response.fill('C 기존 결과')
        assessment.fill('C 독립 검증')
        verdict.select_option('모형 내부 재현')
        consent.check()
        send.click()
        assert 'GENESIS-C 전용 연구 질문' in page.evaluate('requests[0].prompt')
        project.select_option('V')
        expect(response).to_have_value('')
        expect(assessment).to_have_value('')
        expect(verdict).to_have_value('미검증 가설')
        assert page.evaluate('requests[0].signal.aborted')
        page.locator('#hypothesis').fill('GENESIS-V 전용 연구 질문')
        consent.check()
        send.click()
        assert 'GENESIS-V 전용 연구 질문' in page.evaluate('requests[1].prompt')
        page.evaluate("async () => {requests[0].answer('C 늦은 응답'); await new Promise(r=>setTimeout(r,0));}")
        expect(response).to_have_value('')
        expect(send).to_be_disabled()
        page.evaluate("() => requests[1].answer('V 전용 AI 응답')")
        expect(response).to_have_value('V 전용 AI 응답')
        page.locator('#save-research').click()
        newest=page.evaluate('ResearchArchive.records()[0]')
        assert newest['project']=='V' and newest['response']=='V 전용 AI 응답'

        project.select_option('C')
        expect(response).to_have_value('C 기존 결과')
        expect(assessment).to_have_value('C 독립 검증')
        expect(verdict).to_have_value('모형 내부 재현')
        consent.check()
        send.click()
        page.locator('#review-next').click()
        assert page.evaluate('requests[2].signal.aborted')
        expect(page.locator('#role')).to_have_value('reviewer')
        assert 'C 기존 결과' in page.locator('#evidence').input_value()
        page.evaluate("async () => {requests[2].answer('인계 전 응답'); await new Promise(r=>setTimeout(r,0));}")
        expect(response).to_have_value('')

        consent.check()
        send.click()
        page.locator('#archive [data-restore="0"]').click()
        assert page.evaluate('requests[3].signal.aborted')
        expect(project).to_have_value('V')
        page.evaluate("async () => {requests[3].answer('복원 전 응답'); await new Promise(r=>setTimeout(r,0));}")
        expect(response).to_have_value('V 전용 AI 응답')
        consent.check()
        send.click()
        page.locator('#prediction').fill('새 조건')
        assert page.evaluate('requests[4].signal.aborted')
        page.evaluate("async () => {requests[4].answer('조건 변경 전 응답'); await new Promise(r=>setTimeout(r,0));}")
        expect(response).to_have_value('V 전용 AI 응답')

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
