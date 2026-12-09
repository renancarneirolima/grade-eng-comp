import re
from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for width in (320, 390, 1440):
        page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        page.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse", "eletrica")')
        page.goto(BASE + "/?curso=eletrica")
        expect(page.locator("#planner-title")).to_have_text("Engenharia Elétrica")
        expect(page.locator("#planner-banner")).to_have_attribute("data-theme", "eletrica")
        assert "eletrica.svg" in page.locator("#planner-banner").evaluate("(el) => getComputedStyle(el).backgroundImage")
        assert page.request.get(BASE + "/assets/eletrica.svg").ok
        expect(page.locator(".parallel-cards .tag")).to_have_text(["0/64 h", "0/300 h"])
        expect(page.locator("#completed")).to_have_text("0 / 52")
        expect(page.locator("#plan-warning")).to_be_empty()
        lab = page.locator("[data-course-id=labdigital]")
        lab.click()
        expect(page.locator("#detail")).to_contain_text("Correquisitos")
        expect(page.locator("#detail")).to_contain_text("Curse junto ou depois")
        expect(page.locator("[data-course-id=fis2]")).to_have_class(re.compile("pending-prereq"))
        expect(lab).to_have_class(re.compile(r"\blocked\b"))
        page.locator("#close").click()

        page.locator("[data-course-id=digital]").click()
        page.locator(".move-course summary").click()
        page.locator("#move-semester").select_option("4")
        page.locator("#move-course").click()
        expect(lab).to_contain_text("correquisito fora de ordem")
        page.locator("#close").click()

        page.locator("#optatives").click()
        expect(page.locator(".optative-choice")).to_have_count(40)
        expect(page.locator("#free-optative")).to_contain_text("192 h")
        page.locator("#optative-search").fill("fontes alternativas")
        page.locator(".optative-choice:visible").click()
        expect(page.locator(".hours-breakdown")).to_contain_text("8 h")
        expect(page.locator("#detail")).to_contain_text("Circuitos Elétricos II (pendente)")
        page.locator("#confirm-optative").click()
        fonts = page.locator('[data-course-id=opt-fontes]')
        expect(fonts).to_have_class(re.compile(r"\blocked\b"))
        fonts.click()
        expect(page.locator("[data-course-id=circ2]")).to_have_class(re.compile("pending-prereq"))
        page.locator("#close").click()

        page.locator("#optatives").click()
        page.locator("#optative-search").fill("laboratorio de protecao")
        page.locator(".optative-choice:visible").click()
        expect(page.locator("#detail")).to_contain_text("Geração, Transmissão e Distribuição de Energia Elétrica (pendente)")
        expect(page.locator("#detail")).to_contain_text("Proteção de Sistemas Elétricos de Potência (fora da sua grade)")
        page.locator("#confirm-optative").click()
        page.locator('[data-course-id=opt-labprotecao]').click()
        expect(page.locator("#detail")).to_contain_text("Correquisitos")
        expect(page.locator("#detail")).to_contain_text("Proteção de Sistemas Elétricos de Potência (fora da sua grade)")
        page.locator("#close").click()
        page.locator("[data-course-id=ucee]").click()
        expect(page.locator("#detail")).to_contain_text("contam à parte")
        page.locator("#close").click()

        # One 64 h elective has 56 h of ordinary workload and 8 h of extension.
        # With a full UCEE, those 8 h cannot inflate the remaining workload.
        chain = ["calc1","calc2","calc3","fis1","fis2","ed","eletromag1","eletromag2","circ1","labcirc1","circ2","labcirc2","conversao"]
        for ucee, expected in ((300, 1124), (292, 1124), (291, 1123)):
            page.evaluate("""([ucee, chain]) => localStorage.setItem("ufcPlanner:eletrica:2023.1:PlanV1", JSON.stringify({
                done: ["opt-fontes", ...chain], hours: {ucee},
                optatives: [{id:"opt-fontes", name:"Fontes Alternativas de Energia", hours:64, semester:9}]
            }))""", [ucee,chain])
            page.reload()
            expect(page.locator("#percent")).to_have_attribute("title", f"{expected} de 3788 h curriculares")
            expect(page.locator("#hours")).to_have_text(f"{ucee + 64 + 768} h")
        assert page.evaluate("document.documentElement.scrollWidth") == width
        page.close()
        print(f"Elétrica {width}px: banner, catálogo, correquisitos e extensão sem duplicação")
