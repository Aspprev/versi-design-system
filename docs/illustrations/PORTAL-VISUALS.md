# Ajustes visuais aprovados no portal — 03/12/2026

Implementação local sobre a versão 0.8.0, sem alteração de versão, commit ou publicação.
O portal `por-portal-aspprev` foi consultado somente em leitura, incluindo os arquivos
atuais ainda não necessariamente commitados. As alterações de limpeza técnica já
preparadas neste repositório foram preservadas.

## Incorporação na origem

- `src/components/illustrations/password-recovery.tsx`: papel branco independente
  do esquema, com contornos, símbolos dos campos e detalhes escuros próprios do papel.
  O selo de cadeado mantém fundo azul legível para o símbolo branco.
- `done.tsx`: apenas a confirmação do computador usa `#42BE65`; em HC usa sucesso
  semântico e conteúdo sobre sucesso. O ícone de curtir permanece independente.
- `piggy-bank.tsx`: desenho final sem a nota fantasma, viewBox `442 × 406`.
- `contribuicao-adicional-img.tsx`: personagens colocando moedas no pote,
  viewBox e clipPath `1530 × 1092`, IDs por `useId`, dimensões substituíveis via SVGProps.
  Pele, moedas, opacidades e sombras vêm da fonte aprovada.
- `portal-banner.tsx`: roupas identificadas pelo papel `garment`, com misturas
  de apoio/branco de 20%, 35% e 15%, exclusivamente em HC claro.
- `pix-recorrente-img.tsx`: quatro notas com papel `background`, sem marcadores
  de apoio que pudessem recolori-las nos temas ou em HC escuro.
- `src/illustrations.css`: separação de ink `#191C1F` e detalhes `#647480`
  em HC claro; comportamento comum e HC escuro preservado nas outras imagens.
- `tokens/design-system.tokens.json`: fonte canônica das escalas e vínculos
  semânticos de Azul 1 e custom2170 em HC claro, incluindo ações, seleção,
  controles, campos, acentos e gráficos. `src/themes.css` é regenerado.
  Papéis auxiliares `--illustration-light-hc-*` dão ao default azul `#0F62C1`,
  fundo `#EBF0FF` e apoios dos gráficos 3/4/5, sem confundi-lo com Azul 1.

Os nomes e os 29 exports existentes foram mantidos. O contrato opt-in,
`SVGProps`, `className` e o controle de tamanho continuam disponíveis.
O inventário de geometria em `docs/reconciliation/illustration-inventory.json`
foi atualizado somente para os dois desenhos substituídos.

Já existiam na 0.8.0: exports opcionais por imagem, classes do contrato de
ilustrações, papéis de sucesso e suporte, `useId` no banner, paletas de gráficos
e `resolveChartBrandPalette`. Não foi necessário recriar essas capacidades.
O viewBox do cofrinho já tinha 442 × 406, mas sua geometria ainda era a anterior.

## API de linhas

`getChartSeriesRecord` continua aceitando os dois argumentos antigos. O terceiro
argumento opcional `ChartSeriesRecordOptions` está disponível na raiz e em `/charts`:

```tsx
import { getChartSeriesRecord } from '@aspprev/versi-ds/charts';

// Catálogo completo e estável, sem depender do período visível.
const categories = [1, 2, 3, 4, 5, 6];
const colors = getChartSeriesRecord(backendColors, categories.length, {
  kind: 'line', categories, opacity: 1,
});
const visibleColors = visibleCategoryIds.map(id => colors[id]);
```

A opção `kind: 'line'` aplica a política distinta apenas a custom2178 nos modos
comuns. Usa `donutSeries` e `brandSeries: []` no resolvedor. HC e demais clientes
seguem exatamente a política anterior, inclusive as cores do backend.
O resultado contém o catálogo completo; filtrar períodos não troca cores.
Reutilizar o mesmo registro nas linhas, legenda, médias e fallback do tooltip.
Renderizar traços opacos (`fill.opacity: 1`, `stroke.colors: visibleColors`) ou
informar a opacidade efetiva. O resolvedor aceita também `{ opacity }` como quarto
argumento e considera a composição sobre a superfície ao projetar contraste.
Nenhuma regra de serviço ou nome de tela do portal foi adicionada ao DS.

O Storybook demonstra as imagens nos quatro modos, identifica “Contribuição
eventual” e oferece “Paleta de linhas por cliente” com seis séries no custom2178.

## Migração futura do portal

Depois de atualizar o pacote publicado, consumir os mesmos exports
`IllustrationPasswordRecovery`, `IllustrationDone`, `IllustrationPiggyBank`,
`IllustrationContribuicaoAdicionalImg`, `IllustrationPortalBanner` e
`IllustrationPixRecorrenteImg` em `/illustrations` ou nos subpaths existentes.

Podem ser removidos os wrappers provisórios de senha, finalizado, banner e Pix;
os dois SVGs locais substituídos; os overrides de `layout.tsx` relativos a neutros,
default, Azul 1 e custom2170 aqui incorporados; e `getPlanProfitabilityColors`,
substituindo suas chamadas pela opção de linhas acima. Manter ajustes locais
não relacionados e remover somente os blocos correspondentes a esta migração.

Continuam no portal: layout, recorte, altura mínima, alinhamento e distribuição
dos cards; inclusão no catálogo próprio; configuração de varredura Tailwind.
O portal não foi modificado nesta etapa.

## Regressões

- `standalone-portal-visuals.test.tsx`: SSR, IDs, props, papéis semânticos,
  isolamento da política de gráficos e catálogos de 4/5/8 séries com opacidade 85%.
- `portal-visuals.visual.spec.tsx`: matriz dos 18 temas × quatro modos ×
  seletores por classe/atributo; snapshots para inspeção das 29 imagens;
  contraste entre roupas e banner; controles em HC claro; hidratação real de
  duas contribuições; contraste composto da paleta BASF com tokens reais.
- `illustrations.visual.spec.ts`: pares existentes, incluindo semântica de
  estados e identidade por classe/atributo em html/body, com expectativas
  atualizadas para os apoios aprovados em HC claro.

As capturas e traces são gerados em `test-results/design-system-visual`.

Resultados locais: 237 unitários cobertos pela suíte e reexecução dirigida
(a única falha inicial era o hash do desenho substituído; 18 testes afetados
passaram após atualizar a referência). Passaram 40 testes Chromium da matriz e
quatro execuções dirigidas adicionais: contrato integral custom2170 nos quatro
modos/quatro seletores, componentes/estados/portais custom2170 HC claro,
contraste composto BASF e estados de ações Azul 1/custom2170.
As 72 capturas das 29 imagens foram inspecionadas em folhas de contato.
Build do pacote e Storybook, TypeScript, lint sem warnings, tokens/arquivos
gerados, bundles, orçamento de tamanho e importações/estrutura do pacote passaram.
CSS final: 149.976 bytes de styles e 205.652 bytes de themes; os limites existentes
foram mantidos. As dependências não foram alteradas nesta incorporação.
