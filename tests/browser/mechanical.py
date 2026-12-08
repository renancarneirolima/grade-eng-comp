import re
from browser_support import BASE, chromium_options
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width in (360, 1440):
        page = browser.new_page(viewport={"width": width, "height": 860}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(BASE + "/")
        expect(page.locator("#explore-cards .course-choice")).to_have_count(5)
        page.locator('#explore-cards [data-theme=mecanica]').click()
        expect(page.locator("#course-prompt")).to_be_visible()
        expect(page.locator("#course-prompt-title")).to_have_text("Seu curso é Engenharia Mecânica?")
        page.get_by_role("button", name="Não", exact=True).click()
        page.reload()
        expect(page.locator("#course-prompt")).not_to_be_visible()
        page.locator("#pin-course").click()
        expect(page.locator("#pinned-label")).to_be_visible()
        expect(page.locator("#planner-banner")).to_have_attribute("data-theme", "mecanica")
        assert "mecanica-vetor.svg" in page.locator("#planner-banner").evaluate("(el) => getComputedStyle(el).backgroundImage")
        banner = page.request.get(BASE + "/assets/mecanica-vetor.svg")
        assert banner.ok and "<path " in banner.text() and "<image" not in banner.text()
        expect(page.locator(".foot")).to_have_text("Fonte - Matriz Curricular de Engenharia Mecânica")
        assert page.evaluate("document.documentElement.scrollWidth") == width
        expect(page.locator(".parallel-cards .name")).to_have_text([
            "Atividades Complementares", "Unidade Curricular Especial de Extensão"
        ])
        expect(page.locator(".parallel-cards .tag")).to_have_text(["0/64 h", "0/80 h"])
        page.locator('[data-course-id=ac]').click()
        page.locator("#hours-input").fill("24")
        page.locator("#save-hours").click()
        expect(page.locator('[data-course-id=ac] .tag')).to_have_text("24/64 h")
        page.locator("#close").click()
        page.locator('[data-course-id=pi1]').click()
        expect(page.locator("#detail .hours-total")).to_have_text("Total: 96 h")
        expect(page.locator("#detail .hours-breakdown")).to_contain_text("88 h")
        expect(page.locator('[data-course-id=intro]')).to_have_class(re.compile(r"pending-prereq"))
        page.locator("#close").click()
        page.locator('[data-course-id=intro]').click()
        page.locator("#toggle").click()
        page.locator("#close").click()
        expect(page.locator('[data-course-id=pi1]')).to_have_class(re.compile(r"available"))
        page.locator("#optatives").click()
        expect(page.locator(".optative-choice")).to_have_count(32)
        page.locator("#optative-search").fill("Dinâmica dos Fluidos II")
        expect(page.locator(".optative-choice:visible")).to_have_count(1)
        page.locator("#close").click()
        page.get_by_role("link", name="Todos os cursos").click()
        expect(page.locator("#current-card .course-choice")).to_have_attribute("data-theme", "mecanica")
        expect(page.locator("#explore-cards .course-choice")).to_have_count(4)
        page.goto(BASE + "/?curso=computacao")
        expect(page.locator("#hours")).to_have_text("0 h")
        page.goto(BASE + "/?curso=mecanica")
        expect(page.locator('[data-course-id=ac] .tag')).to_have_text("24/64 h")
        assert not errors, errors
        page.close()
        print(f"OK: catálogo, procura, horas, pré-requisitos e progresso isolado de Mecânica em {width}px")
