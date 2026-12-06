from browser_support import BASE, chromium_options
import re,sys
from playwright.sync_api import sync_playwright, expect
base=BASE
with sync_playwright() as p:
 b=p.chromium.launch(**chromium_options())
 for course,prefix,prev,mobile in [
  ("computacao","ecUfc",127,False),("computacao","ecUfc",128,True),("computacao","ecUfc",192,True),
  ("producao","ufcPlanner:producao:2023.1:",128,False)]:
  ctx=b.new_context(viewport={"width":390 if mobile else 1280, "height":844},has_touch=mobile)
  page=ctx.new_page()
  page.add_init_script(f"""if (!localStorage.getItem("test-seeded")) {{
   localStorage.setItem("test-seeded","yes");
   localStorage.setItem("ufcPlanner:preferredCourse","{course}");
   localStorage.setItem("{prefix}SelectedOptatives", JSON.stringify([{{id:"free-existing",name:"Atividade Salva",hours:{prev},semester:1,free:true}}]));
   localStorage.setItem("{prefix}Done",'["free-existing"]');
  }}""")
  page.goto(base+f"/?curso={course}")
  errors=[]
  page.on("pageerror",lambda e: errors.append(str(e)))
  saved=page.locator('[data-course-id="free-existing"]')
  expect(saved).to_have_class(re.compile(r'\bdone\b'))
  page.locator("#optatives").click()
  expect(page.locator("#free-optative")).to_contain_text(f"{prev} / 128 h")
  expect(page.locator(".free-hours-warning")).to_have_count(int(prev>128))
  page.locator("#free-optative").click()
  if prev<128:
   expect(page.locator("#free-hours")).to_have_attribute("max","1")
   page.locator("#free-name").fill("Teste uma hora")
   page.locator("#free-hours").fill("2")
   alerts=[]
   def read_alert(d):
    alerts.append(d.message)
    d.dismiss()
   page.once("dialog",read_alert)
   page.locator("#continue-free").click()
   assert alerts and "1 e 1 h" in alerts[0]
   page.locator("#free-hours").fill("1")
   page.locator("#continue-free").click()
   page.locator("#confirm-optative").click()
   expect(page.locator("#panel")).not_to_be_visible()
   page.reload()
   page.locator("#optatives").click()
   expect(page.locator("#free-optative")).to_contain_text("128 / 128 h")
  else:
   expect(page.locator("#free-hours")).to_have_count(0)
   expect(page.locator("#continue-free")).to_have_count(0)
   if prev>128:
    expect(page.locator(".free-hours-warning")).to_contain_text("64 h acima")
    page.reload()
    expect(saved).to_have_class(re.compile(r'\bdone\b'))
    page.locator("#optatives").click()
    expect(page.locator(".free-hours-warning")).to_contain_text("64 h acima")
    assert page.evaluate(f'JSON.parse(localStorage.getItem("{prefix}SelectedOptatives"))[0].hours')==192
    page.locator('[data-remove-optative="free-existing"]').click()
    expect(page.locator(".free-hours-warning")).to_have_count(0)
    page.locator("#free-optative").click()
    expect(page.locator("#free-hours")).to_have_attribute("max","128")
  assert not errors, errors
  print(f"{course} {prev}h OK")
  ctx.close()
