from browser_support import BASE, chromium_options
import re
from playwright.sync_api import sync_playwright,expect
base=BASE+'/?curso='
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 ctx=b.new_context(viewport={'width':1250,'height':900})
 ctx.add_init_script("""if(!localStorage.getItem("fixture")) {
 localStorage.setItem("fixture","yes");
 localStorage.setItem("ufcPlanner:preferredCourse","computacao");
 localStorage.setItem("ecUfcContinuousHours",'{"ac":37}');
 localStorage.setItem("ecUfcSelectedOptatives",'[{"id":"free-old","name":"Optativa Salva","hours":192,"semester":1,"free":true}]');
 localStorage.setItem("ecUfcDone",'["prog","free-old"]');
 }""")
 a=ctx.new_page(); c=ctx.new_page(); d=ctx.new_page()
 for pg in [a,c]:pg.goto(base+'computacao')
 d.goto(base+'producao')
 card=lambda pg,id:pg.locator(f'[data-course-id="{id}"]')
 expect(card(a,'free-old')).to_have_class(re.compile(r'\bdone\b'))
 expect(card(a,'ac')).to_contain_text('37/136 h')
 assert a.evaluate('localStorage.getItem("ecUfcPlanV1")') is None
 card(a,'calc1').click()
 a.locator('#toggle').click()
 expect(card(c,'calc1')).to_have_class(re.compile(r'\bdone\b'))
 c.locator('#add-semester').click()
 expect(a.locator('.term')).to_have_count(11)
 a.reload()
 expect(card(a,'calc1')).to_have_class(re.compile(r'\bdone\b'))
 expect(card(a,'free-old')).to_have_class(re.compile(r'\bdone\b'))
 expect(a.locator('.term')).to_have_count(11)
 d.locator('#parallel .course').first.click()
 d.locator('#hours-input').fill('25')
 d.locator('#save-hours').click()
 expect(d.locator('#parallel .course').first).to_contain_text('25/80 h')
 while a.locator('#panel').is_visible(): a.locator('#close').click()
 a.locator('#reset').click()
 a.locator('#reset').click()
 expect(card(c,'calc1')).not_to_have_class(re.compile(r'\bdone\b'))
 expect(card(c,'free-old')).to_have_count(0)
 d.reload()
 expect(d.locator('#parallel .course').first).to_contain_text('25/80 h')
 c.reload()
 expect(card(c,'free-old')).to_have_count(0)
 print('OK: duas abas na mesma sessão, migração, 192h preservadas, sincronização e reset isolado')
 fail=b.new_page()
 fail.add_init_script("Storage.prototype.setItem = () => {throw Error('quota')};")
 fail.goto(base+'computacao')
 if fail.locator('#course-prompt').is_visible(): fail.get_by_role('button',name='Não',exact=True).click()
 card(fail,'calc1').click()
 fail.locator('#toggle').click()
 expect(fail.locator('#storage-status')).to_contain_text('Não foi possível salvar')
 expect(card(fail,'calc1')).to_have_class(re.compile(r'\bdone\b'))
 print('OK: falha de gravação avisa e mantém alteração na aba')
