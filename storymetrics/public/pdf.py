# Prints storymetrics/public/.pdf.html with headless Chrome (Playwright), appends the Story Clock primer,
# and writes storymetrics/storymetrics-beat-sheet.pdf (the file the sign-up form emails).
# Optional argument: a folder to save a PNG of every guide page, for checking.
import asyncio, io, os, sys
from playwright.async_api import async_playwright
from pypdf import PdfReader, PdfWriter
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, '.pdf.html'); out = os.path.join(here, '..', 'storymetrics-beat-sheet.pdf')
primer = os.path.join(here, 'assets', 'story-clock-primer.pdf')
async def main():
    async with async_playwright() as p:
        kw = {'executable_path': '/usr/bin/google-chrome'} if os.path.exists('/usr/bin/google-chrome') else {}
        b = await p.chromium.launch(args=['--no-sandbox', '--allow-file-access-from-files'], **kw)
        pg = await b.new_page()
        await pg.goto('file://' + src); await pg.wait_for_timeout(1500)
        data = await pg.pdf(format='Letter', print_background=True, margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'})
        if len(sys.argv) > 1:
            await pg.set_viewport_size({'width': 816, 'height': 1056})
            n = await pg.evaluate("document.querySelectorAll('.pg').length")
            for i in range(n):
                await pg.evaluate("i=>window.scrollTo(0,i*1056)", i); await pg.wait_for_timeout(150)
                await pg.screenshot(path=os.path.join(sys.argv[1], 'guide-%d.png' % (i + 1)))
        await b.close()
    w = PdfWriter()
    for r in (PdfReader(io.BytesIO(data)), PdfReader(primer)):
        for page in r.pages: w.add_page(page)
    w.add_metadata({'/Title': 'Storymetrics: The Four Acts & Thirteen Postures, with the Story Clock', '/Author': 'StoryCraft Academy, Inc.', '/Subject': 'A free story structure guide for novelists'})
    with open(out, 'wb') as f: w.write(f)
asyncio.run(main()); print('wrote', os.path.normpath(out))
