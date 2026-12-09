from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright
with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width in (320, 390, 1440):
        page = browser.new_page(viewport={"width": width, "height": 850})
        page.goto(BASE + "/")
        page.get_by_role("link", name="Engenharia Civil", exact=True).click()
        page.get_by_role("button", name="Não", exact=True).click()
        expect(page.locator("#planner-banner")).to_have_attribute("data-theme", "civil")
        assert page.evaluate("document.documentElement.scrollWidth") == width
        expect(page.locator(".parallel-cards .tag")).to_have_text(["0/124 h", "0/180 h"])
        expect(page.locator('[data-course-id="estagio-curricular-supervisionado"]')).to_contain_text("160 h")
        page.locator('[data-course-id="laboratorio-de-eletrotecnica-residencial"]').click()
        expect(page.locator("#detail")).to_contain_text("Correquisito")
        expect(page.locator("#detail")).to_contain_text("Eletrotécnica Residencial")
        expect(page.locator("#detail")).to_contain_text("Total: 32 h")
        page.locator("#close").click()
        page.locator("#planner-banner").screenshot(path=f"/tmp/civil-{width}.png")
        page.close()
        print(f"Civil: banner, estágio e correquisito conferidos em {width}px")
    browser.close()
