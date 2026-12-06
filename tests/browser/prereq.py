from browser_support import BASE, chromium_options
import re
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 pg=b.new_page(viewport={'width':1300,'height':900})
 pg.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse","computacao")')
 pg.goto(BASE+'/?curso=computacao')
 card=lambda id:pg.locator(f'[data-course-id="{id}"]')
 def toggle(id):
  card(id).click(); pg.locator('#toggle').click(); pg.locator('#close').click()
 toggle('calc1'); toggle('calc2'); toggle('calc1')
 expect(card('calc2')).to_have_class(re.compile(r'\binconsistent\b'))
 expect(card('calc3')).to_have_class(re.compile(r'\blocked\b'))
 assert 'calc2' in pg.evaluate('JSON.parse(localStorage.ecUfcPlanV1).done')
 expect(pg.locator('#percent')).to_have_text('0%')
 card('calc3').click()
 expect(card('calc2')).to_have_class(re.compile('pending-prereq'))
 pg.locator('#close').click()
 toggle('calc1')
 expect(card('calc2')).to_have_class(re.compile(r'\bdone\b'))
 expect(card('calc3')).to_have_class(re.compile(r'\bavailable\b'))
 print('OK: cadeia não libera incorretamente; aviso no cartão e restauração sem perder conclusão')
