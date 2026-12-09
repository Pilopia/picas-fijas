import { test, expect } from '@playwright/test';

test.describe('REQ-5 integración frontend con Pilopia API', () => {
  test('expone sólo la configuración de producción y permite jugar offline', async ({ page, context }) => {
    const runtime = await page.request.get('/assets/runtime-config.js');
    expect(runtime.ok()).toBe(true);
    const runtimeText = await runtime.text();
    expect(runtimeText).toContain('https://api.pilopia.com');
    expect(runtimeText).toContain('wss://api.pilopia.com');
    expect(runtimeText).not.toContain('8100');

    await page.goto('/');
    await expect(page.getByRole('heading', { name: '¿Cómo quieres jugar?' })).toBeVisible();
    expect(await page.evaluate(() => (globalThis as typeof globalThis & { __PICAS_FIJAS_CONFIG__?: { apiUrl?: string; wsUrl?: string } }).__PICAS_FIJAS_CONFIG__)).toMatchObject({
      apiUrl: 'https://api.pilopia.com',
      wsUrl: 'wss://api.pilopia.com',
    });

    await context.setOffline(true);
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await expect(page.getByRole('heading', { name: /Tu tablero está listo/ })).toBeVisible();
    await expect(page.getByText('Disponible sin conexión')).toBeVisible();
  });

  test('mantiene privacidad y estado de reconexión de una sala privada', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('button', { name: /Duelo humano 1v1/ }).click();
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await expect(page.getByText('tu credencial privada no se comparte')).toBeVisible();
    await page.locator('[data-screen="reconnect.html"]').click();
    await expect(page.getByRole('heading', { name: 'Conexión pausada' })).toBeVisible();
    await expect(page.getByText(/reloj competitivo permanece pausado/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reintentar conexión' })).toBeVisible();
  });

  test('muestra búsqueda pública compatible y conserva la partida contra la máquina', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Duelo humano 1v1/ }).click();
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await page.locator('[data-screen="public-list.html"]').click();
    await expect(page.getByRole('heading', { name: 'Encuentra una partida' })).toBeVisible();
    await page.getByRole('button', { name: 'Buscar rival' }).click();
    await expect(page.getByRole('heading', { name: 'Buscando rival compatible' })).toBeVisible();
    await expect(page.getByText('Tu partida contra La máquina continúa sin interrupción.')).toBeVisible();
    await page.getByRole('button', { name: 'Cancelar búsqueda' }).click();
    await expect(page.getByRole('heading', { name: 'Buscando rival compatible' })).toBeVisible();
  });
});
