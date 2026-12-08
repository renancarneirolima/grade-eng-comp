import re
from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width in (360, 1440):
        page = browser.new_page(viewport={"width": width, "height": 900})
        page.goto(BASE + "/")
        page.locator('#explore-cards [data-theme=alimentos]').click()
        expect(page.locator("#course-prompt-title")).to_have_text("Seu curso é Engenharia de Alimentos?")
        page.get_by_role("button", name="Sim", exact=True).click()
        banner = page.locator("#planner-banner")
        expect(banner).to_have_attribute("data-theme", "alimentos")
        expect(banner.locator(".eyebrow")).to_have_text("UFC")
        assert "alimentos.svg" in banner.evaluate("(el) => getComputedStyle(el).backgroundImage")
        assert page.request.get(BASE + "/assets/alimentos.svg?v=1").ok
        assert page.evaluate("document.documentElement.scrollWidth") == width
        expect(page.locator("#percent")).to_have_attribute("title", "0 de 3868 h curriculares")
        expect(page.locator(".foot")).to_contain_text("currículo de 2027.1")
        expect(page.locator(".parallel-cards .name")).to_have_text([
            "Atividades Complementares", "Unidade Curricular Especial de Extensão",
        ])
        expect(page.locator(".parallel-cards .tag")).to_have_text(["0/120 h", "0/224 h"])
        page.locator('[data-course-id=ucee]').click()
        page.locator("#hours-input").fill("16")
        page.locator("#save-hours").click()
        page.locator("#close").click()
        page.locator('[data-course-id=intro]').click()
        expect(page.locator("#detail .hours-total")).to_have_text("Carga horária total: 64 h")
        expect(page.locator("#detail .hours-breakdown")).to_contain_text("Extensão")
        page.locator("#toggle").click()
        page.locator("#close").click()
        expect(page.locator("#hours")).to_have_text("80 h")
        expect(page.locator('[data-course-id=ucee] .tag')).to_have_text("16/224 h")
        page.locator('[data-course-id=calc2]').click()
        expect(page.locator('[data-course-id=calc1]')).to_have_class(re.compile(r"pending-prereq"))
        page.locator("#close").click()
        page.locator("#optatives").click()
        expect(page.locator(".optative-choice")).to_have_count(24)
        expect(page.locator("#free-optative")).to_contain_text("0 / 64 h")
        page.locator("#optative-search").fill("toxicologia")
        expect(page.locator(".optative-choice:visible")).to_have_count(1)
        page.locator("#close").click()
        page.reload()
        expect(page.locator("#hours")).to_have_text("80 h")
        page.get_by_role("link", name="Todos os cursos").click()
        expect(page.locator("#current-card .course-choice")).to_have_attribute("data-theme", "alimentos")
        page.close()
        print(f"OK: banner, horas, optativas, pré-requisitos e progresso de Alimentos em {width}px")
