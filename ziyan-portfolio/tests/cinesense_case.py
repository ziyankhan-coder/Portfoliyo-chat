"""Run against the locally served portfolio using Playwright Chromium."""
import os
from playwright.sync_api import sync_playwright

BASE = os.environ.get("PORTFOLIO_URL", "http://localhost:3000")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox"])
    for width, height in [(320, 720), (390, 844), (768, 1024), (1024, 900), (1440, 900), (1920, 1080)]:
        page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
        errors, bad = [], []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: bad.append(response.url) if response.status >= 400 else None)
        page.goto(BASE + "/projects/cinesense", wait_until="networkidle")
        assert page.get_by_role("heading", level=1).get_attribute("aria-label") == "CineSense AI."
        assert page.locator(".cine-mode").count() == 2
        assert page.locator(".cine-steps li").count() == 6
        assert page.locator(".cine-feature li").count() == 7
        assert page.locator("[data-count] > [aria-hidden='true']").all_text_contents() == ["5,000+"]
        for selector in [".cine-hero", ".cine-cover", ".cine-overview", ".cine-discovery", ".cine-features", ".cine-gallery"]:
            page.locator(selector).evaluate("(el)=>el.scrollIntoView({block:'start',behavior:'instant'})")
            page.wait_for_timeout(100)
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), (width, selector)
        for el in page.locator(".cine-title-mask,.cine-section-title,.cine-metric,.cine-mode,.cine-feature,.cine-frame-header").all():
            assert el.evaluate("(el)=>el.scrollWidth <= el.clientWidth + 2"), (width, el.get_attribute("class"))
        for img in page.locator(".cine-case img").all():
            img.scroll_into_view_if_needed()
            page.wait_for_function("(im)=>im.complete && im.naturalWidth > 0", arg=img.element_handle())
            v = img.evaluate("(im)=>({w:im.getBoundingClientRect().width,h:im.getBoundingClientRect().height,nw:im.naturalWidth,nh:im.naturalHeight})")
            assert v["w"] <= v["nw"] + 1 and abs(v["h"]/v["w"] - v["nh"]/v["nw"]) < .015
        if width == 1440:
            page.locator(".cine-explore").click()
            page.wait_for_url("**/projects/cinesense#cine-discovery")
            assert page.locator("#cine-discovery").evaluate("(el)=>el.getBoundingClientRect().top >= 0 && el.getBoundingClientRect().top < innerHeight")
            with page.expect_popup() as popup_info:
                page.locator(".cine-cover .cine-image").click()
            popup = popup_info.value
            popup.wait_for_load_state()
            assert popup.url.endswith("/images/cinesense-home.webp")
            popup.close()
        assert not errors and not bad, (width, errors, bad)
        print(width, "responsive case study structure and image checks passed")
        page.close()

    page = browser.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="no-preference")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE + "/projects/cinesense", wait_until="networkidle")
    page.wait_for_timeout(1100)
    stage = page.locator(".cine-hero-stage")
    stage.hover(position={"x": 120, "y": 110})
    page.wait_for_timeout(160)
    assert stage.get_attribute("data-pointer-active") is not None
    page.locator(".cine-cover").evaluate("(el)=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(350)
    glow = page.locator(".cine-cover .cine-frame-glow")
    before = glow.evaluate("(el)=>getComputedStyle(el).transform")
    page.wait_for_timeout(700)
    assert before != glow.evaluate("(el)=>getComputedStyle(el).transform")
    page.locator(".cine-highlights").evaluate("(el)=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(1800)
    assert page.locator("[data-count] > [aria-hidden='true']").all_text_contents() == ["5,000+"]
    page.get_by_role("button", name="Pause portfolio animations").click()
    assert glow.evaluate("(el)=>getComputedStyle(el).animationName") == "none"
    page.get_by_role("button", name="Enable portfolio animations").click()
    assert glow.evaluate("(el)=>getComputedStyle(el).animationName") == "cine-projector-glow"
    for slug, marker in [("fair-tours", ".fair-case"), ("bugflow", ".bug-case")]:
        page.goto(BASE + "/projects/" + slug, wait_until="networkidle")
        assert page.locator(marker).count() == 1 and page.locator(".cine-case").count() == 0
    assert not errors, errors
    print("Motion preference, pointer lighting, counter, navigation and existing routes passed.")
    browser.close()
