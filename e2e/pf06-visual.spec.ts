import fs from 'node:fs';
import { test, expect, type Page } from '@playwright/test';
import path from 'node:path';

const evidenceRoot = path.resolve('evidence/visual/pf06');
const viewports = [{ width: 360, height: 640 }, { width: 390, height: 844 }, { width: 1280, height: 720 }];
const states = [
  { id: 'reconnection', screen: 'reconnect.html' },
  { id: 'abandonment', screen: 'results.html' },
  { id: 'interruption', screen: 'results.html' },
  { id: 'rematch', screen: 'waiting.html' },
  { id: 'results', screen: 'results.html' },
] as const;

async function enterOnline(page: Page) {
  await page.addInitScript(() => {
    (globalThis as typeof globalThis & { __PICAS_FIJAS_CONFIG__?: { wsUrl: string } }).__PICAS_FIJAS_CONFIG__ = { wsUrl: 'ws://127.0.0.1:3000' };
    class LocalOnlineSocket {
      static readonly OPEN = 1;
      readonly readyState = LocalOnlineSocket.OPEN;
      onclose: (() => void) | null = null;
      onerror: (() => void) | null = null;
      onmessage: ((event: MessageEvent) => void) | null = null;
      onopen: (() => void) | null = null;
      private phase: 'waiting' | 'ready' | 'playing' | 'reconnecting' | 'finished' = 'waiting';
      private roomCode = '';

      constructor() {
        queueMicrotask(() => this.onopen?.());
      }

      send(raw: string) {
        const command = JSON.parse(raw) as { commandId: string; type: string };
        if (command.type === 'create') {
          this.roomCode = 'LOCAL1';
          this.phase = 'ready';
        } else if (command.type === 'ready' || command.type === 'rematch') {
          this.phase = 'playing';
        } else if (command.type === 'restart') {
          this.phase = 'finished';
        } else if (command.type === 'resign') {
          this.phase = 'finished';
        }
        const outcome = command.type === 'resign' ? { outcome: 'victoria', reason: 'resignation' } : { outcome: 'interrupción', reason: 'restart' };
        const snapshot = {
          room: { code: this.roomCode, phase: this.phase },
          ...(this.phase === 'finished' ? { cycle: { result: outcome } } : {}),
        };
        queueMicrotask(() => this.onmessage?.({ data: JSON.stringify({ protocolVersion: 'v1', commandId: command.commandId, accepted: true, snapshot }) } as MessageEvent));
      }

      close() {
        this.onclose?.();
      }
    }
    Object.defineProperty(window, 'WebSocket', { configurable: true, value: LocalOnlineSocket });
  });
  await page.goto('/');
  await page.getByRole('button', { name: /Duelo humano 1v1/ }).click();
  await page.getByRole('button', { name: 'Comenzar partida' }).click();
  await expect(page.locator('[data-screen-catalog] button')).toHaveCount(9);
}

test('genera evidencia PF-06 por estado, tema y viewport', async ({ page }) => {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await enterOnline(page);
    for (const theme of ['light', 'dark'] as const) {
      if (theme === 'dark') await page.getByRole('button', { name: 'Activar tema oscuro' }).click();
      for (const state of states) {
        await page.locator(`[data-screen="${state.screen}"]`).click();
        await expect(page.locator(`[data-route-screen="${state.screen}"]`)).toBeVisible();
        const shotPath = path.join(evidenceRoot, `pf06-${state.id}-${viewport.width}x${viewport.height}-${theme}.png`);

        if (!fs.existsSync(shotPath)) {

          await page.screenshot({ path: shotPath, fullPage: false });

        }
      }
      if (theme === 'dark') await page.getByRole('button', { name: 'Activar tema claro' }).click();
    }
  }
});

async function createRoom(page: Page) {
  await enterOnline(page);
  await page.getByRole('button', { name: 'Conectar para crear' }).click();
  await expect(page.locator('.online-state')).toHaveText('Conectado');
  await page.locator('[data-route-screen="create-room.html"]').getByRole('button', { name: 'Crear sala' }).click();
  const roomCode = page.locator('[data-route-screen="waiting.html"] .room-code');
  await expect(roomCode).not.toHaveText('Código pendiente');
  return (await roomCode.innerText()).replace('Sala ', '').trim();
}

async function joinRoom(page: Page, code: string) {
  await enterOnline(page);
  await page.getByRole('button', { name: 'Conectar', exact: true }).click();
  await expect(page.locator('.online-state')).toHaveText('Conectado');
  await page.locator('[data-screen="join-room.html"]').click();
  await page.locator('[data-route-screen="join-room.html"] #room-code-route').fill(code);
  await page.locator('[data-route-screen="join-room.html"]').getByRole('button', { name: 'Unirse', exact: true }).click();
}

async function ready(page: Page) {
  const button = page.locator('[data-route-screen="waiting.html"]').getByRole('button', { name: 'Estoy listo' });
  await expect(button).toBeEnabled();
  await button.click();
}

test('recorre interrupción, revancha y abandono con el transporte local simulado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const code = await createRoom(page);
  expect(code).toBe('LOCAL1');
  await ready(page);
  await expect(page.locator('[data-route-screen="duel-online-mobile.html"]')).toBeVisible();

  await page.locator('[data-screen="reconnect.html"]').click();
  await page.getByRole('button', { name: 'Informar interrupción' }).click();
  await expect(page.locator('[data-route-screen="results.html"]')).toBeVisible();
  await expect(page.locator('[data-route-screen="results.html"] [role="status"]')).toContainText('Interrupción');

  await page.getByRole('button', { name: 'Solicitar revancha' }).click();
  await expect(page.locator('[data-route-screen="duel-online-mobile.html"]')).toBeVisible();

  await page.locator('[data-screen="reconnect.html"]').click();
  await page.getByRole('button', { name: 'Renunciar' }).click();
  await expect(page.locator('[data-route-screen="results.html"]')).toBeVisible();
  await expect(page.locator('[data-route-screen="results.html"] [role="status"]')).toContainText('Victoria');
});
