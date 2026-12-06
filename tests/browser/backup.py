from browser_support import BASE, chromium_options
import json,re
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 pg=b.new_page(viewport={'width':1300,'height':900},accept_downloads=True)
 pg.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse","computacao")')
 base=BASE+'/?curso='
 pg.goto(base+'computacao')
 pg.locator('[data-course-id=calc1]').click()
 pg.locator('#toggle').click();pg.locator('#close').click()
 pg.locator('[data-course-id=ac]').click();pg.locator('#hours-input').fill('33')
 pg.locator('#save-hours').click();pg.locator('#close').click()
 with pg.expect_download() as download:
  pg.locator('#export-plan').click()
 dl=download.value; assert dl.suggested_filename.startswith('grade-ufc-computacao-'); path=dl.path()
 assert json.loads(path.read_text())['plan']['hours']['ac']==33
 pg.goto(base+'producao')
 pg.locator('#backup-file').set_input_files(path)
 expect(pg.locator('#backup-status')).to_contain_text('outro curso')
 pg.goto(base+'computacao')
 pg.locator('#reset').click();pg.locator('#reset').click()
 expect(pg.locator('[data-course-id=ac]')).to_contain_text('0/136 h')
 def cancel(dialog): dialog.dismiss()
 pg.once('dialog',cancel)
 pg.locator('#backup-file').set_input_files(path)
 expect(pg.locator('[data-course-id=ac]')).to_contain_text('0/136 h')
 def accept(dialog): dialog.accept()
 pg.once('dialog',accept)
 pg.locator('#backup-file').set_input_files(path)
 expect(pg.locator('#backup-status')).to_contain_text('Backup restaurado')
 pg.reload()
 expect(pg.locator('[data-course-id=ac]')).to_contain_text('33/136 h')
 expect(pg.locator('[data-course-id=calc1]')).to_have_class(re.compile(r'\bdone\b'))
 pg.locator('#backup-file').set_input_files({'name':'nao-e-backup.json','mimeType':'application/json','buffer':b'{"foo":23}'})
 expect(pg.locator('#backup-status')).to_contain_text('não é um backup válido')
 print('OK: exportação, recusa de curso incorreto, cancelamento, recuperação persistente e arquivo inválido')
