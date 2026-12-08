import re

from browser_support import BASE, chromium_options
from playwright.sync_api import expect, sync_playwright

cases = [
    ("computacao", "calc1", "calc2"),
    ("producao", "CB0704", "CB0705"),
    ("mecanica", "calc1", "calc2"),
    ("eletrica", "calc1", "calc2"),
    ("alimentos", "calc1", "calc2"),
]

with sync_playwright() as p:
    browser = p.chromium.launch(**chromium_options())
    for course, first, second in cases:
        page = browser.new_page()
        page.add_init_script(f'localStorage.setItem("ufcPlanner:preferredCourse", "{course}")')
        page.goto(f"{BASE}/?curso={course}")
        prerequisite = page.locator(f'[data-course-id="{first}"]')
        dependent = page.locator(f'[data-course-id="{second}"]')
        hours = page.locator("#hours")
        completed = page.locator("#completed")

        def toggle(card, expected_state):
            card.click()
            page.locator("#toggle").click()
            expect(card).to_have_class(re.compile(rf"\b{expected_state}\b"))
            page.locator("#close").click()

        toggle(prerequisite, "done")
        toggle(dependent, "done")
        expect(hours).to_have_text("128 h")
        expect(completed).to_have_text(re.compile(r"^2\s*/"))
        toggle(prerequisite, "available")
        expect(dependent).to_have_class(re.compile(r"\binconsistent\b"))
        expect(hours).to_have_text("0 h")
        expect(completed).to_have_text(re.compile(r"^0\s*/"))
        expect(page.locator("#percent")).to_have_text("0%")
        page.reload()
        expect(dependent).to_have_class(re.compile(r"\binconsistent\b"))
        expect(hours).to_have_text("0 h")
        toggle(prerequisite, "done")
        expect(dependent).to_have_class(re.compile(r"\bdone\b"))
        expect(hours).to_have_text("128 h")
        expect(completed).to_have_text(re.compile(r"^2\s*/"))
        page.close()
        print(f"{course}: horas saem da soma e voltam sem refazer a marcação")
