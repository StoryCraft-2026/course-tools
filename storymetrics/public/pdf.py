# Prints storymetrics/public/.pdf.html to storymetrics/storymetrics-beat-sheet.pdf with headless Chrome (Playwright).
import asyncio, os, sys
from playwright.async_api import async_playwright
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, '.pdf.html'); out = os.path.join(here, '..', 'storymetrics-beat-sheet.pdf')
async def main():
    async with async_playwright() as p:
        kw = {'executable_path': '/usr/bin/google-chrome'} if os.path.exists('/usr/bin/google-chrome') else {}
        b = await p.chromium.launch(args=['--no-sandbox'], **kw)
        pg = await b.new_page()
        await pg.goto('file://' + src); await pg.wait_for_timeout(1500)
        await pg.pdf(path=out, format='Letter', print_background=True, margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'})
        if len(sys.argv) > 1:
            await pg.set_viewport_size({'width': 816, 'height': 1056})
            await pg.screenshot(path=sys.argv[1], full_page=True)
        await b.close()
asyncio.run(main()); print('wrote', os.path.normpath(out))
