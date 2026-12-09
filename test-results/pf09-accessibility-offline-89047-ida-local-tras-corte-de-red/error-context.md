# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pf09-accessibility-offline.spec.ts >> PF-09 accesibilidad, preferencias y offline >> mantiene tutorial y partida local tras corte de red
- Location: e2e/pf09-accessibility-offline.spec.ts:19:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Cómo jugar' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Cómo jugar' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Cómo jugar' })

```

```yaml
- main:
  - button "Ir al inicio": ✦
  - paragraph: PILOPIA
  - heading "Picas y Fijas" [level=1]
  - navigation "Navegación principal":
    - button "Inicio"
    - button "Estadísticas"
    - button "Ajustes"
  - group "Tema":
    - button "Activar tema claro": ☀
    - button "Activar tema oscuro": ☾
  - region "Tu próxima gran jugada":
    - heading "Tu próxima gran jugada" [level=2]
    - button "Cómo jugar"
    - button "Comenzar partida Individual clásico · Clásico (4 dígitos)":
      - strong: Comenzar partida
      - text: Individual clásico · Clásico (4 dígitos)
    - paragraph: 01 · MODO
    - heading "¿Cómo quieres jugar?" [level=3]
    - text: Individual clásico
    - button "Individual clásico Descubre el secreto a tu ritmo." [pressed]:
      - strong: Individual clásico
      - text: Descubre el secreto a tu ritmo.
    - button "Duelo máquina Turnos alternos contra La máquina.":
      - strong: Duelo máquina
      - text: Turnos alternos contra La máquina.
    - button "Carrera máquina Compite por resolver primero.":
      - strong: Carrera máquina
      - text: Compite por resolver primero.
    - button "Duelo humano 1v1 Un duelo amistoso con otra persona.":
      - strong: Duelo humano 1v1
      - text: Un duelo amistoso con otra persona.
    - button "Carrera humana 1v1 Dos personas, un secreto común.":
      - strong: Carrera humana 1v1
      - text: Dos personas, un secreto común.
    - paragraph: 02 · DIFICULTAD
    - heading "Elige un nivel" [level=3]
    - text: Clásico
    - button "Principiante 3 dígitos · Sin repetición · Sin límite":
      - strong: Principiante
      - text: 3 dígitos · Sin repetición · Sin límite
    - button "Clásico 4 dígitos · Sin repetición · Sin límite" [pressed]:
      - strong: Clásico
      - text: 4 dígitos · Sin repetición · Sin límite
    - button "Intermedio 4 dígitos · Con repetición · Sin límite":
      - strong: Intermedio
      - text: 4 dígitos · Con repetición · Sin límite
    - button "Avanzado 5 dígitos · Sin repetición · 20 intentos":
      - strong: Avanzado
      - text: 5 dígitos · Sin repetición · 20 intentos
    - button "Experto 5 dígitos · Con repetición · 15 intentos":
      - strong: Experto
      - text: 5 dígitos · Con repetición · 15 intentos
    - button "Maestro 6 dígitos · Con repetición · 12 intentos":
      - strong: Maestro
      - text: 6 dígitos · Con repetición · 12 intentos
    - button "Personalizado Configura tu propio reto (3–6 dígitos)":
      - strong: Personalizado
      - text: Configura tu propio reto (3–6 dígitos)
  - text: Hecho con curiosidad y un poco de suerte. Sin cuentas · Juega sin conexión
```

# Test source

```ts
  1  | import fs from 'node:fs';
  2  | import { test, expect } from '@playwright/test';
  3  | import path from 'node:path';
  4  | 
  5  | test.describe('PF-09 accesibilidad, preferencias y offline', () => {
  6  |   test('expone nombres, foco visible, preferencias audiovisuales y worker local', async ({ page }) => {
  7  |     await page.goto('/');
  8  |     await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
  9  |     await page.getByRole('button', { name: 'Ajustes' }).click();
  10 |     await page.getByLabel('Silenciar sonido').check();
  11 |     await page.getByLabel('Reducir movimiento').check();
  12 |     await expect(page.locator('main.motion-reduced')).toBeVisible();
  13 |     await page.keyboard.press('Tab');
  14 |     await expect(page.locator(':focus-visible')).toHaveCount(1);
  15 |     const worker = await page.evaluate(async () => { await navigator.serviceWorker.ready; return navigator.serviceWorker.getRegistration('./').then((registration) => Boolean(registration?.active?.scriptURL.endsWith('/pf-sw.js'))); });
  16 |     expect(worker).toBeTruthy();
  17 |   });
  18 | 
  19 |   test('mantiene tutorial y partida local tras corte de red', async ({ page, context }) => {
  20 |     await page.goto('/');
  21 |     await page.getByRole('button', { name: 'Cómo jugar' }).click();
> 22 |     await expect(page.getByRole('heading', { name: 'Cómo jugar' })).toBeVisible();
     |                                                                     ^ Error: expect(locator).toBeVisible() failed
  23 |     await page.evaluate(() => navigator.serviceWorker.ready);
  24 |     await context.setOffline(true);
  25 |     await page.reload();
  26 |     await expect(page.getByRole('heading', { name: 'Cómo jugar' })).toHaveCount(0);
  27 |     await expect(page.getByRole('heading', { name: /Tu próxima gran/ })).toBeVisible();
  28 |     for (const mode of ['Individual clásico', 'Duelo máquina', 'Carrera máquina']) {
  29 |       await page.getByRole('button', { name: new RegExp(mode) }).click();
  30 |       await page.getByRole('button', { name: 'Comenzar partida' }).click();
  31 |       await expect(page.getByText('Disponible sin conexión')).toBeVisible();
  32 |       await page.getByRole('button', { name: 'Abandonar partida' }).click();
  33 |       await page.getByRole('button', { name: 'Ir al inicio', exact: true }).last().click();
  34 |     }
  35 |   });
  36 | 
  37 |   test('conserva la versión activa si una actualización no puede precachear un recurso', async ({ page, context }) => {
  38 |     await page.goto('/');
  39 |     const activeBefore = await page.evaluate(async () => (await navigator.serviceWorker.ready).active?.scriptURL);
  40 |     expect(activeBefore).toMatch(/pf-sw\.js$/);
  41 |     await context.setOffline(true);
  42 |     await page.reload();
  43 |     await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible();
  44 |     const activeAfter = await page.evaluate(async () => (await navigator.serviceWorker.ready).active?.scriptURL);
  45 |     expect(activeAfter).toBe(activeBefore);
  46 |   });
  47 | 
  48 |   for (const viewport of [{ width: 360, height: 640 }, { width: 390, height: 844 }, { width: 1280, height: 720 }]) {
  49 |     test(`captura estado de ajustes y juego en ${viewport.width}x${viewport.height}`, async ({ page }, testInfo) => {
  50 |       await page.setViewportSize(viewport);
  51 |       await page.goto('/');
  52 |       await page.getByRole('button', { name: 'Ajustes' }).click();
  53 |       await page.screenshot({ path: path.resolve('evidence/visual/pf09', `settings-${viewport.width}x${viewport.height}.png`), fullPage: true });
  54 |       await page.getByRole('button', { name: 'Inicio', exact: true }).click();
  55 |       await page.getByRole('button', { name: 'Comenzar partida' }).click();
  56 |       await page.screenshot({ path: testInfo.outputPath(`classic-${viewport.width}x${viewport.height}.png`), fullPage: false });
  57 |       testInfo.attach('state', { body: `settings/classic ${viewport.width}x${viewport.height}`, contentType: 'text/plain' });
  58 |     });
  59 |   }
  60 | });
  61 | 
```