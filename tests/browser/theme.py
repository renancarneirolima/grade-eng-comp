from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width in (320, 390, 1440):
        page = browser.new_page(viewport={"width": width, "height": 900})
        page.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse", "computacao")')
        page.add_init_script("""if (localStorage.getItem("ufcPlanner:appearance") === null)
            localStorage.setItem("ufcPlanner:appearance", "zoidberg")""")
        address = BASE + "/?curso=computacao"
        page.goto(address)
        switch = page.locator("#theme-switch")
        root = page.locator("html")
        banner = page.locator("#planner-banner")
        classic_background = banner.evaluate("(el) => getComputedStyle(el).backgroundImage")
        assert root.get_attribute("data-ui-theme") is None
        expect(switch).to_have_text("Testar o visual híbrido")
        page.locator('[data-course-id=calc1]').click()
        page.locator("#toggle").click()
        page.locator("#close").click()
        prior_hours = page.locator("#hours").inner_text()
        assert prior_hours != "0 h"

        switch.click()
        expect(root).to_have_attribute("data-ui-theme", "hibrido")
        expect(switch).to_have_text("Voltar ao clássico")
        expect(page.locator("#hours")).to_have_text(prior_hours)
        assert classic_background == banner.evaluate("(el) => getComputedStyle(el).backgroundImage")
        assert "computacao.svg" in classic_background
        assert page.evaluate("document.documentElement.scrollWidth") == width
        page.reload()
        expect(root).to_have_attribute("data-ui-theme", "hibrido")
        page.get_by_role("link", name="Todos os cursos").click()
        expect(root).to_have_attribute("data-ui-theme", "hibrido")
        expect(page.locator("#explore-cards .course-choice")).to_have_count(4)
        page.locator("#current-card .course-choice").click()
        expect(page.locator("#hours")).to_have_text(prior_hours)
        switch.click()
        assert root.get_attribute("data-ui-theme") is None
        assert banner.evaluate("(el) => getComputedStyle(el).backgroundImage") == classic_background
        expect(page.locator("#hours")).to_have_text(prior_hours)
        page.reload()
        assert root.get_attribute("data-ui-theme") is None

        page.goto(address + "&tema=hibrido")
        expect(root).to_have_attribute("data-ui-theme", "hibrido")
        expect(page).to_have_url(address)
        for course in ("computacao", "producao", "mecanica", "eletrica", "alimentos"):
            page.goto(BASE + "/?curso=" + course)
            assert course + ".svg" in banner.evaluate("(el) => getComputedStyle(el).backgroundImage")
        page.goto(address + "&tema=classico")
        assert root.get_attribute("data-ui-theme") is None
        page.goto(address + "&tema=zine")
        expect(root).to_have_attribute("data-ui-theme", "hibrido")
        expect(page).to_have_url(address)
        page.goto(address + "&tema=classico")
        assert root.get_attribute("data-ui-theme") is None
        expect(page).to_have_url(address)
        expect(page.locator("#hours")).to_have_text(prior_hours)
        page.close()
        print(f"Tema opcional, retorno ao clássico e progresso preservado em {width}px")
