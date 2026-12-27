"""Run with Python Playwright and Chromium. Optionally pass a deployed URL."""
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from functools import partial
from playwright.sync_api import sync_playwright

if len(sys.argv) > 1:
    url = sys.argv[1]
else:
    handler = partial(SimpleHTTPRequestHandler, directory=Path(__file__).resolve().parents[1])
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"

with sync_playwright() as driver:
    browser = driver.chromium.launch(executable_path=os.getenv("CHROME"))
    for width in (320, 390, 1366):
        page = browser.new_page(viewport={"width": width, "height": 850},
                                reduced_motion="reduce" if width < 400 else "no-preference")
        page.set_default_timeout(20000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.route("https://fonts.*/*", lambda route: route.abort())
        page.goto(url, wait_until="domcontentloaded", timeout=30000)
        page.locator(".hero-cta a[href='#projects']").click()
        cards = page.locator(".project-card")
        count = cards.count()
        print(width, count, page.evaluate("document.documentElement.scrollWidth"), errors, flush=True)
        assert count >= 11
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.locator("#contact-mailto").get_attribute("href").startswith("mailto:")
        assert page.locator(".project-links a").count() >= 17
        page.locator(".walkthrough summary").first.press("Enter")
        assert page.locator(".walkthrough[open]").count() == 1
        search = page.locator("#project-search")
        search.fill("PYTHON evidence")
        assert cards.count() == 1 and "Context War" in cards.first.inner_text()
        category = page.locator('[data-category="Web & Backend"]')
        category.press("Enter")
        assert category.evaluate("el => el === document.activeElement")
        assert cards.count() == 0
        page.click("#clear-projects")
        assert cards.count() == count
        page.click("#theme-toggle")
        theme = page.locator("html").get_attribute("data-theme")
        page.goto(url + "?edit=true", wait_until="domcontentloaded", timeout=30000)
        assert page.locator("html").get_attribute("data-theme") == theme == "dark"
        page.click("#add-project-inline-btn")
        form = page.locator("#add-project-form")
        for name, value in dict(title="Local example", category="Testing", description="Browser check",
                                githubUrl="https://github.com/evil-git/personal-website").items():
            form.locator(f"[name={name}]").fill(value)
        form.locator("[type=submit]").click()
        page.keyboard.press("Escape")
        page.reload(wait_until="domcontentloaded", timeout=30000)
        search.fill("local example")
        assert cards.count() == 1 and "Local example" in cards.first.inner_text()
        assert not errors, errors
        page.close()
    browser.close()
