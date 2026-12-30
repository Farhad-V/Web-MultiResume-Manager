"""Local offline prototype smoke checks: pip install playwright pillow; playwright install chromium."""
from pathlib import Path
from io import BytesIO
from PIL import Image
import os
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).parent
def capture(page, name):
    image = Image.open(BytesIO(page.screenshot(full_page=True))).convert('RGB')
    image.thumbnail((1400, 2400))
    image.save(ROOT / (name + '.webp'), quality=78, method=6)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'), args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1400,'height':1000},device_scale_factor=1)
    errors=[];requests=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('request',lambda r: requests.append(r.url))
    page.goto((ROOT/'index.html').as_uri())
    page.evaluate('document.fonts.ready')
    assert page.locator('#cards article').count()==3
    capture(page, 'resume-library')
    page.locator('#search').fill('backend');assert page.locator('#cards article').count()==1
    page.locator('#status').select_option('inactive');assert page.locator('#noMatch').is_visible()
    page.locator('#clear').click()
    card=page.locator('#cards article').first
    card.locator('summary').click();assert card.get_by_text('Access protection').is_visible()
    card.get_by_role('button',name='Select link').click()
    assert card.get_by_label('Sample public link').input_value().startswith('https://example.test')
    card.get_by_role('button',name='Edit resume',exact=True).click()
    page.locator('#display summary').click()
    capture(page, 'resume-editor')
    page.locator('#title').fill('Updated example resume')
    page.locator('#saveResult').is_visible()
    page.get_by_role('button',name='Save demo resume').click()
    assert page.get_by_role('heading',name='Updated example resume').is_visible()
    page.locator('#cards article').first.get_by_role('button',name='View public resume').click()
    assert page.locator('#publicGate').is_visible()
    page.locator('#password').fill('wrong');page.get_by_role('button',name='View resume',exact=True).click()
    assert 'Incorrect' in page.locator('#passwordError').inner_text()
    page.locator('#password').fill('demo');page.get_by_role('button',name='View resume',exact=True).click()
    assert page.locator('#publicResume').is_visible()
    capture(page, 'public-resume')
    page.get_by_role('button',name='Generated PDF').click();assert 'no real PDF' in page.locator('#publicFeedback').inner_text()
    page.locator('#public [data-page=library]').click()
    page.locator('#cards article').last.get_by_role('button',name='View public resume').click()
    assert page.get_by_text('Resume unavailable',exact=True).is_visible()
    page.locator('nav [data-page=create]').click()
    page.locator('#title').fill('New sample');page.get_by_role('button',name='Save demo resume').click()
    assert page.locator('#cards article').count()==4
    page.locator('nav [data-page=dashboard]').click();assert page.locator('#dashTotal').inner_text()=='4'
    page.locator('nav [data-page=library]').click()
    page.locator('#theme').select_option('dark');assert page.locator('html').get_attribute('data-theme')=='dark'
    for width in [390,320]:
        page.set_viewport_size({'width':width,'height':844})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
    page.set_viewport_size({'width':390,'height':844})
    capture(page, 'mobile-dark')
    assert not errors,errors
    assert all(url.startswith('file:') for url in requests),requests
    print('PASS: filters/empty, sharing link selection, editor save and create, protected visitor (wrong/correct demo password), PDF control simulation, inactive access, dashboard, theme, 320/390px no overflow; no network requests or page errors.')
    browser.close()
