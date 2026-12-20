import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const viewports = [{ width: 360, height: 640 }, { width: 390, height: 844 }, { width: 1280, height: 720 }];
const footerLinks = {
  'Inicio': 'https://pilopia.com/',
  'Colabora con Pilopia': 'https://pilopia.com/apoyanos/',
  'Privacidad': 'https://pilopia.com/privacidad/',
  'Términos': 'https://pilopia.com/terminos/',
  'Desarrollado por Silverio Bernal': 'https://www.silverman.pro/',
};

for (const theme of ['light', 'dark'] as const) {
  for (const viewport of viewports) {
    test(`footer corporativo ${theme} ${viewport.width}x${viewport.height}`, async ({ page }, testInfo) => {
      const externalRequests: string[] = [];
      page.on('request', (request) => {
        if (/pilopia\.com|silverman\.pro/i.test(request.url())) externalRequests.push(request.url());
      });
      await page.setViewportSize(viewport);
      await page.goto('/');
      if (theme === 'dark') await page.getByRole('button', { name: 'Activar tema oscuro' }).click();
      const footer = page.getByTestId('corporate-footer');
      await expect(footer).toBeVisible();
      await expect(footer).toContainText('Juegos hechos con cariño.');
      await expect(footer).toContainText(`© ${new Date().getFullYear()} Pilopia. Todos los derechos reservados.`);
      await expect(footer.locator('img')).toHaveAttribute('src', 'assets/pilopia-logo-dark.svg');
      await expect(footer.locator('img')).toHaveAttribute('alt', 'Pilopia');
      for (const [label, href] of Object.entries(footerLinks)) await expect(footer.getByRole('link', { name: label })).toHaveAttribute('href', href);
      await footer.getByRole('link', { name: 'Inicio' }).focus();
      await page.keyboard.press('Tab');
      const focusedLink = footer.locator('a').nth(1);
      await expect(focusedLink).toBeFocused();
      expect(await focusedLink.evaluate((node) => getComputedStyle(node).outlineStyle)).not.toBe('none');
      expect(await footer.evaluate((node) => getComputedStyle(node).backgroundColor)).toBe('rgb(30, 27, 24)');
      expect(await footer.evaluate((node) => getComputedStyle(node).color)).toBe('rgb(255, 248, 244)');
      expect(externalRequests).toEqual([]);
      await page.screenshot({ path: testInfo.outputPath(`footer-${theme}-${viewport.width}x${viewport.height}.png`), fullPage: true });
    });
  }
}

test('el footer no invade una partida activa y el shell conserva el scroll contractual', async ({ page }) => {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await expect(page.locator('[data-testid="corporate-footer"]')).toHaveCount(0);
    await expect(page.locator('#game-title')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight)).toBe(true);
    await page.getByRole('button', { name: 'Abandonar partida' }).click();
    await expect(page.getByTestId('corporate-footer')).toBeVisible();
  }
});

test('el logo corporativo permanece empaquetado como recurso local', async () => {
  const bytes = fs.readFileSync(path.resolve('apps/web/src/assets/pilopia-logo-dark.svg'));
  const logo = bytes.toString('utf8');
  expect(logo).toContain('viewBox="0 0 204 56"');
  const blob = Buffer.concat([Buffer.from(`blob ${bytes.length}\0`), bytes]);
  expect(createHash('sha1').update(blob).digest('hex')).toBe('aadcb04d72b69449660b60fab32ce7e45e5ed8ee');
});
