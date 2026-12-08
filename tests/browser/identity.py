from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

courses = ("computacao", "producao", "mecanica", "eletrica", "alimentos")
artwork = {course: course + ".svg" for course in courses}
artwork.update({
    "computacao": "computacao-banner.webp",
    "producao": "producao-banner.webp",
})
with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width in (320, 390, 1440):
        page = browser.new_page(viewport={"width": width, "height": 900})
        # Saved experiment preferences and old links must render the classic UI.
        page.add_init_script("""localStorage.setItem("ufcPlanner:appearance", "hibrido");
            localStorage.setItem("ufcPlanner:preferredCourse", "producao");""")
        page.goto(BASE + "/?tema=hibrido")
        expect(page.locator(".course-choice")).to_have_count(5)
        expect(page.locator("[data-ui-theme], #theme-switch")).to_have_count(0)
        for course in courses:
            card = page.locator(f'.course-choice[data-theme="{course}"]')
            assert card.evaluate("el => getComputedStyle(el).borderRadius") == "10.4px"
            assert artwork[course] in card.evaluate("el => getComputedStyle(el).backgroundImage")
        for course in ("computacao", "producao"):
            raster = page.evaluate("""async (path) => {
                const img = new Image();
                img.src = "assets/" + path;
                await img.decode();
                return [img.naturalWidth, img.naturalHeight];
            }""", artwork[course])
            assert raster == [1672, 941]
        assert page.evaluate("document.documentElement.scrollWidth") == width
        page.locator('#current-card [data-theme=producao]').click()
        banner = page.locator("#planner-banner")
        expect(banner).to_have_attribute("data-theme", "producao")
        color = banner.evaluate("el => getComputedStyle(el).backgroundImage")
        assert artwork["producao"] in color
        expect(page.locator("#planner-title")).to_have_text("Engenharia de Produção")
        for course in courses:
            page.goto(BASE + "/?curso=" + course)
            expect(banner).to_have_attribute("data-theme", course)
            asset = banner.evaluate("el => getComputedStyle(el).backgroundImage")
            assert artwork[course] in asset
        page.close()
        print(f"Clássico, identidade e raio de 10,4 px confirmados em {width}px")
