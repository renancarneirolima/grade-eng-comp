from browser_support import BASE, chromium_options
import json
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 for course,prefix,dataset,minimum,reg in [('computacao','ecUfc','computingCourses',512,42),('producao','ufcPlanner:producao:2023.1:','productionCourses',320,51),('mecanica','ufcPlanner:mecanica:2024.1:','mechanicalCourses',256,52)]:
  pg=b.new_page(); pg.add_init_script(f'localStorage.setItem("ufcPlanner:preferredCourse","{course}")'); pg.goto(f'{BASE}/?curso={course}')
  rows=pg.evaluate(dataset)
  base={'done':[c[0] for c in rows if c[3]!='continuous'],'hours':{c[0]:1 for c in rows if c[3]=='continuous'}}
  def seed(opts=[],full=False):
   hours={c[0]:c[5] for c in rows if c[3]=='continuous'} if full else base['hours']
   data={'done':base['done']+[o['id'] for o in opts],'hours':hours,'optatives':opts}
   pg.evaluate('([k,d]) => localStorage.setItem(k+"PlanV1", JSON.stringify(d))',[prefix,data]); pg.reload()
  def opt(id,h,free):
   return {'id':id,'name':id,'hours':h,'semester':1,'free':free}
  seed()
  expect(pg.locator('#completed')).to_have_text(f'{reg} / {reg}')
  assert not pg.locator('#percent').inner_text().startswith('100')
  seed([opt('free-old',512,True)],True)
  assert not pg.locator('#percent').inner_text().startswith('100')
  catalog=pg.evaluate(dataset.replace("Courses", "Optatives"))
  required=set(base["done"])
  listed=[opt("opt-"+c[2],c[1],False) for c in catalog
          if c[1]==64 and all(id in required for id in c[3])][:(minimum-128)//64]
  assert sum(o["hours"] for o in listed)==minimum-128
  seed([opt("free-old",127,True),*listed],True)
  assert not pg.locator("#percent").inner_text().startswith("100")
  seed([opt("free-old",192,True),*listed],True)
  expect(pg.locator('#percent')).to_have_text('100%')
  print(course,'OK: parciais, optativas faltantes, limite livre e 100% real')
