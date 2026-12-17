"""Mobile motion check against a running Next.js site; no mail is sent."""
import os
from playwright.sync_api import sync_playwright

BASE=os.environ.get("PORTFOLIO_URL","http://localhost:3000")
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"),headless=True,args=["--no-sandbox"])
    for width,height in [(320,720),(390,844),(430,932)]:
        page=browser.new_page(viewport={"width":width,"height":height},is_mobile=True,has_touch=True,reduced_motion="no-preference")
        errors=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        page.goto(BASE,wait_until="networkidle")
        for selector in [".about-heading",".about-intro-card",".service-row",".featured-skills",".electric-heading",".project-preview",".career-row",".contact-heading",".inquiry-intro"]:
            target=page.locator(selector).first
            target.evaluate('(element)=>element.scrollIntoView({behavior:"instant",block:"center"})')
            target.wait_for(state="visible")
            page.wait_for_timeout(150)
            assert target.get_attribute("data-mobile-enter") is not None, (width,selector)
            page.wait_for_timeout(750)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width,selector)
        assert page.locator(".about-lead strong").evaluate("(e)=>getComputedStyle(e).color")=="rgb(66, 85, 30)"
        assert page.locator('[data-project-theme="bugflow"] .project-heading h3').evaluate("(e)=>getComputedStyle(e).color")=="rgb(223, 198, 255)"
        page.get_by_role("button",name="Pause portfolio animations").click()
        assert page.locator("[data-mobile-enter]").count()==0
        assert page.locator(".about-heading").evaluate("(e)=>getComputedStyle(e).opacity")=="1"
        assert not errors,errors
        for slug in ["fair-tours","bugflow","cinesense"]:
            page.goto(BASE+"/projects/"+slug,wait_until="networkidle")
            target=page.locator("[data-case-heading]").first
            target.evaluate('(e)=>e.scrollIntoView({behavior:"instant",block:"center"})')
            page.wait_for_timeout(850)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width,slug)
        page.close()
    page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,reduced_motion="reduce")
    page.goto(BASE,wait_until="networkidle")
    page.locator(".about-intro-card").evaluate('(e)=>e.scrollIntoView({behavior:"instant",block:"center"})')
    assert page.locator("[data-mobile-enter]").count()==0
    assert page.locator(".about-lead strong").evaluate("(e)=>getComputedStyle(e).color")=="rgb(66, 85, 30)"
    page.close()
    page=browser.new_page(viewport={"width":1440,"height":900},reduced_motion="no-preference")
    page.goto(BASE,wait_until="networkidle")
    page.locator(".about-intro-card").evaluate('(e)=>e.scrollIntoView({behavior:"instant",block:"center"})')
    page.wait_for_timeout(1100)
    assert page.locator("[data-mobile-enter]").count()==0
    assert page.locator(".about-lead strong").evaluate("(e)=>getComputedStyle(e).color")!="rgb(66, 85, 30)"
    print("Mobile entrances, static colors, motion controls, case pages and desktop isolation passed.")
    browser.close()
