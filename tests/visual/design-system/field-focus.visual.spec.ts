import { expect, test, type Locator } from "@playwright/test";
import { readFileSync } from "node:fs";
import { DESIGN_SYSTEM_THEMES } from "../../../src/theme-presets";

const modes = ["light", "dark", "high-light", "high-dark"];
const css = readFileSync('dist/styles.css', 'utf8') + readFileSync('dist/themes.css', 'utf8') + '\n*,*::before,*::after{transition:none!important;animation:none!important}';
async function border(control: Locator) {
  return control.evaluate(el => {
    const s = getComputedStyle(el), box = el.getBoundingClientRect();
    const input = el.matches('input, textarea') ? el : el.querySelector('input, textarea');
    return { color: s.borderColor, width: s.borderTopWidth, height: box.height, x: box.x, w: box.width, placeholder: input?.hasAttribute('placeholder') ? getComputedStyle(input, '::placeholder').color : null };
  });
}
async function mode(page: import("@playwright/test").Page, value: string, theme = "default") {
  await page.evaluate(({ value, theme }) => Object.assign(document.documentElement.dataset, {
    dsTheme: theme, colorScheme: value.endsWith('dark') ? 'dark' : 'light',
    contrast: value.startsWith('high') ? 'high' : 'normal', contrastTheme: value.endsWith('dark') ? 'dark' : 'light', focusNavigation: 'pointer',
  }), { value, theme });
}

for (const [component, story] of [
  ['input', 'components-forms-inputstandalone--masked'],
  ['formik', 'components-forms-input-formik--empty'],
  ['textarea', 'components-forms-textarea--default'],
  ['select', 'components-forms-inputselect--default'],
  ['multi-select', 'components-forms-selectmulti--default'],
  ['phone', 'components-forms-inputphone--default'],
  ['date', 'components-forms-datepicker--default'],
  ['otp', 'components-forms-otpcodeinput--default'],
]) test(`foco: ${component}, mouse e teclado, quatro modos sem deslocamento`, async ({ page }, info) => {
  await page.goto(`/iframe.html?id=${story}&viewMode=story`);
  await page.addStyleTag({ content: css });
  const control = page.locator('#storybook-root .versi-field-control').first();
  await expect(control).toBeVisible();
  const input = control.locator('input:not([type=hidden]), textarea, [role=combobox], button').first();
  const target = await input.count() ? input : control;
  for (const value of modes) {
    await page.evaluate(() => { (document.activeElement as HTMLElement)?.blur(); });
    await mode(page, value);
    const before = await border(control);
    await target.click();
    await expect.poll(() => border(control).then(s => [s.width, s.color])).toEqual(['2px', value.endsWith('dark') ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)']);
    const after = await border(control);
    expect(after.height).toBe(before.height);
    expect(after.w).toBe(before.w);
    expect(after.placeholder).toBe(before.placeholder);
    await page.keyboard.press('Escape');
    await page.evaluate(() => { (document.activeElement as HTMLElement)?.blur(); });
    await expect.poll(() => border(control).then(s => s.width)).toBe('1px');
    await target.focus();
    await page.keyboard.press('Shift');
    await expect.poll(() => border(control).then(s => s.width)).toBe('2px');
    await page.screenshot({ path: info.outputPath(`${component}-${value}.png`) });
  }
});

test('foco: todos os 18 temas mantêm borda neutra nos quatro modos', async ({ page }) => {
  await page.goto('/iframe.html?id=components-forms-inputstandalone--password&viewMode=story');
  await page.addStyleTag({ content: css });
  const control = page.locator('.versi-field-control').first();
  await expect(control).toBeVisible();
  for (const theme of DESIGN_SYSTEM_THEMES) for (const value of modes) {
    await mode(page, value, theme);
    await control.locator('input').focus();
    await expect.poll(() => border(control).then(s => s.color), `${theme}/${value}`).toBe(value.endsWith('dark') ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)');
  }
});

for (const [component, story] of [
  ['input', 'components-forms-inputstandalone'], ['textarea', 'components-forms-textarea'],
  ['select', 'components-forms-inputselect'], ['multi-select', 'components-forms-selectmulti'],
  ['phone', 'components-forms-inputphone'], ['date', 'components-forms-datepicker'], ['otp', 'components-forms-otpcodeinput'],
]) test(`foco: ${component} preserva erro e desabilitado`, async ({ page }) => {
  for (const state of ['error', 'disabled']) {
    await page.goto(`/iframe.html?id=${story}--${state}&viewMode=story`);
    await page.addStyleTag({ content: css });
    const control = page.locator('#storybook-root .versi-field-control').first();
    await expect(control).toBeVisible();
    for (const value of modes) {
      await mode(page, value);
      const before = await border(control);
      await control.evaluate(el => { const target = el.matches('input,textarea,button') ? el : el.querySelector('input:not([type=hidden]),textarea,button,[tabindex]'); (target as HTMLElement)?.focus(); });
      await expect.poll(() => border(control).then(s => s.color)).toBe(before.color);
      expect((await border(control)).width).toBe(before.width);
      expect((await border(control)).placeholder).toBe(before.placeholder);
    }
  }
});
