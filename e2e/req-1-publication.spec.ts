import { test, expect } from '@playwright/test';

const basePath = '/picas-fijas/';

test.describe('frontend-static-publication-validation', () => {
  test('carga bajo base path, permite finalizar una partida y conserva historial al recargar', async ({ page }) => {
    const externalRequests: string[] = [];
    page.on('request', (request) => { if (!request.url().startsWith('http://127.0.0.1:4200')) externalRequests.push(request.url()); });
    await page.goto(basePath);
    await expect(page.getByRole('heading', { name: /Tu próxima gran/ })).toBeVisible();
    await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
    expect(await page.evaluate(() => document.querySelector('link[rel="manifest"]')?.getAttribute('href'))).toBe('manifest.webmanifest');
    expect(await page.evaluate(() => navigator.serviceWorker.ready.then((registration) => registration.active?.scriptURL.endsWith('/pf-sw.js')))).toBeTruthy();
    await page.getByRole('button', { name: 'Personalizado' }).click();
    await page.locator('#custom-length').fill('3');
    await page.locator('#custom-repeats').check();
    await page.locator('#custom-has-limit').check();
    await page.locator('#custom-attempts').fill('1');
    await page.getByRole('button', { name: 'Aplicar configuración' }).click();
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await page.getByRole('button', { name: 'Añadir dígito 9' }).click();
    await page.getByRole('button', { name: 'Añadir dígito 8' }).click();
    await page.getByRole('button', { name: 'Añadir dígito 7' }).click();
    await page.getByRole('button', { name: 'Confirmar' }).click();
    await expect(page.getByRole('heading', { name: /^(¡Victoria!|Derrota|Partida terminada)$/ })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: /Tu próxima gran/ })).toBeVisible();
    await page.getByRole('button', { name: 'Estadísticas' }).click();
    await expect(page.getByRole('heading', { name: 'Estadísticas' })).toBeVisible();
    await expect(page.getByText('Partidas')).toBeVisible();
    expect(externalRequests).toEqual([]);
  });

  test('aísla IndexedDB entre contextos y no emite solicitudes externas', async ({ browser }) => {
    const first = await browser.newContext();
    const second = await browser.newContext();
    const firstPage = await first.newPage();
    const secondPage = await second.newPage();
    const externalRequests: string[] = [];
    for (const page of [firstPage, secondPage]) page.on('request', (request) => { if (!request.url().startsWith('http://127.0.0.1:4200')) externalRequests.push(request.url()); });
    await firstPage.goto(basePath); await secondPage.goto(basePath);
    await firstPage.evaluate(async () => {
      const request = indexedDB.open('picas-fijas-local', 3);
      await new Promise<void>((resolve, reject) => { request.onupgradeneeded = () => { const db = request.result; if (!db.objectStoreNames.contains('game-results')) db.createObjectStore('game-results', { keyPath: 'resultId' }); if (!db.objectStoreNames.contains('preferences')) db.createObjectStore('preferences', { keyPath: 'id' }); }; request.onerror = () => reject(request.error); request.onsuccess = () => resolve(); });
      const db = request.result; const transaction = db.transaction('game-results', 'readwrite'); transaction.objectStore('game-results').put({ resultId: 'synthetic-context-a', schemaVersion: 3, mode: 'classic', rules: '3-repeats-1', difficulty: 'custom', intelligence: 'human', assistance: 'none', outcome: 'victory', durationMs: 10, attempts: 1, minAttempts: 1, occurredAt: Date.now() });
      await new Promise<void>((resolve, reject) => { transaction.oncomplete = () => resolve(); transaction.onerror = () => reject(transaction.error); }); db.close();
    });
    await firstPage.reload(); await secondPage.reload();
    await expect(firstPage.getByRole('button', { name: 'Estadísticas' })).toBeVisible();
    await firstPage.getByRole('button', { name: 'Estadísticas' }).click();
    await expect(firstPage.getByText('synthetic-context-a', { exact: false })).toHaveCount(0);
    const firstCount = await firstPage.evaluate(async () => new Promise<number>((resolve, reject) => { const request = indexedDB.open('picas-fijas-local', 3); request.onsuccess = () => { const db = request.result; const get = db.transaction('game-results').objectStore('game-results').getAll(); get.onsuccess = () => { resolve(get.result.length); db.close(); }; get.onerror = () => reject(get.error); }; request.onerror = () => reject(request.error); }));
    const secondCount = await secondPage.evaluate(async () => new Promise<number>((resolve, reject) => { const request = indexedDB.open('picas-fijas-local', 3); request.onsuccess = () => { const db = request.result; const get = db.transaction('game-results').objectStore('game-results').getAll(); get.onsuccess = () => { resolve(get.result.length); db.close(); }; get.onerror = () => reject(get.error); }; request.onerror = () => reject(request.error); }));
    expect(firstCount).toBe(1); expect(secondCount).toBe(0); expect(externalRequests).toEqual([]);
    await first.close(); await second.close();
  });

  test('reconecta una sala con WebSocket simulado dentro de la gracia sin secretos ni conexiones remotas', async ({ page }) => {
    await page.addInitScript(() => {
      (globalThis as typeof globalThis & { __PICAS_FIJAS_CONFIG__?: { wsUrl: string } }).__PICAS_FIJAS_CONFIG__ = { wsUrl: 'ws://127.0.0.1:3000' };
    });
    await page.addInitScript(() => {
      class FakeSocket {
        static OPEN = 1; readyState = 0; onopen?: () => void; onmessage?: (event: MessageEvent) => void; onclose?: () => void; onerror?: () => void;
        constructor(public readonly url: string) { (window as any).__fakeSockets = ((window as any).__fakeSockets ?? 0) + 1; setTimeout(() => { this.readyState = 1; this.onopen?.(); }, 0); }
        send(raw: string) { const message = JSON.parse(raw); const snapshot = message.type === 'create' ? { room: { code: 'LOCAL1', phase: 'ready' } } : message.type === 'ready' ? { room: { code: 'LOCAL1', phase: 'playing' } } : message.type === 'reconnect' ? { room: { code: 'LOCAL1', phase: 'playing' } } : undefined; if (snapshot) setTimeout(() => this.onmessage?.({ data: JSON.stringify({ protocolVersion: 'v1', commandId: message.commandId, accepted: true, snapshot }) } as MessageEvent), 0); }
        close() { this.readyState = 3; this.onmessage?.({ data: JSON.stringify({ protocolVersion: 'v1', commandId: 'disconnect', accepted: true, snapshot: { room: { code: 'LOCAL1', phase: 'reconnecting', grace: { expiresAt: Date.now() + 60000 } } } }) } as MessageEvent); this.onclose?.(); }
      }
      (window as any).WebSocket = FakeSocket;
      (window as any).__disconnectFakeSocket = () => (window as any).__lastFakeSocket?.close();
      const Original = (window as any).WebSocket;
      (window as any).WebSocket = class extends Original { constructor(url: string) { super(url); (window as any).__lastFakeSocket = this; } };
      (window as any).__simulateDisconnect = () => { const socket = (window as any).__lastFakeSocket; socket.onmessage?.({ data: JSON.stringify({ protocolVersion: 'v1', commandId: 'disconnect', accepted: true, snapshot: { room: { code: 'LOCAL1', phase: 'reconnecting', grace: { expiresAt: Date.now() + 60000 } } } }) }); socket.onclose?.(); };
    });
    const externalRequests: string[] = [];
    page.on('request', (request) => { if (!request.url().startsWith('http://127.0.0.1:4200')) externalRequests.push(request.url()); });
    await page.goto(basePath);
    await page.getByRole('button', { name: /Duelo humano 1v1/ }).click();
    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await page.getByRole('button', { name: 'Conectar', exact: true }).click();
    await expect(page.getByText('Conectado')).toBeVisible();
    await page.getByRole('button', { name: 'Crear sala' }).last().click();
    await expect(page.getByText('Sala LOCAL1')).toBeVisible();
    await page.evaluate(() => (window as any).__simulateDisconnect());
    await page.locator('[data-screen="reconnect.html"]').click();
    await expect(page.getByRole('heading', { name: 'Conexión pausada' })).toBeVisible();
    await page.getByRole('button', { name: 'Reintentar conexión' }).click();
    await expect(page.getByRole('heading', { name: 'Partida online' })).toBeVisible();
    expect(await page.locator('body').innerText()).not.toMatch(/secret|token|credential/i);
    expect(externalRequests).toEqual([]);
  });
});
