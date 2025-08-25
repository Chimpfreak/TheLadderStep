from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("http://localhost:8000")

    # Login
    page.fill('input[name="email"]', 'admin@admin.com')
    page.fill('input[name="password"]', '12345678')
    page.click('button[type="submit"]')

    # Wait for navigation to the home page
    page.wait_for_url("**/home")

    # Click the "Leaves" link
    page.click('a[href="/leaves"]')

    # Wait for the leaves page to load
    page.wait_for_url("**/leaves")

    # Take a screenshot
    page.screenshot(path="jules-scratch/verification/admin_leaves_page.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
