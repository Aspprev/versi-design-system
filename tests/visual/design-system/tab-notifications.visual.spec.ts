import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { expect, test } from "@playwright/test";
import { DESIGN_SYSTEM_THEMES } from "../../../src/theme-presets";
import { contrastRatio } from "../../helpers/contrast";

const { PageTabsHeader } = createRequire(import.meta.url)("../../../dist/index.js") as typeof import("../../../src/index");
const css = readFileSync('dist/styles.css', 'utf8') + readFileSync('dist/themes.css', 'utf8');
const html = renderToString(createElement(PageTabsHeader, { title: 'Meu benefício', activeTab: 'history', onTabChange: () => undefined, tabs: [{ id: 'overview', label: 'Visão geral' }, { id: 'history', label: 'Histórico', notification: 3 }, { id: 'unavailable', label: 'Indisponível', disabled: true }] }));

test('notificações: vermelho vivo isolado ao claro comum nos 18 temas', async ({ page }, info) => {
  await page.setContent(`<style>${css}\nbody{background:rgb(var(--surface-page));color:rgb(var(--content-primary))}*,*::before,*::after{transition:none!important}</style>${html}`);
  const badge = page.locator('.versi-tab-notification');
  const tab = page.getByRole('tab', { name: 'Histórico 3' });
  await expect(badge).toHaveText('3');
  for (const theme of DESIGN_SYSTEM_THEMES) for (const mode of ['light', 'dark', 'high-light', 'high-dark']) for (const selector of ['class', 'data']) {
    await page.evaluate(({ theme, mode, selector }) => {
      document.body.className = selector === 'class' ? theme : '';
      if (selector === 'data') document.body.dataset.dsTheme = theme; else delete document.body.dataset.dsTheme;
      Object.assign(document.documentElement.dataset, { colorScheme: mode.endsWith('dark') ? 'dark' : 'light', contrast: mode.startsWith('high') ? 'high' : 'normal', contrastTheme: mode.endsWith('dark') ? 'dark' : 'light' });
    }, { theme, mode, selector });
    const colors = await badge.evaluate(el => {
      const style = getComputedStyle(el);
      const probe = document.createElement('span');
      probe.style.backgroundColor = 'rgb(var(--feedback-danger-strong))';
      el.append(probe);
      const legacy = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return { bg: style.backgroundColor, fg: style.color, legacy };
    });
    expect(colors.bg, `${theme}/${mode}/${selector}`).toBe(mode === 'light' ? 'rgb(216, 8, 19)' : colors.legacy);
    expect(contrastRatio(colors.fg, colors.bg)).toBeGreaterThanOrEqual(4.5);
    await tab.hover();
    await expect(badge).toHaveCSS('background-color', colors.bg);
    await tab.focus();
    await expect(badge).toHaveCSS('background-color', colors.bg);
    await page.mouse.move(0, 0);
  }
  await page.evaluate(() => {
    document.body.className = '';
    document.body.dataset.dsTheme = 'default';
    Object.assign(document.documentElement.dataset, { colorScheme: 'light', contrast: 'normal' });
  });
  await page.screenshot({ path: info.outputPath('tab-notifications-light.png') });
});
