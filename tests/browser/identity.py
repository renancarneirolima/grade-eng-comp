from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

courses = ("computacao", "producao", "mecanica", "eletrica", "alimentos")
artwork = {course: course + ".svg" for course in courses}
artwork.update({
    "computacao": "computacao-vetor.svg",
    "producao": "producao-vetor.svg",
    "mecanica": "mecanica-vetor.svg",
})
with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width, columns in ((320, 1), (390, 1), (680, 1), (681, 2), (800, 2), (801, 3), (1440, 3)):
        page = browser.new_page(viewport={"width": width, "height": 900})
        # Saved experiment preferences and old links must render the classic UI.
        page.add_init_script("""localStorage.setItem("ufcPlanner:appearance", "hibrido");
            localStorage.setItem("ufcPlanner:preferredCourse", "producao");""")
        page.goto(BASE + "/?tema=hibrido")
        expect(page.locator(".course-choice")).to_have_count(5)
        nearby_courses = page.locator("#explore-cards .course-choice")
        expect(nearby_courses).to_have_count(4)
        row_sizes = nearby_courses.evaluate_all("""cards => {
            const rows = new Map();
            for (const card of cards) {
                const top = card.getBoundingClientRect().top;
                rows.set(top, (rows.get(top) ?? 0) + 1);
            }
            return [...rows.values()];
        }""")
        assert row_sizes == [min(columns, 4 - i) for i in range(0, 4, columns)], row_sizes
        expect(page.locator("[data-ui-theme], #theme-switch")).to_have_count(0)
        for course in courses:
            card = page.locator(f'.course-choice[data-theme="{course}"]')
            assert card.evaluate("el => getComputedStyle(el).borderRadius") == "10.4px"
            assert artwork[course] in card.evaluate("el => getComputedStyle(el).backgroundImage")
        for course in ("computacao", "producao", "mecanica"):
            dimensions = page.evaluate("""async (path) => {
                const img = new Image();
                img.src = "assets/" + path;
                await img.decode();
                return [img.naturalWidth, img.naturalHeight];
            }""", artwork[course])
            assert dimensions == [1500, 844]
            source = page.request.get(BASE + "/assets/" + artwork[course])
            assert source.ok
            svg = source.text()
            assert "<path " in svg and "<image" not in svg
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
        print(f"{columns} coluna(s), artes e raio de 10,4 px confirmados em {width}px")
