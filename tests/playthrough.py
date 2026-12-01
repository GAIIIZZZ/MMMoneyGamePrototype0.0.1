"""Headless playthrough of v2-slice. Run: python3 tests/playthrough.py  (needs: pip install playwright && playwright install chromium)
Prints ERR [] when no JavaScript errors happened."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
GAME = (Path(__file__).resolve().parent.parent / 'v2-slice' / 'index.html').as_uri()
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(); errs = []
    for size in [(1920, 1080), (1366, 768)]:
      pg = await b.new_page(viewport={'width': size[0], 'height': size[1]})
      pg.on('pageerror', lambda e: errs.append(str(e)))
      await pg.goto(GAME); await pg.wait_for_timeout(700)
      await pg.click('#newlife'); await pg.click('#next'); await pg.click('#next'); await pg.click('#next'); await pg.wait_for_timeout(1500)
      await pg.click('#tipok'); await pg.wait_for_timeout(1500)
      await pg.click('#later'); await pg.wait_for_timeout(400)
      await pg.click('#h-phone'); await pg.wait_for_timeout(700); await pg.click('[data-m="1000"]'); await pg.wait_for_timeout(500)
      await pg.click('.who[data-p=land]'); await pg.wait_for_timeout(1000); await pg.keyboard.press('1'); await pg.wait_for_timeout(900)
      if await pg.is_visible('#tipok'): await pg.click('#tipok')
      for t in ['plan', 'tax', 'who']:
        await pg.click(f'#tabs [data-t={t}]'); await pg.wait_for_timeout(300)
        if await pg.is_visible('#tipok'): await pg.click('#tipok')
      assert 'ตอบอีก' not in await pg.inner_text('#endbtn'), 'end-month button still locked'
      await pg.click('#endbtn'); await pg.wait_for_timeout(2600); await pg.mouse.click(10, 10); await pg.wait_for_timeout(900)
      await pg.click('.who[data-p=fr]'); await pg.wait_for_timeout(1200); await pg.click('#chlist .ch[data-i="1"]'); await pg.wait_for_timeout(600)
      await pg.click('#endbtn'); await pg.wait_for_timeout(500)
      assert await pg.is_visible('#tipok'), 'demo end screen not shown'
      await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
      print(size, 'ok')
    print('ERR', errs)
    await b.close()
asyncio.run(main())
