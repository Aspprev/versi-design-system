import * as React from "react";
import { readFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { build } from "esbuild";
import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";
import { DESIGN_SYSTEM_THEMES } from "../../../src/theme-presets";
import { contrastRatio } from "../../helpers/contrast";

const requirePackage = createRequire(import.meta.url);
const assets = requirePackage("../../../dist/illustrations/index.js") as typeof import("../../../src/components/illustrations");
const { Button } = requirePackage("../../../dist/index.js") as typeof import("../../../src/index");

const css = readFileSync("dist/styles.css", "utf8") + readFileSync("dist/themes.css", "utf8");
const gallery = renderToString(React.createElement("main", null, Object.entries(assets).map(([name, Asset]) => React.createElement("figure", { key: name, "data-asset": name }, React.createElement(Asset, { width: 240, height: 220 }), React.createElement("figcaption", null, name)))));
for (const theme of DESIGN_SYSTEM_THEMES) test(`portal: ${theme}, 4 modos e seletores`, async ({ page }, info) => {
  await page.setContent(`<style>${css}\nbody{margin:0;background:rgb(var(--surface-card-semantic));color:rgb(var(--content-primary))} main{display:grid;grid-template-columns:repeat(6,1fr)}figure{margin:5px;font:10px sans-serif}svg{max-width:100%}</style>${gallery}`);
  for (const mode of ["light", "dark", "high-light", "high-dark"]) {
    const results = [];
    for (const selector of ["class", "data"]) {
      await page.evaluate(({ theme, mode, selector }) => {
        document.body.className = selector === "class" ? theme : "";
        if (selector === "data") document.body.dataset.dsTheme = theme;
        else delete document.body.dataset.dsTheme;
        Object.assign(document.documentElement.dataset, { colorScheme: mode.endsWith("dark") ? "dark" : "light", contrast: mode.startsWith("high") ? "high" : "normal" });
      }, { theme, mode, selector });
      const result = await page.evaluate(() => {
        const fill = (selector: string) => getComputedStyle(document.querySelector(selector)!).fill;
        const asset = (name: string) => `[data-asset="Illustration${name}"]`;
        const root = document.querySelector(asset("Done") + " svg")!;
        const style = getComputedStyle(root);
        const token = (name: string) => style.getPropertyValue(name).trim();
        return {
          paper: fill(asset("PasswordRecovery") + ' [data-illustration-role="paper"]'),
          paperInk: fill(asset("PasswordRecovery") + ' [data-illustration-role="on-paper"]'),
          badge: fill(asset("Done") + ' [data-illustration-role="confirmation"]'),
          check: fill(asset("Done") + ' [data-illustration-role="on-success"]'),
          ink: token("--illustration-ink"), detail: token("--illustration-detail"),
          notes: [...document.querySelectorAll(asset("PixRecorrenteImg") + ' [data-illustration-role="background"]')].map(el => getComputedStyle(el).fill),
          background: token("--illustration-background"),
          garments: [...document.querySelectorAll('.portal-banner [data-illustration-role="garment"]')].map(el => getComputedStyle(el).fill),
          banner: fill('.portal-banner [data-illustration-role="banner-field"]'),
          primary: getComputedStyle(document.body).getPropertyValue("--primary-1").trim(),
          controls: ["--checkbox-selected", "--radio-selected", "--switch-track-primary-on", "--field-border-active", "--action-primary-background", "--action-primary-background-hover", "--action-primary-background-active"].map(t => getComputedStyle(document.body).getPropertyValue(t).trim()),
        };
      });
      results.push(result);
      expect(result.paper).toBe("rgb(255, 255, 255)");
      expect(contrastRatio(result.paperInk, result.paper)).toBeGreaterThan(4.5);
      expect(new Set(result.notes).size).toBe(1);
      if (!mode.startsWith("high")) expect(result.badge).toBe("rgb(66, 190, 101)");
      if (mode === "high-light") {
        expect(result.ink.toLowerCase()).toBe("#191c1f");
        expect(result.detail.toLowerCase()).toBe("#647480");
        for (const garment of result.garments) {
          // Browser color-mix can serialize as color(srgb ...); resolve via canvas.
          const ratio = await page.evaluate(({ garment, banner }) => {
            const ctx = document.createElement("canvas").getContext("2d")!;
            const rgb = (color: string) => { ctx.fillStyle = color; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
            return [rgb(garment), rgb(banner)];
          }, { garment, banner: result.banner });
          expect(contrastRatio(ratio[0], ratio[1]), `${theme} garment/banner`).toBeGreaterThanOrEqual(3);
        }
        if (["azul1", "custom2170"].includes(theme)) {
          const expected = theme === "azul1" ? "7,68,138" : "12,54,108";
          expect(result.primary.replaceAll(" ", "")).toBe(expected);
          expect(result.controls.slice(0, 5).map(c => c.replaceAll(" ", ""))).toEqual(Array(5).fill(expected));
        }
      }
    }
    expect(results[1]).toEqual(results[0]);
    await page.screenshot({ path: info.outputPath(`${theme}-${mode}.png`), fullPage: true });
  }
});

test("portal: contribuição eventual hidrata com IDs SSR preservados", async ({ page }) => {
  const Component = assets.IllustrationContribuicaoAdicionalImg;
  const markup = renderToString(React.createElement(React.Fragment, null, React.createElement(Component), React.createElement(Component)));
  const errors: string[] = [];
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", error => errors.push(error.message));
  await page.setContent(`<div id="root">${markup}</div>`);
  const before = await page.locator("clipPath").evaluateAll(nodes => nodes.map(node => node.id));
  const bundle = await build({ stdin: { contents: `import React from 'react'; import {hydrateRoot} from 'react-dom/client'; import Component from './src/components/illustrations/contribuicao-adicional-img'; hydrateRoot(document.getElementById('root'), React.createElement(React.Fragment,null,React.createElement(Component),React.createElement(Component))); requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.dataset.hydrated='true'));`, resolveDir: process.cwd(), loader: "tsx" }, bundle: true, write: false, format: "iife", platform: "browser", define: { "process.env.NODE_ENV": '"development"' } });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  await expect(page.locator("body")).toHaveAttribute("data-hydrated", "true");
  expect(await page.locator("clipPath").evaluateAll(nodes => nodes.map(node => node.id))).toEqual(before);
  expect(new Set(before).size).toBe(2);
  expect(errors).toEqual([]);
});

test("portal: paleta BASF em tokens reais e composição das linhas", async ({ page }) => {
  await page.setContent(`<style>${css}</style><main></main>`);
  const bundle = await build({ entryPoints: ["src/utils/chart-theme.ts"], bundle: true, write: false, format: "iife", globalName: "ChartHelpers", platform: "browser" });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  for (const mode of ["light", "dark", "high-light", "high-dark"]) {
    const result = await page.evaluate((mode) => {
      document.body.dataset.dsTheme = "custom2178";
      Object.assign(document.documentElement.dataset, { colorScheme: mode.endsWith("dark") ? "dark" : "light", contrast: mode.startsWith("high") ? "high" : "normal" });
      const helpers = (window as unknown as { ChartHelpers: { getChartTheme: () => {surface: string}; getChartSeriesRecord: (backend: undefined, count: number, options?: {kind: "line"; opacity: number; categories: number[]}) => Record<number, string> } }).ChartHelpers;
      const colors = helpers.getChartSeriesRecord(undefined, 8, { kind: "line", opacity: .85, categories: [1, 2, 3, 4, 5, 6, 7, 8] });
      const ctx = document.createElement("canvas").getContext("2d")!;
      const surface = helpers.getChartTheme().surface;
      const rendered = Object.values(colors).map(color => {
        ctx.globalAlpha = 1; ctx.fillStyle = surface; ctx.fillRect(0, 0, 1, 1);
        ctx.globalAlpha = .85; ctx.fillStyle = color; ctx.fillRect(0, 0, 1, 1);
        return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
      });
      return { colors, surface, rendered, legacy: helpers.getChartSeriesRecord(undefined, 8) };
    }, mode);
    if (mode.startsWith("high")) expect(result.colors).toEqual(result.legacy);
    else {
      expect(new Set(Object.values(result.colors)).size).toBe(8);
      for (const rgb of result.rendered) expect(contrastRatio(rgb, result.surface)).toBeGreaterThanOrEqual(3);
    }
  }
});

test("portal: ações Azul 1 e custom2170 em repouso, hover, pressionado e foco", async ({ page }) => {
  const controls = renderToString(React.createElement('main', null, (['flat', 'outline', 'plain'] as const).map(variant => React.createElement(Button, { key: variant, variant, ...{ 'data-testid': `button-primary-${variant}` }, children: 'Continuar' }))));
  await page.setContent(`<style>${css}</style>${controls}`);
  await page.evaluate(() => Object.assign(document.documentElement.dataset, { colorScheme: 'light', contrast: 'high' }));
  const main = page.locator('main');
  for (const theme of ['azul1', 'custom2170']) {
    await page.evaluate(theme => { document.documentElement.dataset.dsTheme = theme; }, theme);
    for (const variant of ['flat', 'outline', 'plain']) {
      const button = main.getByTestId(`button-primary-${variant}`);
      await expect(button).toBeVisible();
      for (const state of ['normal', 'hover', 'active']) {
        await page.mouse.move(0, 0);
        if (state !== 'normal') await button.hover();
        if (state === 'active') await page.mouse.down();
        try {
          await expect.poll(async () => button.evaluate(el => {
            const s = getComputedStyle(el);
            return { fg: s.color, bg: s.backgroundColor };
          }).then(({ fg, bg }) => contrastRatio(fg, bg === 'rgba(0, 0, 0, 0)' ? [255, 255, 255] : bg)), `${theme}/${variant}/${state}`).toBeGreaterThanOrEqual(4.5);
        } finally { if (state === 'active') await page.mouse.up(); }
      }
      await page.keyboard.press('Tab');
      await button.focus();
      const focus = await button.evaluate(el => { const s = getComputedStyle(el); return { color: s.outlineColor, width: parseFloat(s.outlineWidth) }; });
      expect(focus.width).toBeGreaterThanOrEqual(2);
      expect(contrastRatio(focus.color, [255, 255, 255])).toBeGreaterThanOrEqual(3);
    }
  }
});
