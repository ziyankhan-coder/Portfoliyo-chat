import os
from playwright.sync_api import sync_playwright
from pathlib import Path
import json
base=os.environ.get('PORTFOLIO_URL','http://localhost:3000')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox'])
 results={}
 for name,w,h in [('desktop',1440,900),('mobile',390,844)]:
  page=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce')
  errors=[]; bad=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('response',lambda r:bad.append((r.status,r.url)) if r.status>=400 else None)
  page.goto(base,wait_until='networkidle')
  for section in ['about','services','skills','open-to-work','projects','experience','contact']:
   loc=page.locator('#'+section)
   loc.scroll_into_view_if_needed()
   page.evaluate('(id)=>document.getElementById(id).scrollIntoView({block:"start",behavior:"instant"})',section)
   page.wait_for_timeout(100)
  overflow=page.evaluate('({viewport:innerWidth,doc:document.documentElement.scrollWidth,body:document.body.scrollWidth})')
  assert overflow['doc']<=overflow['viewport'], overflow
  page.get_by_role('button',name='Open menu').click()
  assert page.get_by_role('navigation',name='Main navigation').is_visible()
  page.keyboard.press('Escape')
  assert not page.get_by_role('navigation',name='Main navigation').is_visible()
  page.locator('#inquiry input[name="name"]').fill('Test Visitor')
  page.locator('#inquiry input[name="email"]').fill('test@example.com')
  page.locator('#inquiry select[name="type"]').select_option('Freelance project')
  page.locator('#inquiry textarea[name="message"]').fill('A test inquiry.')
  # Simulate mail-service acceptance; never send a real inquiry from a smoke test.
  page.route('**/api/contact',lambda route:route.fulfill(status=200,content_type='application/json',body='{"ok":true}'))
  page.get_by_role('button',name='Send message').click()
  page.get_by_text('Message sent successfully!').wait_for()
  assert page.locator('#inquiry textarea[name="message"]').input_value()==''
  page.unroute('**/api/contact')
  page.route('**/api/contact',lambda route:route.fulfill(status=502,content_type='application/json',body='{"ok":false}'))
  page.locator('#inquiry input[name="name"]').fill('Test Visitor')
  page.locator('#inquiry input[name="email"]').fill('test@example.com')
  page.locator('#inquiry textarea[name="message"]').fill('A test inquiry.')
  page.get_by_role('button',name='Send message').click()
  page.get_by_text('Message not confirmed').wait_for()
  assert page.locator('#inquiry textarea[name="message"]').input_value()=='A test inquiry.'
  assert page.get_by_role('link',name='Open email draft').get_attribute('href').startswith('mailto:')
  page.unroute('**/api/contact')
  bad=[item for item in bad if not item[1].endswith('/api/contact')]
  for path,title in [('fair-tours','Fair Tours & Travels.'),('bugflow','BugFlow.'),('cinesense','CineSense AI.')]:
   page.goto(base+'/projects/'+path,wait_until='networkidle')
   assert page.locator('h1').inner_text()==title
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  results[name]={'viewport':overflow,'errors':errors,'failed_http':bad,'form':'Mocked send confirmation and failure fallback passed','case_studies':3,'menu':'Passed'}
  page.close()
 # Normal motion and scroll chapter colors
 page=browser.new_page(viewport={'width':1440,'height':900},device_scale_factor=1)
 page.goto(base,wait_until='networkidle');page.wait_for_timeout(850)
 page.evaluate('document.querySelector("#open-to-work").scrollIntoView({behavior:"instant"})')
 page.wait_for_timeout(950)
 results['motion']={'header_theme':page.locator('.site-header').get_attribute('data-current-theme'),'shadow_transform':page.locator('.light-bands').evaluate('(el)=>getComputedStyle(el).transform')}
 print(json.dumps(results,indent=2))
 browser.close()
