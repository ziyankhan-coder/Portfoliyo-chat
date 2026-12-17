import os
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = os.environ.get("PORTFOLIO_URL", "http://localhost:3148")
SCREENSHOTS = os.environ.get("PORTFOLIO_SCREENSHOTS")
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox"])
    for w,h in [(320,720),(390,844),(768,1024),(1024,900),(1440,900),(1920,1080)]:
        page = browser.new_page(viewport={"width":w,"height":h}, reduced_motion="reduce")
        errors, bad = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: bad.append((r.status,r.url)) if r.status >= 400 else None)
        page.goto(BASE + "/projects/bugflow", wait_until="networkidle")
        assert page.get_by_role("heading",level=1).inner_text().replace("\n","") == "BugFlow."
        assert page.locator(".bug-milestone").count() == 3
        assert page.locator(".bug-api-row").count() == 3
        assert page.locator(".bug-lifecycle li").count() == 6
        assert page.locator("[data-count] > [aria-hidden='true']").all_text_contents() == ["5","3","6"]
        for i,selector in enumerate([".bug-hero", ".bug-cover", ".bug-overview", ".bug-milestones", ".bug-engineering", ".bug-interface", ".bug-interface-frame"]):
            el = page.locator(selector).first
            el.evaluate("(el)=>window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-80),behavior:'instant'})")
            page.wait_for_timeout(120)
            assert page.evaluate("document.documentElement.scrollWidth===innerWidth"), (w,selector)
            if SCREENSHOTS and w in [390,1440,1920]:
                page.screenshot(path=str(Path(SCREENSHOTS)/f"bugflow-{i}-{w}.png"))
        for el in page.locator(".bug-title-mask,.bug-facts,.bug-milestone,.bug-api-row,.bug-lifecycle,.bug-section-title").all():
            assert el.evaluate("(el)=>el.scrollWidth<=el.clientWidth+2"),(w,el.get_attribute("class"),el.inner_text())
        for image in page.locator(".bug-case img").all():
            image.scroll_into_view_if_needed()
            page.wait_for_function("(im)=>im.complete&&im.naturalWidth>0",arg=image.element_handle())
            info=image.evaluate("(im)=>({w:im.getBoundingClientRect().width,h:im.getBoundingClientRect().height,nw:im.naturalWidth,nh:im.naturalHeight})")
            assert info["w"]<=info["nw"]+1 and abs(info["h"]/info["w"]-info["nh"]/info["nw"])<.015,(w,info)
        assert not errors and not bad,(w,errors,bad)
        if w == 1440:
            page.locator(".bug-hero-actions a[href='#engineering']").click()
            page.wait_for_url("**/projects/bugflow#engineering")
            assert page.locator("#engineering").evaluate("(el)=>el.getBoundingClientRect().top>=0 && el.getBoundingClientRect().top < innerHeight - 80")
            image_link=page.locator(".bug-cover .bug-image-link")
            with page.expect_popup() as popup_info:
                image_link.click()
            popup=popup_info.value
            popup.wait_for_load_state()
            assert popup.url.endswith("/images/bugflow-dashboard.webp")
            popup.close()
        print(w, "layout, screenshots and exact project facts passed",flush=True)
        page.close()

    page=browser.new_page(viewport={"width":1440,"height":900},reduced_motion="no-preference")
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(BASE+"/projects/bugflow",wait_until="networkidle")
    page.wait_for_timeout(1000)
    stage=page.locator(".bug-hero-stage")
    stage.hover(position={"x":120,"y":110})
    page.wait_for_timeout(160)
    assert stage.get_attribute("data-pointer-active") is not None
    x=stage.evaluate("(el)=>el.style.getPropertyValue('--pointer-x')")
    stage.hover(position={"x":250,"y":180})
    page.wait_for_timeout(160)
    assert x!=stage.evaluate("(el)=>el.style.getPropertyValue('--pointer-x')")
    page.locator(".bug-cover").evaluate("(el)=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(400)
    glow=page.locator(".bug-cover .bug-frame-glow")
    before=glow.evaluate("(el)=>getComputedStyle(el).transform")
    page.wait_for_timeout(650)
    assert before != glow.evaluate("(el)=>getComputedStyle(el).transform")
    page.locator(".bug-metrics").evaluate("(el)=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(1800)
    assert page.locator("[data-count] > [aria-hidden='true']").all_text_contents()==["5","3","6"]
    page.get_by_role("button",name="Pause portfolio animations").click()
    assert glow.evaluate("(el)=>getComputedStyle(el).animationName")=="none"
    page.get_by_role("button",name="Enable portfolio animations").click()
    page.wait_for_timeout(150)
    assert glow.evaluate("(el)=>getComputedStyle(el).animationName")=="bug-glow-drift"
    assert not errors,errors
    for slug,selector in [("fair-tours",".fair-case"),("cinesense",".case-hero")]:
        page.goto(BASE+"/projects/"+slug,wait_until="networkidle")
        assert page.locator(selector).count()==1 and not page.locator(".bug-case").count()
    print("Pointer glow, animated frame, motion toggle, anchor, image popup and other routes passed.",flush=True)
    browser.close()
