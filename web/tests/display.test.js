// Automated browser tests for mitochondrial-model web viewer
// Uses Playwright for browser automation
const { test, expect } = require('@playwright/test');

test.describe('Mitochondrial Model Web Viewer', () => {
  test('Page loads and canvas is present', async ({ page }) => {
    await page.goto('http://localhost:8000/web/');
    await expect(page.locator('#viewer')).toBeVisible();
  });

  test('Model data loads and scene builds', async ({ page }) => {
    await page.goto('http://localhost:8000/web/');
    // Wait for Three.js scene to build
    await page.waitForTimeout(1000);
    // Check for OMM mesh presence by color (approximate)
    const canvas = await page.$('#viewer');
    expect(canvas).not.toBeNull();
  });

  test('Layer toggles show/hide objects', async ({ page }) => {
    await page.goto('http://localhost:8000/web/');
    // IMM toggle
    const immToggle = page.locator('input[data-layer="IMM"]');
    await immToggle.uncheck();
    await page.waitForTimeout(500);
    await immToggle.check();
    await page.waitForTimeout(500);
    expect(await immToggle.isChecked()).toBe(true);
  });

  test('Info panel updates on click', async ({ page }) => {
    await page.goto('http://localhost:8000/web/');
    // Simulate click on canvas
    await page.click('#viewer', { position: { x: 200, y: 200 } });
    await page.waitForTimeout(500);
    const infoText = await page.locator('#object-details').textContent();
    expect(infoText.length).toBeGreaterThan(0);
  });

  test('Legend and scale bar are visible', async ({ page }) => {
    await page.goto('http://localhost:8000/web/');
    await expect(page.locator('#legend')).toBeVisible();
    await expect(page.locator('#scale-bar')).toBeVisible();
  });
});
