import re

from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(**chromium_options())
    for width in (320, 390, 1440):
        page = b.new_page(viewport={"width": width, "height": 850})
        page.goto(BASE + "/")
        card = page.locator('#explore-cards [data-theme="ambiental"]')
        expect(card).to_contain_text("Engenharia Ambiental e Sanitária")
        card.click()
        page.get_by_role("button", name="Não", exact=True).click()
        expect(page.locator("#planner-banner")).to_have_attribute("data-theme", "ambiental")
        assert page.evaluate("document.documentElement.scrollWidth") == width
        expect(page.locator(".parallel-cards .tag")).to_have_text(["0/64 h", "0/176 h"])
        lab = page.locator('[data-course-id="TH0236"]')
        expect(lab).to_have_class(re.compile(r"\blocked\b"))
        lab.click()
        expect(page.locator("#detail")).to_contain_text("Eletrotécnica Residencial")
        expect(page.locator("#detail")).to_contain_text("Total: 32 h")
        expect(page.locator("#detail")).not_to_contain_text("TH0236")
        expect(page.locator(".foot")).to_contain_text("Quadro XI")
        page.locator("#planner-banner").screenshot(path=f"/tmp/ambiental-{width}.png")
        page.close()
        print(f"Ambiental: arte, carga e correquisito em {width}px")
    b.close()
