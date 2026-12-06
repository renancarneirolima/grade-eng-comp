from browser_support import BASE, chromium_options
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 pg=b.new_page(viewport={'width':1280,'height':900})
 pg.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse","computacao")')
 pg.goto(BASE+'/?curso=computacao')
 expect(pg.locator('[data-course-id=qui]')).to_contain_text('Fundamentos de Química Aplicada à Engenharia')
 for i in range(11,19):
  pg.locator('#add-semester').click()
  expect(pg.locator('.term')).to_have_count(i)
  if i>15: expect(pg.locator('#semester-limit-warning')).to_contain_text('até 15 semestres')
 expect(pg.locator('#add-semester')).to_be_disabled()
 for i in range(17,14,-1):
  pg.locator('#remove-semester').click()
  expect(pg.locator('.term')).to_have_count(i)
 expect(pg.locator('#semester-limit-warning')).to_be_empty()
 print('OK: 16º–18º avisam, 18 bloqueia adição, 15 limpa aviso')
