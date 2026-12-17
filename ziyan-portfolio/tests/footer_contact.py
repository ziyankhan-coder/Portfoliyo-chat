"""Check the shared footer and contact panel using the locally served portfolio."""
import os
from playwright.sync_api import sync_playwright

BASE = os.environ.get("PORTFOLIO_URL", "http://localhost:3000")
EMAIL = "ziyankhan809@gmail.com"
ROUTES = ["/", "/projects/fair-tours", "/projects/bugflow", "/projects/cinesense"]

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox"])
    for width, height in [(320, 720), (390, 844), (768, 1024), (1440, 900), (1920, 1080)]:
        context = browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce", permissions=["clipboard-read", "clipboard-write"])
        page = context.new_page()
        errors, bad = [], []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: bad.append(response.url) if response.status >= 400 else None)
        for route in ROUTES:
            page.goto(BASE + route, wait_until="networkidle")
            widget = page.locator(".quick-contact")
            trigger = widget.locator(".quick-contact-trigger")
            panel = widget.locator(".quick-contact-panel")
            footer = page.locator(".footer-editorial")
            assert widget.count() == 1 and footer.count() == 1
            assert trigger.get_attribute("aria-expanded") == "false" and not panel.is_visible()
            trigger.click()
            assert trigger.get_attribute("aria-expanded") == "true" and panel.is_visible()
            assert page.locator(":focus").get_attribute("aria-label") == "Close contact panel"
            assert panel.locator(f'a[href="mailto:{EMAIL}"]').count() == 1
            assert panel.locator('a[href^="https://www.linkedin.com/"]').count() == 1
            assert panel.locator('a[href="/#inquiry"]').count() == 1
            assert not panel.locator('a[href^="tel:"],a[href*="wa.me/"]').count()
            assert panel.evaluate("(el)=>{const r=el.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight}")
            page.keyboard.press("Escape")
            assert not panel.is_visible() and trigger.evaluate("(el)=>document.activeElement===el")
            trigger.click()
            panel.get_by_role("button", name="Copy email address").click()
            panel.get_by_role("status").get_by_text("Email address copied.").wait_for()
            assert page.evaluate("navigator.clipboard.readText()") == EMAIL
            page.mouse.click(8, 100)
            assert not panel.is_visible()
            footer.evaluate("(el)=>el.scrollIntoView({block:'end',behavior:'instant'})")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert footer.locator(".footer-word-mask").evaluate("(el)=>el.scrollWidth<=el.clientWidth+2")
            footer.get_by_role("link", name="Back to top").click()
            page.wait_for_function("scrollY < 120")
            assert not panel.is_visible()
        assert not errors and not bad, (width, errors, bad)
        print(width, "footer, keyboard interaction, default hidden panel, copy and all routes passed")
        context.close()

    page = browser.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="no-preference")
    page.goto(BASE + "/projects/cinesense", wait_until="networkidle")
    page.locator(".quick-contact-trigger").click()
    page.locator(".quick-contact-panel").get_by_role("link", name="Inquiry form", exact=False).click()
    page.wait_for_url("**/#inquiry")
    page.locator("#inquiry").wait_for()
    assert not page.locator(".quick-contact-panel").is_visible()
    page.locator(".footer-editorial").evaluate("(el)=>el.scrollIntoView({block:'end',behavior:'instant'})")
    page.wait_for_timeout(1200)
    wordmark = page.locator(".footer-wordmark em")
    assert wordmark.evaluate("(el)=>getComputedStyle(el).animationName") == "footer-ink-shift"
    page.get_by_role("button", name="Pause portfolio animations").click()
    assert wordmark.evaluate("(el)=>getComputedStyle(el).animationName") == "none"
    print("Inquiry navigation and shared footer motion preference passed.")
    browser.close()
