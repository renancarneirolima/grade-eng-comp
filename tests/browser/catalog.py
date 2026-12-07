from browser_support import BASE, chromium_options
import re
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 pg=b.new_page(viewport={'width':1300,'height':900})
 pg.add_init_script("""if(!localStorage.getItem("fixture")) {
 localStorage.setItem("fixture","yes");
 localStorage.setItem("ufcPlanner:preferredCourse","computacao");
 localStorage.setItem("ecUfcPlanV1",JSON.stringify({
  done:["opt-11","opt-2","prog"],
  count:12,
  optatives:[{id:"opt-11",name:"Redes de Computadores II",hours:64,semester:12},{id:"opt-2",name:"Introdução à Robótica",hours:64,semester:12}],
  layout:{"opt-11":12,"opt-2":12},order:{"12":["opt-2","opt-11"]}
 }));
 localStorage.setItem("ufcPlanner:producao:2023.1:SelectedOptatives",JSON.stringify([{id:"opt-0",name:"Análise estratégica de custos",hours:32,semester:2}]));
 }""")
 pg.goto(BASE+'/?curso=computacao')
 card=lambda id:pg.locator(f'[data-course-id="{id}"]')
 expect(pg.locator('[data-semester="12"] .course')).to_have_count(2)
 expect(pg.locator('[data-semester="12"] .course').nth(0)).to_have_attribute('data-course-id','opt-2')
 expect(card('opt-TI0155')).to_have_class(re.compile(r'\binconsistent\b'))
 # Só Programação conta: a optativa migrada ainda tem pré-requisito pendente.
 expect(pg.locator('#hours')).to_have_text('64 h')
 card('opt-2').click()
 expect(pg.locator('#detail')).to_contain_text('catálogo anterior')
 pg.locator('#close').click()
 card('opt-TI0155').click()
 expect(pg.locator('#detail')).to_contain_text('Redes de Computadores I')
 pg.locator('#close').click()
 pg.locator('#optatives').click()
 expect(pg.locator('.optative-choice')).to_have_count(58)
 expect(pg.locator('.optative-choice',has_text='Introdução à Robótica')).to_have_count(0)
 expect(pg.locator('.optative-choice',has_text='Internet das Coisas')).to_have_count(1)
 expect(pg.locator('.optative-choice',has_text='Computação Quântica I')).to_have_count(1)
 expect(pg.locator('.optative-choice',has_text='Redes de Computadores II')).to_be_disabled()
 pg.locator('.optative-choice',has_text='Análise Aplicada I').click()
 pg.locator('#confirm-optative').click()
 expect(card('opt-CB0700')).to_have_class(re.compile(r'\blocked\b'))
 pg.reload()
 expect(card('opt-CB0700')).to_have_count(1)
 assert 'opt-TI0155' in pg.evaluate('JSON.parse(localStorage.ecUfcPlanV1).done')
 pg.goto(BASE+'/?curso=producao')
 expect(card('opt-TK0001')).to_have_count(1)
 pg.locator('#optatives').click()
 expect(pg.locator('.optative-choice')).to_have_count(25)
 print('OK: 58/25 optativas; pré-requisito; IDs e ordem migrados; duplicata histórica sem contagem')
