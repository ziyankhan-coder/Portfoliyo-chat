import os, json
from playwright.sync_api import sync_playwright
base=os.environ.get('PORTFOLIO_URL','http://localhost:3000')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 results={}
 for w,h in [(320,720),(390,844),(768,1024),(1440,900),(1920,1080)]:
  page=b.new_page(viewport={'width':w,'height':h},reduced_motion='no-preference')
  errors=[];bad=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('response',lambda r:bad.append([r.status,r.url]) if r.status>=400 else None)
  page.goto(base,wait_until='networkidle')
  page.wait_for_timeout(1500)
  # Observe live portrait and technology marquee at different timestamps.
  portrait=page.locator('.portrait-layer')
  before=portrait.evaluate('(el)=>getComputedStyle(el).transform'); page.wait_for_timeout(680);after=portrait.evaluate('(el)=>getComputedStyle(el).transform')
  active=page.locator('.hero-frame').evaluate('(el)=>el.classList.contains("loop-active")')
  if w>=768:assert active and before!=after,(w,before,after,active)
  page.evaluate('document.querySelector("#about").scrollIntoView({behavior:"instant"})');page.wait_for_timeout(1300)
  assert page.locator('.about-topic').count()==3
  page.locator('.about-topic').nth(1).locator('summary').click();assert page.locator('.about-topic').nth(1).get_attribute('open') is not None
  page.evaluate('document.querySelector(".about-metrics").scrollIntoView({behavior:"instant"})');page.wait_for_timeout(1800)
  vals=page.locator('[data-count] > [aria-hidden="true"]').all_text_contents();assert vals==['2','3','5,000+','5','100/100'],(w,vals)
  assert page.evaluate('document.documentElement.scrollWidth===innerWidth'),w
  clipping=page.evaluate("""() => [...document.querySelectorAll('h1,h2,h3,.metric-number,.section-kicker')].flatMap(e=>{const r=document.createRange();r.selectNodeContents(e);const rr=r.getBoundingClientRect();return rr.right>innerWidth+1||rr.left < -1?[{text:e.textContent,left:rr.left,right:rr.right}]:[]})""")
  assert not clipping,(w,clipping)
  page.get_by_role('button',name='Pause portfolio animations').click()
  assert page.evaluate('document.documentElement.dataset.motion')=='off'
  assert page.locator('.portrait-layer').evaluate('(el)=>getComputedStyle(el).animationName')=='none'
  page.get_by_role('button',name='Enable portfolio animations').click()
  assert page.evaluate('document.documentElement.dataset.motion')=='on'
  assert not errors and not bad,(errors,bad)
  results[w]={'motion_changes':before!=after,'counts':vals,'overflow':False,'errors':errors,'http_failures':bad}
  page.close()
 # Test reduced motion explicit resume and default static
 page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce')
 page.goto(base,wait_until='networkidle')
 assert page.locator('.portrait-layer').evaluate('(el)=>getComputedStyle(el).animationName')=='none'
 page.get_by_role('button',name='Enable portfolio animations').click();page.wait_for_timeout(400)
 assert page.locator('.portrait-layer').evaluate('(el)=>getComputedStyle(el).animationName')=='portrait-breathe'
 # Countup sample across time while scrolling onto metric.
 page.evaluate('document.querySelector(".metrics-grid").scrollIntoView({behavior:"instant",block:"center"})')
 page.wait_for_timeout(350);early=page.locator('[data-count] > [aria-hidden="true"]').all_text_contents()
 page.wait_for_timeout(1600);end=page.locator('[data-count] > [aria-hidden="true"]').all_text_contents()
 assert early!=end,(early,end)
 print(json.dumps(results,indent=2))
 print('Count-up sampled:',early,'→',end)
 b.close()
