import { test, expect } from '@playwright/test';

// The shared article template must fill the existing site container on all
// screen sizes. Check both locales and two article types (CVRP/Math with Rust).
const routes = [
  '/pt/articles/modelo-deterministico-logistica-rust/',
  '/en/articles/deterministic-logistics-rust/',
  '/pt/articles/matematica-com-rust-modulo-1/',
  '/en/articles/math-with-rust-module-1/',
];

for (const route of routes) {
  test(`article width adapts to desktop, tablet and mobile: ${route}`, async ({ page }) => {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect(page.locator('article.article-body')).toBeVisible();

      const bounds = await page.evaluate(() => {
        const main = document.querySelector('main.container');
        const article = document.querySelector('article.article-body');
        const paragraph = article.querySelector(':scope > p') ?? article.querySelector('header p');
        const toc = article.querySelector('.article-toc');
        const cvrpHero = article.querySelector('.article-cover--cvrp');
        const measure = node => node?.getBoundingClientRect().width ?? null;
        return {
          main: measure(main),
          article: measure(article),
          paragraph: measure(paragraph),
          paragraphMaxWidth: getComputedStyle(paragraph).maxWidth,
          toc: measure(toc),
          hero: measure(cvrpHero),
          viewport: window.innerWidth,
        };
      });

      expect(bounds.article).toBeGreaterThan(0);
      expect(Math.abs(bounds.article - bounds.main)).toBeLessThanOrEqual(2);
      expect(Math.abs(bounds.paragraph - bounds.article)).toBeLessThanOrEqual(2);
      expect(bounds.paragraphMaxWidth).toBe('none');
      if (bounds.toc !== null) {
        expect(Math.abs(bounds.toc - bounds.article)).toBeLessThanOrEqual(2);
      }
      if (bounds.hero !== null) {
        expect(Math.abs(bounds.hero - bounds.article)).toBeLessThanOrEqual(2);
      }
      expect(bounds.article).toBeLessThanOrEqual(bounds.viewport);
    }
  });
}
