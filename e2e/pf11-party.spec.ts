import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';

const evidenceRoot = path.resolve('evidence/visual/pf11');
fs.mkdirSync(evidenceRoot, { recursive: true });

for (const viewport of [{ width: 360, height: 640 }, { width: 390, height: 844 }, { width: 1280, height: 720 }]) {
  test(`Party conserva timer, bloc, historial y safe area en ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await expect(page.locator('.mode-card')).toHaveCount(5);
    await page.screenshot({ path: path.join(evidenceRoot, `home-light-${viewport.width}x${viewport.height}.png`), fullPage: false });
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await page.screenshot({ path: path.join(evidenceRoot, `classic-light-${viewport.width}x${viewport.height}.png`), fullPage: false });
    const timer = page.locator('.timer-chip');
    const initialTimer = await timer.innerText();
    await page.waitForTimeout(1100);
    await expect(timer).not.toHaveText(initialTimer);

    const digit = page.getByRole('button', { name: 'Dígito 7: neutral' });
    await digit.click();
    await expect(page.getByRole('button', { name: 'Dígito 7: descartado' })).toBeVisible();
    await page.getByRole('button', { name: 'Dígito 7: descartado' }).click();
    await expect(page.getByRole('button', { name: 'Dígito 7: confirmado' })).toBeVisible();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('pf-session') ?? '{}').deduceStates['7'])).toBe('confirmed');

    await page.getByRole('button', { name: 'Abrir historial de intentos' }).click();
    await expect(page.getByRole('dialog', { name: /Historial/ })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: /Historial/ })).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.getByRole('button', { name: 'Abandonar partida' }).click();
    const finishedTimer = await page.locator('.result-stats').textContent();
    await page.waitForTimeout(1100);
    expect(await page.locator('.result-stats').textContent()).toBe(finishedTimer);
    await page.getByRole('button', { name: 'Volver a jugar' }).click();
    await expect(page.getByRole('button', { name: 'Dígito 7: neutral' })).toBeVisible();
  });
}

test('Party no requiere fuentes ni iconos remotos en runtime', async ({ page }) => {
  const remoteRequests: string[] = [];
  page.on('request', (request) => { if (/fonts\.googleapis|fonts\.gstatic|cdn\./i.test(request.url())) remoteRequests.push(request.url()); });
  await page.goto('/');
  await expect(page.locator('.app-shell')).toBeVisible();
  expect(remoteRequests).toEqual([]);
});
