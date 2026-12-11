import { test, expect } from '@playwright/test';

const modes = [
  'Individual clásico',
  'Duelo máquina',
  'Carrera máquina',
  'Duelo humano 1v1',
  'Carrera humana 1v1',
];

test('las cinco modalidades funcionan en localhost sin iniciar el backend legado', async ({ page }) => {
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (/api\.pilopia\.com|:3000|:8100|github\.com|drive\.google\.com/i.test(request.url())) externalRequests.push(request.url());
  });

  await page.goto('/');
  for (const mode of modes) {
    await page.locator('.mode-card').filter({ hasText: mode }).click();
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    if (mode.includes('humano') || mode.includes('humana')) {
      await expect(page.getByRole('heading', { name: 'Crear sala privada' })).toBeVisible();
      await page.getByRole('button', { name: 'Inicio', exact: true }).click();
    } else {
      await expect(page.locator('#game-title')).toBeVisible();
      await page.getByRole('button', { name: 'Abandonar partida' }).click();
      await page.getByRole('button', { name: 'Inicio', exact: true }).click();
    }
  }

  const hrefs = await page.locator('a[href]').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(hrefs.every((href) => href !== null)).toBe(true);
  expect(hrefs.some((href) => /api\.pilopia\.com|:3000|:8100/i.test(href ?? ''))).toBe(false);
  expect(externalRequests).toEqual([]);
});
