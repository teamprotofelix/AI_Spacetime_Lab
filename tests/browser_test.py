"""Run from repo root after: python -m pip install playwright; install Chromium or use CHROMIUM_PATH."""
import os, subprocess, time, pathlib, tempfile
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
server=subprocess.Popen(['python','-m','http.server','8765','--bind','127.0.0.1'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.5)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
  page=browser.new_page(viewport={'width':1440,'height':960},accept_downloads=True)
  errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto('http://127.0.0.1:8765/');page.wait_for_selector('.lesson-card');assert page.locator('.lesson-card').count()==9
  page.locator('#theme').select_option('dark');page.screenshot(path='/mnt/data/spacetime_home_preview.png') if os.getenv('SAVE_PREVIEW') else None
  for name in ['cone','clock','lorentz','velocity','gravity','horizons','expansion','rocket','energy']:
   page.goto('http://127.0.0.1:8765/#'+name);page.wait_for_selector('#metrics .metric');assert page.locator('#canvas').is_visible()
   slider=page.locator('input[type=range]').first;before=page.locator('#metrics').inner_text();slider.focus();slider.press('Home');page.wait_for_timeout(60);after=page.locator('#metrics').inner_text();assert before!=after,(name,before,after)
   page.locator('#reset').click();assert page.locator('#metrics').inner_text()==before,(name,'reset')
   if name in ['cone','gravity']:
    old=page.locator('#canvas').evaluate('(c)=>c.toDataURL()');page.locator('#rotate').click();assert page.locator('#canvas').evaluate('(c)=>c.toDataURL()')!=old
   if name=='cone':
    page.locator('#complete').click();page.screenshot(path='/mnt/data/spacetime_lab_preview.png') if os.getenv('SAVE_PREVIEW') else None
   if name in ['clock','expansion']:
    old=page.locator('#canvas').evaluate('(c)=>c.toDataURL()');page.locator('#play').click();page.wait_for_timeout(500);page.locator('#play').click();assert page.locator('#canvas').evaluate('(c)=>c.toDataURL()')!=old
  page.locator('#to-research').click();page.wait_for_selector('#prompt');assert '반응물 질량' in page.locator('#prompt').input_value();page.locator('#question').fill('인과관계 검증');page.locator('#make').click();assert '인과관계 검증' in page.locator('#prompt').input_value();page.locator('#note-title').fill('테스트');page.locator('#note-body').fill('<script>안전한 텍스트</script>');page.locator('#add-note').click();assert '<script>' in page.locator('#notes').inner_text();page.reload();assert '테스트' in page.locator('#notes').inner_text();
  with page.expect_download() as dl:page.locator('#export-notes').click()
  assert dl.value.suggested_filename=='spacetime-notes.md'
  page.goto('http://127.0.0.1:8765/#learn');page.locator('#search').fill('빛 원뿔');assert page.locator('.lesson-card').count()>=1;page.locator('#search').fill('no_such_term');assert page.locator('.lesson-card').count()==0
  page.goto('http://127.0.0.1:8765/#home');assert '1/9' in page.locator('.stats').inner_text();page.locator('#theme').select_option('light');assert page.locator('html').get_attribute('data-theme')=='light';page.reload();assert page.locator('html').get_attribute('data-theme')=='light'
  for viewport in [{'width':390,'height':844},{'width':768,'height':1024}]:
   page.set_viewport_size(viewport)
   for route in ['home','cone','gravity','research','horizons']:
    page.goto('http://127.0.0.1:8765/#'+route);page.wait_for_timeout(100);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(viewport,route)
  assert not errors,errors
  browser.close();print('PASS: 9 labs, reset, rotation, playback, research export, local persistence, search, theme, mobile/tablet width; no JS exceptions')
finally:server.terminate();server.wait()
