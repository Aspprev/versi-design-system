import { readFileSync } from "node:fs";
import { renderToString, renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IllustrationContribuicaoAdicionalImg, IllustrationPasswordRecovery, IllustrationDone, IllustrationPixRecorrenteImg } from "../../src/components/illustrations";
import { getChartSeriesRecord } from "../../src/utils/chart-theme";
import { contrastRatio } from "../helpers/contrast";

afterEach(() => vi.unstubAllGlobals());
function appearance(theme: string, mode: string, root = false) {
  vi.stubGlobal("document", {
    body: { matches: () => theme === "custom2178" && !root },
    documentElement: { matches: () => theme === "custom2178" && root, dataset: { colorScheme: mode.endsWith("dark") ? "dark" : "light", contrast: mode.startsWith("high") ? "high" : "normal" } },
  });
  vi.stubGlobal("window", { getComputedStyle: () => ({ getPropertyValue: (name: string) => name === "--surface-card" ? (mode.endsWith("dark") ? "25,28,31" : "255,255,255") : "" }) });
}
describe("visuais aprovados do portal", () => {
  it("mantém dimensões, recorte e IDs SSR únicos na contribuição eventual", () => {
    const html = renderToString(<><IllustrationContribuicaoAdicionalImg className="consumer" width={300} /><IllustrationContribuicaoAdicionalImg /></>);
    expect(html).toContain('viewBox="0 0 1530 1092"');
    expect(html).toContain('<rect width="1530" height="1092"');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    expect(ids).toHaveLength(2);
    expect(new Set(ids).size).toBe(2);
    for (const id of ids) expect(html).toContain(`url(#${id})`);
    expect(html).toContain('width="300"');
  });
  it("expõe papéis de papel, confirmação e notas neutras", () => {
    expect(renderToStaticMarkup(<IllustrationPasswordRecovery />)).toContain('data-illustration-role="paper"');
    const done = renderToStaticMarkup(<IllustrationDone />);
    expect(done).toContain('data-illustration-role="confirmation" fill="#42BE65"');
    expect(done).toContain('data-illustration-role="on-success"');
    const pix = renderToStaticMarkup(<IllustrationPixRecorrenteImg />);
    expect([...pix.matchAll(/data-illustration-role="background"/g)]).toHaveLength(4);
    expect(pix).not.toContain('data-brand-accent-tone="soft"');
  });
  for (const mode of ["light", "dark"]) it(`resolve BASF ${mode} com 4, 5 e 8 cores estáveis e contraste composto`, () => {
    appearance("custom2178", mode);
    for (const count of [4, 5, 8]) {
      const colors = getChartSeriesRecord({ 1: "#ff0000" }, count, { kind: "line", opacity: .85 });
      expect(new Set(Object.values(colors)).size).toBe(count);
      const bg = mode === "dark" ? [25, 28, 31] : [255, 255, 255];
      for (const color of Object.values(colors)) {
        const rgb = color.startsWith("#") ? color.slice(1).match(/../g)!.map(c => parseInt(c, 16)) : color.match(/[\d.]+/g)!.map(Number);
        expect(contrastRatio(rgb.map((c, i) => c * .85 + bg[i] * .15), bg)).toBeGreaterThanOrEqual(3);
      }
      expect(getChartSeriesRecord(undefined, 1, { kind: "line", opacity: .85, categories: Array.from({ length: count }, (_, i) => i + 1) })).toEqual(colors);
    }
    appearance("custom2178", mode, true);
    expect(Object.keys(getChartSeriesRecord(undefined, 5, { kind: "line" }))).toHaveLength(5);
  });
  for (const theme of ["custom2178", "default", "azul1"]) for (const mode of ["light", "dark", "high-light", "high-dark"]) {
    if (theme === "custom2178" && !mode.startsWith("high")) continue;
    it(`preserva política anterior ${theme}/${mode}`, () => {
      appearance(theme, mode);
      expect(getChartSeriesRecord({ 1: "#123456" }, 5, { kind: "line" })).toEqual(getChartSeriesRecord({ 1: "#123456" }, 5));
    });
  }
  it("mantém a separação neutra com contraste entre camadas adjacentes", () => {
    expect(contrastRatio([100, 116, 128], [255, 255, 255])).toBeGreaterThan(4.8);
    expect(contrastRatio([100, 116, 128], [25, 28, 31])).toBeGreaterThan(3.5);
    const registry = JSON.parse(readFileSync("tokens/design-system.tokens.json", "utf8"));
    for (const theme of ["azul1", "custom2170"]) {
      const rule = registry.themes.findLast((r: {selector: string; declarations: {property: string}[]}) => r.selector.includes(`.${theme},`) && r.declarations.some(d => d.property === "--primary-1"));
      expect(rule.selector).toContain('data-color-scheme="light"');
      expect(rule.selector).toContain('data-contrast="high"');
    }
  });
});
