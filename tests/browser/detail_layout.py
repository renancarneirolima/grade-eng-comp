from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width, height in [(320, 568), (390, 844), (800, 900), (801, 900), (1440, 900)]:
        page = browser.new_page(viewport={"width": width, "height": height}, has_touch=width <= 800)
        page.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse","computacao")')
        page.goto(BASE + "/?curso=computacao")
        card = page.locator('[data-course-id=calc2]')
        card.click()
        panel = page.locator("#panel")
        expect(panel).to_be_visible()
        expect(page.locator("#detail h3")).to_contain_text("Cálculo")
        expect(page.locator(".hours-breakdown")).to_be_visible()
        expect(page.locator("#detail ul")).to_contain_text("pendente")
        box = panel.bounding_box()
        if width <= 800:
            assert box["width"] == width - 24, box
            assert box["height"] <= height * 0.7 + 1, box
            expect(panel).to_have_css("padding-top", "12px")
            assert page.locator("#toggle").bounding_box()["height"] >= 44
            assert page.locator("#close").bounding_box()["width"] >= 44
        else:
            assert box["width"] == 441, box
            expect(panel).to_have_css("font-size", "16.8px")
        page.get_by_role("button", name="Fechar detalhes").click()
        expect(panel).not_to_be_visible()
        page.locator('[data-course-id=ac]').click()
        expect(page.locator("#hours-input")).to_be_visible()
        expect(page.locator("#save-hours")).to_be_visible()
        page.close()
        print(f"OK: ficha e atividade complementar em {width} × {height}")
