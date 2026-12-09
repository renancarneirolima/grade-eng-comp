from browser_support import BASE, chromium_options
import re
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 pg=b.new_page(viewport={'width':1280,'height':940})
 pg.add_init_script('localStorage.setItem("ufcPlanner:preferredCourse",new URLSearchParams(location.search).get("curso"))')
 base=BASE+'/?curso='
 pg.goto(base+'producao')
 rows=pg.evaluate('productionCourses')
 required=[r[0] for r in rows if r[3]!='continuous' and r[0] not in ('TK0277','TK0238')]
 # Keep dependencies valid when removing a leaf. Find a fixture whose structural hours
 # leave enough room to reach precisely 2,699 / 2,700 using the two hour counters.
 while sum(r[5] for r in rows if r[0] in required)>2699:
  leaves=[r for r in rows if r[0] in required and r[0]!='TK0275' and not any(r[0] in k[6] for k in rows if k[0] in required)]
  required.remove(max(leaves,key=lambda k:k[5])[0])
 raw=sum(r[5] for r in rows if r[0] in required)
 assert 0 < 2700-raw <= 240
 for n in [2699,2700]:
  p_hours=n-raw
  plan={'done':required,'hours':{'EXT0018':min(160,p_hours),'ZZ002':max(0,p_hours-160)}}
  pg.evaluate('(d) => localStorage.setItem("ufcPlanner:producao:2023.1:PlanV1",JSON.stringify(d))',plan)
  pg.reload()
  stage=pg.locator('[data-course-id=TK0238]')
  expect(stage).to_have_class(re.compile(r'\b'+('available' if n==2700 else 'locked')+r'\b'))
  stage.click()
  expect(pg.locator('#detail')).to_contain_text(f'{n:,}'.replace(',', '.')+' / 2.700 h')
  expect(pg.get_by_role('link',name='Procedimento oficial')).to_have_attribute('href',re.compile('pop-009'))
  pg.locator('#close').click()
  tcc=pg.locator('[data-course-id=TK0277]')
  expect(tcc).to_have_class(re.compile(r'\blocked\b'))
  tcc.click()
  expect(pg.locator('#detail')).to_contain_text('2.700')
  pg.locator('#stage-enrolled').check()
  expect(tcc).to_have_class(re.compile(r'\b'+('available' if n==2700 else 'locked')+r'\b'))
  assert 'TK0238' not in pg.evaluate('JSON.parse(localStorage.getItem("ufcPlanner:producao:2023.1:PlanV1")).done')
  pg.reload()
  expect(tcc).to_have_class(re.compile(r'\b'+('available' if n==2700 else 'locked')+r'\b'))
 p_hours=2699-raw
 stale={'done':required+['TK0238','TK0277'],'hours':{'EXT0018':min(160,p_hours),'ZZ002':max(0,p_hours-160)},'enrolled':['TK0238']}
 pg.evaluate('(d) => localStorage.setItem("ufcPlanner:producao:2023.1:PlanV1",JSON.stringify(d))',stale)
 pg.reload()
 expect(pg.locator('[data-course-id=TK0238]')).to_have_class(re.compile(r'\binconsistent\b'))
 expect(pg.locator('[data-course-id=TK0277]')).to_have_class(re.compile(r'\binconsistent\b'))
 pg.locator('[data-course-id=TK0277]').click()
 expect(pg.locator('#detail')).to_contain_text('2.699 / 2.700 h')
 pg.locator('#close').click()
 p_hours=2700-raw
 stale['hours']={'EXT0018':min(160,p_hours),'ZZ002':max(0,p_hours-160)}
 pg.evaluate('(d) => localStorage.setItem("ufcPlanner:producao:2023.1:PlanV1",JSON.stringify(d))',stale)
 pg.reload()
 expect(pg.locator('[data-course-id=TK0238]')).to_have_class(re.compile(r'\bdone\b'))
 expect(pg.locator('[data-course-id=TK0277]')).to_have_class(re.compile(r'\bdone\b'))
 pg.locator('[data-course-id=TK0277]').click()
 expect(pg.locator('#detail')).to_contain_text('2.860 / 2.700 h')
 print('OK: estágio e TCC não usam suas próprias horas para alcançar a carga mínima.')
 print('OK: TCC de Produção bloqueado a 2.699 h, liberado a 2.700 h com estágio matriculado sem contar as 160 h.')
 pg.goto(base+'computacao')
 rows=pg.evaluate('computingCourses')
 stage=next(r for r in rows if r[0]=='est')
 assert set(stage[6])=={r[0] for r in rows if isinstance(r[3],int) and r[3]<=6}
 for final in [False,True]:
  d={'done':[id for id in stage[6] if final or id!='calc1']}
  pg.evaluate('(d) => localStorage.setItem("ecUfcPlanV1",JSON.stringify(d))',d); pg.reload()
  sc=pg.locator('[data-course-id=est]')
  expect(sc).to_have_class(re.compile(r'\b'+('available' if final else 'locked')+r'\b'))
 pg.locator('[data-course-id=pfc2]').click()
 expect(pg.locator('#detail')).to_contain_text('plano de trabalho')
 print('OK: estágio de Computação exige 36 obrigatórias de 1º–6º; PFC II orienta sobre documentação.')
