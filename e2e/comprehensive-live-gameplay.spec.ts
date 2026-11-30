import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

const evidenceDir = path.resolve('evidence/visual/live-evaluation');
fs.mkdirSync(evidenceDir, { recursive: true });

test.describe('Evaluación exhaustiva de jugabilidad en PC y Móvil', () => {
  test('Inicio rápido sobre el pliegue (above the fold) en iPhone 13 (390x844) sin necesidad de scroll', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Verificar que el CTA para comenzar partida rápida está completamente dentro de los 844px de altura iniciales
    const cta = page.locator('.start-cta-card');
    await expect(cta).toBeVisible();
    const box = await cta.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.y + box.height).toBeLessThanOrEqual(844);
    }

    await page.screenshot({ path: path.join(evidenceDir, '01-home-above-the-fold-390x844.png') });

    // Clic directo en el CTA para iniciar partida
    await cta.click();
    await expect(page.getByRole('heading', { name: /Tu tablero está listo/ })).toBeVisible();
    await page.screenshot({ path: path.join(evidenceDir, '02-game-started-from-cta-390x844.png') });
  });

  test('Partida clásica completa en iPhone 13 (390x844): historial visible en pantalla, sin recortes a la derecha y notas útiles', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Iniciar partida
    await page.locator('.start-cta-card').click();
    await expect(page.getByRole('heading', { name: /Tu tablero está listo/ })).toBeVisible();

    // 1. Verificar ausencia total de desbordamiento horizontal
    const fitsHorizontal = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(fitsHorizontal).toBe(true);

    // 2. Verificar que el botón Salir no está cortado a la derecha
    const exitBtn = page.getByRole('button', { name: 'Salir' });
    await expect(exitBtn).toBeVisible();
    const exitBox = await exitBtn.boundingBox();
    expect(exitBox).not.toBeNull();
    if (exitBox) {
      expect(exitBox.x + exitBox.width).toBeLessThanOrEqual(390);
    }

    // 3. Probar el bloc de notas interactivo (botón de notas abre modal/drawer y se puede escribir)
    const notesBtn = page.getByRole('button', { name: 'Notas de Deducción' });
    await notesBtn.click();
    const notesDrawer = page.getByRole('dialog', { name: /Bloc de notas/ });
    await expect(notesDrawer).toBeVisible();
    await page.locator('#digit-notes-mobile').fill('1 descartado');
    await page.locator('#position-notes-mobile').fill('pos 2');
    await page.keyboard.press('Escape');
    await expect(notesDrawer).toBeHidden();

    // 4. Probar barra de deducción (píldoras 0-9)
    const pill1 = page.getByRole('button', { name: 'Dígito 1: neutral' });
    await pill1.click();
    await expect(page.getByRole('button', { name: 'Dígito 1: descartado' })).toBeVisible();
    await page.getByRole('button', { name: 'Dígito 1: descartado' }).click();
    await expect(page.getByRole('button', { name: 'Dígito 1: confirmado' })).toBeVisible();

    // 5. Jugar múltiples intentos reales y verificar que el historial se muestra en vivo en la pantalla
    const attempts = ['1234', '5678', '9012', '3456'];
    for (const guess of attempts) {
      for (const char of guess) {
        await page.getByRole('button', { name: `Añadir dígito ${char}` }).click();
      }
      await page.getByRole('button', { name: 'Confirmar' }).click();
    }

    // El historial debe mostrar 4 filas de intentos directamente en la pantalla (sin abrir ningún modal)
    const historyCards = page.locator('.history-card-stitch');
    await expect(historyCards).toHaveCount(4);

    // El intento más reciente (3456) debe estar arriba
    await expect(historyCards.first()).toContainText('3');
    await expect(historyCards.first()).toContainText('4');
    await expect(historyCards.first()).toContainText('5');
    await expect(historyCards.first()).toContainText('6');

    // Comprobar scroll interno del contenedor de historial
    const historyScroll = page.locator('.history-scroll');
    await expect(historyScroll).toHaveCSS('overflow-y', 'auto');

    await page.screenshot({ path: path.join(evidenceDir, '03-classic-gameplay-with-history-390x844.png') });

    // Salir de la partida
    await exitBtn.click();
    await expect(page.getByRole('heading', { name: 'Partida abandonada' })).toBeVisible();
    await page.screenshot({ path: path.join(evidenceDir, '04-abandon-result-390x844.png') });
  });

  test('Partida completa en PC Desktop (1280x720): disposición a dos columnas, teclado, notas e historial', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Comenzar partida' }).click();
    await expect(page.getByRole('heading', { name: /Tu tablero está listo/ })).toBeVisible();

    // En desktop, las notas y el historial conviven armónicamente
    await page.locator('#digit-notes').fill('3 y 4 confirmados');
    await page.locator('#position-notes').fill('pos 1 y 2');
    await page.locator('#position-notes').blur();

    // Escribir intentos por teclado físico tras desenfocar textarea
    await page.locator('.game-panel').click();
    await page.keyboard.type('1234');
    await page.keyboard.press('Enter');

    await page.keyboard.type('5678');
    await page.keyboard.press('Enter');

    const historyCards = page.locator('.history-card-stitch');
    await expect(historyCards).toHaveCount(2);

    await page.screenshot({ path: path.join(evidenceDir, '05-desktop-1280x720-gameplay.png') });

    await page.getByRole('button', { name: 'Salir' }).click();
    await expect(page.getByRole('heading', { name: 'Partida abandonada' })).toBeVisible();
  });

  test('Duelo interactivo contra La máquina en iPhone 13 (390x844)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByRole('button', { name: /Duelo máquina/ }).click();
    await page.locator('.start-cta-card').click();

    await expect(page.getByRole('heading', { name: /Duelo contra La máquina/ })).toBeVisible();
    await expect(page.getByText('La máquina', { exact: true })).toBeVisible();

    // Realizar un intento propio
    await page.keyboard.type('1234');
    await page.keyboard.press('Enter');

    // Esperar turno de la máquina o actualización de turno
    await page.waitForTimeout(1200);

    // Verificar que el historial propio se actualizó
    await expect(page.locator('.history-card-stitch')).toHaveCount(1);
    await page.screenshot({ path: path.join(evidenceDir, '06-duel-bot-390x844.png') });

    await page.getByRole('button', { name: 'Salir' }).click();
  });

  test('Partida online multijugador real contra el servidor (dos contextos de navegador)', async ({ browser }) => {
    const contextA = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const contextB = await browser.newContext({ viewport: { width: 1280, height: 720 } });

    const pageA = await contextA.newPage();
    const pageB = await contextB.newPage();

    await pageA.addInitScript(() => {
      (window as any).__PICAS_FIJAS_CONFIG__ = { wsUrl: 'ws://127.0.0.1:3000' };
    });
    await pageB.addInitScript(() => {
      (window as any).__PICAS_FIJAS_CONFIG__ = { wsUrl: 'ws://127.0.0.1:3000' };
    });

    // Jugador A: Crear sala privada
    await pageA.goto('/');
    await pageA.getByRole('button', { name: /Duelo humano 1v1/ }).click();
    await pageA.getByRole('button', { name: 'Comenzar partida' }).click();
    await expect(pageA.getByRole('heading', { name: 'Juega con otra persona' })).toBeVisible();

    await pageA.getByRole('button', { name: 'Conectar', exact: true }).click();
    await expect(pageA.getByText('Conectado')).toBeVisible({ timeout: 5000 });
    await pageA.locator('.online-actions button', { hasText: 'Crear sala' }).click();

    // Esperar que la sala se cree y muestre el código de 5 caracteres
    const roomCodeLocator = pageA.locator('.room-code').first();
    await expect(roomCodeLocator).toHaveText(/[A-Z0-9]{5}/, { timeout: 5000 });
    const roomText = await roomCodeLocator.innerText();
    const match = roomText.match(/[A-Z0-9]{5}/);
    expect(match).not.toBeNull();
    const code = match ? match[0] : '';
    expect(code.length).toBe(5);

    // Jugador B: Unirse a la sala con el código
    await pageB.goto('/');
    await pageB.getByRole('button', { name: /Duelo humano 1v1/ }).click();
    await pageB.getByRole('button', { name: 'Comenzar partida' }).click();
    await pageB.getByRole('button', { name: 'Conectar', exact: true }).click();
    await expect(pageB.getByText('Conectado')).toBeVisible({ timeout: 5000 });

    await pageB.locator('#room-code').fill(code);
    await pageB.waitForTimeout(200);
    await pageB.locator('.online-room button', { hasText: 'Unirse a sala' }).click({ force: true });

    // Ambos jugadores deben ver el estado 'Estoy listo' cuando la sala se llena
    const readyA = pageA.getByRole('button', { name: 'Estoy listo' }).first();
    const readyB = pageB.getByRole('button', { name: 'Estoy listo' }).first();
    await expect(readyA).toBeVisible({ timeout: 5000 });
    await expect(readyB).toBeVisible({ timeout: 5000 });

    await readyA.click();
    await readyB.click();

    // La partida online inicia con reloj autoritativo
    await expect(pageA.getByRole('heading', { name: /Duelo online/ }).first()).toBeVisible({ timeout: 5000 });
    await expect(pageB.getByRole('heading', { name: /Duelo online/ }).first()).toBeVisible({ timeout: 5000 });

    // Jugador A envía una tentativa autoritativa
    await pageA.locator('#online-duel-guess').fill('1234');
    await pageA.getByRole('button', { name: 'Confirmar tentativa' }).first().click();

    await pageA.screenshot({ path: path.join(evidenceDir, '07-online-playerA-390x844.png') });
    await pageB.screenshot({ path: path.join(evidenceDir, '08-online-playerB-1280x720.png') });

    await contextA.close();
    await contextB.close();
  });
});
