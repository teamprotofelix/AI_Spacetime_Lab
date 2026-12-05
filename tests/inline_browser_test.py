"""Isolated Chromium DOM tests with inlined project scripts/assets and an in-memory storage mock.
Does not test actual HTTP hosting, browser storage persistence, or live external APIs.
"""
from pathlib import Path
import base64,re,os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
css=(root/'style.css').read_text()
assets={str(p.relative_to(root)):'data:image/'+('svg+xml' if p.suffix=='.svg' else 'webp')+';base64,'+base64.b64encode(p.read_bytes()).decode() for p in (root/'assets').iterdir() if p.suffix in ['.webp','.svg']}
for k,v in assets.items():css=css.replace(k,v)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
# Map dynamically created image src to data URIs, emulate storage, and mock API response.
import json
mock='''<script>const memory=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)}});const art='''+json.dumps(assets)+''';const obs=new MutationObserver(()=>document.querySelectorAll('img[src^="assets/"]').forEach(i=>{if(art[i.getAttribute('src')])i.src=art[i.getAttribute('src')]}));obs.observe(document.documentElement,{subtree:true,childList:true});</script>'''
html=html.replace('<head>','<head>'+mock)
scripts=[]
for name in re.findall(r'<script defer src="([^"]+)"></script>',html):
 html=html.replace(f'<script defer src="{name}"></script>','');scripts.append('<script>'+(root/name).read_text().replace('</script>','<\\/script>')+'</script>')
html=html.replace('</body>',''.join(scripts)+'</body>')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':960},accept_downloads=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html);page.wait_for_selector('.lesson-card');assert page.locator('.lesson-card').count()==9
 def route(id,selector):
  page.evaluate('(id)=>location.hash=id',id);page.wait_for_selector(selector)
 for id in ['cone','clock','lorentz','velocity','gravity','horizons','expansion','rocket','energy']:
  route(id,'#metrics .metric');assert page.locator('#canvas').is_visible();before=page.locator('#metrics').inner_text();page.locator('input[type=range]').first.press('Home');assert page.locator('#metrics').inner_text()!=before,id;page.locator('#reset').click();assert page.locator('#metrics').inner_text()==before,id
 route('genesis','.gen-hero');assert page.locator('.lesson-card').count()==6;page.locator('[data-experiment="wave"]').click();page.wait_for_selector('#gen-canvas');assert page.locator('[data-mode="wave"]').get_attribute('aria-pressed')=='true'
 for mode in ['lattice','network','causal','wave','boost','expanse']:
  page.locator(f'[data-mode="{mode}"]').click();page.wait_for_selector('#gen-metrics .metric');page.wait_for_timeout(80);before=page.locator('#gen-canvas').evaluate('(c)=>c.toDataURL()');page.locator('#gen-turn').click();assert page.locator('#gen-canvas').evaluate('(c)=>c.toDataURL()')!=before,mode
  page.locator('#gen-controls input[type=range]').first.press('Home');page.locator('#gen-reset').click();page.locator('#gen-record').click();assert '저장' in page.locator('#gen-status').inner_text()
  if mode=='lattice':
   page.locator('#g-rule').select_option('complete');assert '343 / 343' in page.locator('#gen-metrics').inner_text();page.locator('#gen-reset').click()
  if mode=='expanse' and os.getenv('SAVE_PREVIEW'):
   page.screenshot(path='genesis_3d_preview.png')
 route('discovery','#run-sweep');page.locator('#run-sweep').click();assert page.locator('#sweep-output tbody tr').count()==7;page.locator('#fit').click();assert page.locator('#fit-output tbody tr').count()==5;assert 'K · a·t/τ' in page.locator('#fit-output').inner_text()
 route('agents','#gen-prompt');assert 'symbolic-fit' in page.locator('#evidence').input_value();page.locator('#role').select_option('theorist');assert 'AI 이론물리학자' in page.locator('#gen-prompt').input_value();page.locator('#response').fill('검증 전 응답 <script>test</script>');page.locator('#save-research').click();assert page.locator('#archive article').count()==1;page.locator('#review-next').click();assert page.locator('#role').input_value()=='reviewer';assert '검증 전 응답' in page.locator('#gen-prompt').input_value()
 page.locator('#api-panel summary').click();page.locator('#endpoint').fill('https://example.invalid/v1/chat/completions');page.locator('#model').fill('mock');page.locator('#api-key').fill('test-key');page.locator('#send-consent').check();page.evaluate('() => { window.fetch=async (url,opts)=>{if(!opts.body.includes("mock"))throw Error("request body");return {ok:true,json:async()=>({choices:[{message:{content:"MOCK_RESULT"}}]})}} }');page.locator('#api-send').click();page.wait_for_function('document.querySelector("#response").value==="MOCK_RESULT"');assert page.evaluate('!Array.from(memory.values()).join("").includes("test-key")');route('genesis','#main .gen-hero');route('agents','#gen-prompt');assert page.locator('#api-key').input_value()=='';assert page.locator('#archive article').count()==1
 for size in [{'width':390,'height':844},{'width':768,'height':1024}]:
  page.set_viewport_size(size)
  for id,selector in [('home','.hero'),('genesis','.gen-hero'),('genesis3d','#gen-canvas'),('discovery','#run-sweep'),('agents','#gen-prompt')]:
   route(id,selector);page.wait_for_timeout(100);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(size,id,page.evaluate('document.documentElement.scrollWidth'))
 assert not errors,errors
 b.close();print('PASS: isolated Chromium DOM: 9 original labs, 6 new 3D modes, rule sweep, fit, role handoff, archive, mock API, mobile/tablet width; no JS exceptions')
