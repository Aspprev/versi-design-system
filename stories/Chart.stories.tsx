import type { Meta, StoryObj } from "@storybook/react-vite";
import { TimeSeriesChart } from "../src";
import { getChartSeriesRecord } from "../src/charts";
import { useChartTheme } from "../src/hooks/useChartTheme";

const seriesOptions = {
  chart: { id: "design-system-series" },
  xaxis: { categories: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"] },
  legend: { position: "bottom" as const },
};

const meta = {
  title: "Components/Data Display/TimeSeriesChart",
  component: TimeSeriesChart,
  tags: ["autodocs"],
  args: {
    type: "line",
    height: 280,
    width: "100%",
    ariaLabel: "Evolucao do saldo",
    options: seriesOptions,
    series: [{ name: "Saldo", data: [12, 18, 16, 24, 27, 31] }],
  },
} satisfies Meta<typeof TimeSeriesChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Padrão",
  args: {
    series: [
      { name: "Saldo", data: [12, 18, 16, 24, 27, 31] },
      { name: "Meta", data: [10, 14, 18, 21, 25, 28] },
    ],
  },
};

export const Loading: Story = {
  name: "Carregando",
  args: { series: [], loading: true, loadingMessage: "Carregando dados..." },
};

export const Error: Story = {
  name: "Erro",
  args: { series: [], error: "Nao foi possivel carregar os dados." },
};

export const Empty: Story = {
  name: "Vazio",
  args: { series: [], emptyMessage: "Nenhum dado no periodo selecionado." },
};

export const DistinctClientLines: Story = {
  name: "Paleta de linhas por cliente",
  globals: { dsTheme: "custom2178" },
  render: function ClientLines(args) {
    useChartTheme();
    const categories = [1, 2, 3, 4, 5, 6];
    const colors = getChartSeriesRecord(undefined, 6, { kind: "line", categories, opacity: 1 });
    return <TimeSeriesChart {...args} options={{ ...seriesOptions, colors: categories.map(key => colors[key]), fill: { opacity: 1 }, stroke: { width: 3, colors: categories.map(key => colors[key]) } }} series={categories.map((key) => ({ name: `Série ${key}`, data: [key * 2, key * 3 + 4, key * 2 + 3, key * 4, key * 3 + 6, key * 4 + 2] }))} />;
  },
};
