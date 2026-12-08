from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width, stroke in ((320, "2px"), (390, "2px"), (800, "2px"), (801, "3px"), (1440, "3px")):
        page = browser.new_page(viewport={"width": width, "height": 900})
        page.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse", "alimentos")')

        def check(title):
            expect(title).to_be_visible()
            expect(title).to_have_css("-webkit-text-stroke-width", stroke)
            expect(title).to_have_css("-webkit-text-stroke-color", "rgb(0, 0, 0)")
            expect(title).to_have_css("color", "rgb(255, 255, 255)")
            assert title.evaluate("el => getComputedStyle(el).paintOrder").startswith("stroke")

        page.goto(BASE + "/")
        check(page.locator("#home-title"))
        for title in page.locator(".course-choice strong").all():
            check(title)
        page.get_by_role("link", name="Engenharia de Alimentos", exact=True).click()
        check(page.locator("#planner-title"))
        expect(page.locator("#planner-eyebrow")).to_have_css("-webkit-text-stroke-width", "0px")
        expect(page.locator(".course .name").first).to_have_css("-webkit-text-stroke-width", "0px")
        assert page.evaluate("document.documentElement.scrollWidth") == width
        page.close()
        print(f"Contorno preto de {stroke} nos títulos em {width}px")
