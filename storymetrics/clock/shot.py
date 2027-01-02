import os
BASE = os.path.dirname(os.path.abspath(__file__))
import sys, asyncio
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = b.new_page(viewport={'width':2400,'height':int(__import__('os').environ.get('H','1660'))})
    for f in sys.argv[1:]:
        pg.goto('file://'+os.path.abspath(f)); pg.wait_for_timeout(400)
        pg.screenshot(path=f.replace('.svg','.png'))
    b.close()
