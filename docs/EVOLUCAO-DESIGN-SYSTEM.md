# Evolução do Design System

## 2026-12-03 — preparação da 0.8.1

Consolidados os ajustes aprovados de ilustrações, temas em HC claro, gráficos, foco dos campos e notificações, junto da limpeza técnica já preparada. Manifestos e piloto atualizados para 0.8.1; changelog e [roteiro de release](releases/0.8.1.md) incluídos. Auditoria identificou novos alertas transitivos de cross-spawn, glob, minimatch e ws: aplicadas correções nas linhas atuais, com quatro escopos sem alertas. As regressões novas entram no workflow de publicação; referências históricas preservam as diferenças aprovadas. Sem commit, push, tag ou publicação pelo agente.

## 2026-12-03 — notificações nas abas

O contador de PageTabsHeader usa o vermelho vivo `danger-6` (`#D80813`) no tema claro comum. Escuro e alto contraste mantêm o par semântico de feedback anterior, sem alterar os demais componentes de erro/alerta. Demonstração “Notificações” adicionada ao Storybook. Sem alteração de versão ou publicação.

## 2026-12-03 — borda ativa dos campos

Campos em foco exibem borda de 2 px, preta no claro e branca no escuro, por mouse ou teclado. O token semântico `field-border-focus` é independente das paletas de marca e do contorno de navegação por teclado. Inputs, textarea, seleções, telefone, data, OTP e filtro de tabela compartilham o comportamento; erro e desabilitado mantêm prioridade e os placeholders aprovados são preservados. Padding compensa a borda nos campos compostos, evitando deslocamento. O Storybook inclui “Ativo (foco)” em InputStandalone. Sem alteração de versão ou publicação.

## 2026-12-03 — ajustes visuais aprovados no portal

Incorporados os novos desenhos de cofrinho e contribuição eventual, papéis de papel/confirmacão/roupa/notas, separação dos neutros em HC claro e identidades default, Azul 1 e custom2170 nesse modo. A API de gráficos ganha uma opção compatível para linhas distintas de custom2178 nos modos comuns, com catálogo estável e contraste composto. Storybook, inventário de geometria e regressões acompanham a mudança. Versão 0.8.0 e alterações existentes preservadas; portal somente em leitura, sem commit ou publicação. Arquivos, APIs e remoção futura dos overrides em [illustrations/PORTAL-VISUALS.md](illustrations/PORTAL-VISUALS.md).

## 2026-11-12 — limpeza técnica sem mudança de API

Removidos 19 módulos internos de reexportação sem referências, preservando os aliases públicos e o index de DatePicker usado por testes. Consolidada a aplicação de `use client` e seus source maps no build, unificada a resolução do npm no teste de consumidores de bandeiras e centralizadas as opções do Vitest. O scratch `.local` deixa de interferir no lint e no watcher; a configuração Playwright de reconciliação passa a integrar o typecheck. Versão e dependências preservadas. Auditoria e comparação dos arquivos distribuídos em [technical-cleanup/README.md](technical-cleanup/README.md).

## 2026-11-12 — preparação da 0.8.0: temas, gráficos e ilustrações

Reconciliados os 18 temas com os ajustes finais do portal e adicionados 29 componentes SVG opcionais, com imports individuais e tematização semântica. Paletas circulares são centralizadas com suavização única de 22% nos modos comuns. A política universal de escuro + alto contraste substitui as paletas anteriores desse modo, com ações amarelas, foreground preto, status próprios e gráficos vivos. Os outros três modos foram protegidos por regressão de tokens e SVGs em 54 contextos.

O par semântico secundário é `action-secondary-background`/`action-secondary-content`; a escala legada `secondary-1` foi preservada. Os guias de reconciliação e alto contraste documentam a adoção dos SVGs, a remoção da suavização local e as condições para retirar os overrides do portal. Novos contratos foram incluídos nas Actions. A versão minor acrescenta componentes sem remover APIs. Nenhum arquivo do portal foi editado; roteiro de envio e publicação em [releases/0.8.0.md](releases/0.8.0.md).

A matriz de release corrigiu o foreground da primária outline pressionada nos dois modos de alto contraste: branco sobre verde no escuro e o par de seleção próprio de custom2178 no claro. Os modos comuns e as paletas permanecem preservados. As limitações de contraste anteriores dos estados comuns estão registradas nas evidências, sem ampliar a correção além desse escopo.

## 2026-10-21 — acentos genéricos e IDs públicos de produção

Integrada a proposta de acentos dos onze genéricos nos quatro modos, com default implícito e apresentação opcional. Identidades customizadas passam a usar exclusivamente códigos `custom{PRD}` nos materiais públicos atuais, sem aliases anteriores. A comparação de 288 contextos preservou todos os valores dos customizados e restringiu as diferenças genéricas aos acentos permitidos. As entradas originais com identificação nominal foram preservadas localmente em área ignorada pelo Git; o histórico Git não foi reescrito. Migração coordenada do consumidor em `brand-accents/GENERICOS-E-IDENTIFICADORES.md`, sem copiar a tabela privada de correspondência. Versão mantida em 0.5.9, sem publicação ou alterações no portal.

## 2026-10-21 — contrato opcional de detalhes de marca

Adicionados pares tipados de apresentação dos acentos, fallback neutro, prop opcional no Surface e catálogo de categorias/papéis para gráficos. Referências de marca, páginas/cards padrão, feedback e placeholders permanecem protegidos. custom2157 tem degradê decorativo opcional, suprimido no alto contraste. Novos exemplos por cliente, comparação padrão/com acento e instruções para migrar os estilos temporários do portal em `brand-accents/README.md`. Nenhum arquivo do portal foi alterado e a versão permanece 0.5.9.

## 2026-10-21 — rosa1 independente do tema custom2133

Restaurada a identidade escura normal do rosa1 anterior à adaptação custom2133, tomando como referência o registro do commit 880ef0d aplicado pela classe no body. A restauração é equivalente por classe/atributo em html/body e mantém os placeholders aprovados. Os pares de status permanecem corrigidos; o conteúdo secundário de marca usa o verde legível da paleta restaurada. As diferenças explícitas estão em `temas-clientes/ROSA1-RESTAURACAO.json`. O tema custom2133 e os demais modos permanecem intactos. Sem aumento de versão, commit ou publicação.

## 2026-10-20 — correção do bloqueio de segurança na publicação

As duas execuções informadas para a 0.5.8 falharam em `check:security`, com alertas relacionados a `launch-editor` no Vite 8.3.0. As auditorias de produção passaram. O lockfile do Storybook e o manifesto/lockfile do piloto foram atualizados para Vite 8.3.4, mantendo a validação de segurança. A nova execução local das quatro auditorias passou sem alertas. Não houve alteração de componentes ou placeholders nesta correção.

A tag v0.5.8 já enviada aponta para o commit anterior. Reexecutar essa Action não inclui a correção; publicar requer um novo commit e uma nova tag. A versão do manifesto permanece 0.5.8 até a preparação manual da próxima release.

## 2026-10-20 — preparação da versão 0.5.8

- Sete identidades de cliente e listas/tipos públicos de temas; demonstrações nos quatro modos e compatibilidade com os presets existentes.
- Corrigidos pares funcionais de status, ações, seleções, switches e gráficos, preservando os placeholders e as escalas de marca.
- Storybook ampliado com matriz de legibilidade e comparação antes/depois. Relatório e evidências em `docs/correcao-legibilidade/RELATORIO.md`.
- Manifestos sincronizados em 0.5.8. Commit, PR, tag e publicação ficam a cargo da mantenedora; a tag v0.5.8 aciona o workflow de validação e publicação no npm.

## 2026-09-18 — aplicação piloto consumindo o tarball

- Criado `examples/pilot`, aplicação React/Vite privada com manifesto, lockfile,
  TypeScript e node_modules próprios. Consome core/forms/overlays/countries e CSS
  via pacote instalado, sem aliases ou imports dos fontes do DS.
- Tela de contatos com Formik, validação, Input, SelectCountry, InputPhone,
  Table, Notice, Modal, SkipLink e controles de tema/contraste/paleta/escala.
  Os dados permanecem na memória da página, sem backend ou conexão com o portal.
- Fonte system-ui e CSS baseado nos tokens; as 250 bandeiras são copiadas do
  pacote instalado e servidas pelo próprio consumidor.
- Criado `scripts/prepare-pilot.mjs`: executa npm pack com prepack, deriva o nome
  do tarball do manifesto atual, instala o arquivo no piloto, verifica ausência
  de symlink e copia os ativos. Não altera nome/versão de release nem publica.
- Adicionados comandos pilot:prepare, pilot:build, pilot:dev e test:pilot;
  configuração Playwright própria e testes de produção desktop/mobile.
- Tipos do piloto limitados ao node_modules local para evitar inclusão automática
  dos tipos MDX/Storybook da pasta pai. Vite usa configuração PostCSS própria vazia,
  pois o CSS do pacote já está compilado e não exige Tailwind no consumidor.
- Inspeção visual identificou uma borda do SkipLink fora do foco. Alterado top-2
  para top-0 para ocultá-lo completamente; o piloto verifica a posição inicial,
  acesso por Tab e salto para o conteúdo. Tarball reconstruído e reinstalado.
- README e MIGRACAO-DO-PORTAL.md apontam para o exemplo; instruções completas em
  examples/pilot/README.md. Artefatos, dependências e bandeiras copiadas são
  ignorados pelo Git. O exemplo não entra no tarball do DS.

Resultado final: `npm run pilot:prepare` instalou `aspprev-versi-ds-0.1.0.tgz`
em um `node_modules` próprio, com 250 bandeiras, e `npm run test:pilot` passou
nos 8 cenários desktop/mobile para claro/escuro e contraste normal/alto.
Os cenários cobrem escala tipográfica, teclado, SkipLink, SelectCountry,
InputPhone, modal, tabela, ausência de erros de rede/console e Axe.

O piloto também revelou que o exemplo aplicava cor e fundo no `:root`,
congelando o fundo claro ao selecionar o esquema escuro. As regras foram
movidas para `body`, preservando a herança dos tokens em todos os temas.

## 2026-09-18 — primeiro lote de imports no portal

- Migrados os oito arquivos de runtime que ainda importavam
  `@aspprev/design-system`: layout global, telas de resultado/erro/eleição,
  Meu Cadastro, ThemeLab e ComponentPlayground. O CSS global agora documenta
  `@aspprev/versi-ds/styles.css`.
- Atualizados o contrato de consumo do pacote, o contrato de temas e a
  verificação de ordem dos CSS para o nome publicado. O workspace local legado
  continua presente apenas para os testes e o build interno do portal.
- `npm run typecheck`, `npm run build`, `npm run check:design-system` e os
  testes direcionados (13 testes em 3 arquivos) passaram. O lint passou sem
  erros, com nove avisos preexistentes em componentes do workspace legado.

## 2026-09-18 — README como guia de uso do DS

- README reorganizado em torno da finalidade do DS, primeiros passos, camadas,
  catálogo por necessidade e instalação das integrações opcionais.
- Adicionados exemplos de composição visual, Formik com validação/envio,
  InputStandalone controlado, Modal, aplicação de temas e uso de tokens CSS.
- Documentadas propriedades frequentes, semântica da tipografia, máscaras,
  responsividade dos formulários, fontes e responsabilidades de acessibilidade.
- Incluída tabela de diagnóstico para estilos, peers, Formik, bandeiras e temas.
- Contexto do portal, estado da separação e pendências de transição concentrados
  em MIGRACAO-DO-PORTAL.md; o README mantém apenas uma indicação desse documento.
- Alteração exclusivamente documental. Exemplos conferidos com os contratos
  locais dos componentes; sem mudanças de runtime, dependências ou exports.
- Validação: os seis exemplos TSX do README passaram pelo TypeScript em modo
  strict, usando as declarações públicas do pacote. Blocos Markdown conferidos.
  A suíte de componentes não foi repetida para esta alteração documental.

## 2026-09-17 — preparação do repositório independente para npm

Revisão concluída em 2026-09-18, após a verificação adicional com React 18.2.

Revisão limitada ao `ds-versi`. O repositório estava sem commits, com os arquivos
do projeto não rastreados; este registro descreve as alterações da revisão e
não presume uma comparação com uma release anterior. Não havia um registro
de evolução nesta cópia, por isso este arquivo foi criado.

Nome e versão preservados: `@aspprev/versi-ds`, `0.1.0`. A publicação no npm
foi informada pelo usuário em 2026-09-18; esta revisão não publica nem altera
arquivos do portal.

### Problemas encontrados e correções

- **Autonomia do build:** removida a procura de ferramentas no node_modules da
  pasta pai. Temas e bandeiras ausentes agora interrompem o build.
- **Fronteira cliente:** bundling descartava as diretivas dos fontes. As seis
  entradas de componentes agora recebem `use client`; sourcemaps compensam a
  linha adicionada. Countries permanece neutro. Documentada a diferença entre
  SSR e RSC, inclusive para funções utilitárias das entradas cliente.
- **Empacotamento:** criado prepack com tokens, governança, typecheck, build,
  tamanho e verificação de conteúdo. Check-package inspeciona nove exports,
  arquivos publicados e correspondência exata das 250 bandeiras.
- **Isolamento real:** criado teste que instala o tarball em diretório temporário
  fora do repositório, sem symlinks ou arquivos do portal. Verifica core/countries
  sem peers opcionais; depois verifica todas as entradas com os peers, SSR,
  resolução dos CSS e declarações TypeScript strict/NodeNext sem skipLibCheck.
- **Tipos externos:** ApexCharts 5.16.0, resolvido pela faixa antiga, referencia
  ApexDrilldownEvent fora de seu escopo e falha no consumidor strict. Fixada a
  versão 5.3.6, já declarada como mínimo no projeto, validada pelo teste isolado.
  Novas versões deverão passar por esse teste antes de ampliar a faixa.
- **Dependência de build:** auditoria online identificou aviso baixo no esbuild
  transitivo do tsup (GHSA-g7r4-m6w7-qqqr). Audit fix não resolveu a faixa 0.27;
  aplicado override restrito a tsup para esbuild ^0.28.1 e revalidado o build.
- **Tamanho:** o controle anterior só media arquivos de entrada pequenos e
  ignorava os chunks. Incluído orçamento agregado de 450.000 bytes / 85.000
  gzip para todos os JS, além dos limites existentes de CSS e bandeiras.
- **Storybook:** substituído nextjs-vite por react-vite nas 42 stories e nas
  configurações. Removido Next.js e criado PostCSS local. Globals iniciais
  explícitos para tema, contraste, escala e movimento.
- **Typecheck:** criada configuração para stories/preview/Playwright. Corrigida
  a instanciação genérica de Table na story, antes não verificada pelo tsc.
- **Seleção de países:** stories Selected/Disabled de SelectCountry usavam BR
  como valor, embora a lista padrão use Brasil. Corrigidas e documentadas.
  Teste de bandeiras agora confere cada ISO-2, além da contagem total.
- **InputPhone:** removido tabindex=-1 do seletor; adicionados nome/estado
  acessível, diálogo rotulado, busca rotulada, setas/Home/End, seleção nativa
  por Enter/Espaço, Escape/Tab e retorno de foco. A mudança de posição não
  retira foco da opção. Campo mascarado usa type=tel. Desabilitar fecha o painel.
  Escolha explícita preserva ISO-2 mesmo quando dois países compartilham DDI,
  sem alterar o payload público. Atualizado o contrato de teste do telefone.
- **Contraste:** Axe identificou texto preto sobre fundo escuro no dropdown
  portaled de SelectCountry/InputSelect. Aplicado text-field-content no painel,
  sem depender da herança do contêiner de origem.
- **Validação visual:** Playwright agora constrói e serve o Storybook estático
  em loopback, sem reutilizar servidor possivelmente antigo. Preservadas as
  referências existentes. Adicionados testes de países/teclado/SVG/Axe em dois
  esquemas, dois contrastes e dois viewports, e smoke test por grupo do catálogo.
- **Documentação:** README refeito com todos os exports, peers por camada,
  Formik, CSS, temas, fontes, flags, RSC/SSR, validação e pendências. Migração
  reescrita sem texto corrompido; governança, contrato dos controles, tokens e
  ThemeLab corrigidos para os comandos deste repositório. Corrigida a afirmação
  de que a lista de países não participa do bundle raiz/forms.
- **Limpeza:** removido setup de testes com variáveis de sessão/API do portal,
  que não era necessário, e cache gerado .next. Nenhum componente funcional foi removido. Artefatos
  de build e relatórios continuam ignorados e fora do npm.

### Arquivos alterados ou adicionados

- package.json, package-lock.json.
- scripts/build.mjs, scripts/check-size.mjs; novos scripts/check-package.mjs,
  scripts/test-package.mjs e scripts/serve-storybook.mjs.
- .storybook/main.ts, .storybook/preview.tsx, postcss.config.cjs,
  playwright.config.ts, vitest.config.ts e tsconfig.stories.json.
- Todas as 42 stories em stories/\*.stories.tsx (troca do import de tipos);
  SelectCountry.stories.tsx e Table.stories.tsx também receberam as correções citadas.
- src/countries.ts (comentário), src/components/inputPhone/InputPhone.tsx,
  src/components/inputSelect/InputSelect.tsx.
- tests/design-system/standalone-countries.test.ts,
  tests/design-system/standalone-phone-input.test.tsx; novos
  tests/visual/design-system/countries.visual.spec.ts e catalog.visual.spec.ts.
- tests/setup.ts removido.
- README.md, MIGRACAO-DO-PORTAL.md, tokens/README.md,
  docs/GOVERNANCA-DESIGN-SYSTEM.md, docs/COMPONENTES-CLIENT-SERVER.md,
  docs/API-PUBLICA-CONTROLES.md, docs/THEMELAB-E-GLOBALS-CSS.md e este registro.

### Resultados de validação

Ambiente: Windows, Node 24.14.0, Chromium/Playwright. Resultado da rodada final:

| Comando                           | Resultado                                                                                       |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| npm install                       | OK; auditoria final com zero vulnerabilidades                                                   |
| npm run tokens:check              | OK; arquivos gerados consistentes                                                               |
| npm run check:governance          | OK                                                                                              |
| npm run typecheck                 | OK; fontes, stories e configuração visual                                                       |
| npm run build                     | OK; sete entradas JS/TS, dois CSS e 250 SVGs                                                    |
| npm test                          | OK; 17 arquivos, 58 testes                                                                      |
| npm run check:size                | OK; JS total 376.735 bytes / 70.089 gzip; styles.css 86.768 bytes                               |
| npm run build-storybook           | OK; framework React/Vite; reconstruído também pela suíte visual                                 |
| npm run test:visual               | OK; 50 testes em 4,7 minutos                                                                    |
| npm run check:package             | OK; nove exports, 250 bandeiras, allowlist do tarball                                           |
| npm run test:package              | OK com React 19; mínimo sem peers opcionais e completo, ESM/SSR/CSS/TS strict                   |
| npm run test:package -- --react18 | OK com React 18.2.0; consumidor mínimo e completo, incluindo TypeScript strict sem skipLibCheck |
| npm pack --dry-run                | OK com prepack; 295 arquivos, aproximadamente 1,5 MB compactados / 4,8 MB extraídos             |

A suíte visual contém 32 comparações com as imagens originais + Axe, 16 testes
de teclado/bandeiras/Axe para SelectCountry/InputPhone e dois smoke tests que
percorrem os 42 grupos de stories (desktop e mobile). Nenhuma referência visual
foi alterada. Claro, escuro, alto contraste claro/escuro, escala ampliada e
movimento reduzido foram exercitados. A cobertura de Axe permanece limitada
aos cenários declarados; o smoke test do catálogo verifica renderização/erros,
não todas as interações e não executa Axe em cada variante.

O tarball contém apenas dist/, README.md e package.json obrigatório. Inclui
dist/flags com todos os SVGs correspondentes à lista, além de JS, declarações,
CSS, sourcemaps e manifesto de build. Não inclui docs, stories, testes ou portal.
Os logs finais estão nos artefatos ignorados test-results/visual-validation.log
e test-results/pack-validation.log; relatório visual em playwright-report/design-system.

Restam avisos informativos de Browserslist desatualizado e do bundler do
Storybook (diretivas de módulo/chunks), sem falha de build. A fronteira cliente
do pacote publicado é validada separadamente por check:package.

As primeiras tentativas de build/testes falharam com spawn EPERM no sandbox;
os comandos foram reexecutados com permissão para subprocessos. Uma instalação
também encontrou ENOTCACHED em modo restrito e foi concluída com acesso ao npm.
Não eram defeitos de TypeScript do pacote. Falhas intermediárias dos novos
testes ajudaram a corrigir IDs de stories, espera de compilação e o contraste
real do dropdown; não houve atualização automática de referências visuais.

### Pendências pós-publicação e migração

- Confirmar no npm a versão efetivamente publicada, a titularidade e a
  proveniência dos SVGs/dados antes de promover uma nova release.
- Configurar fonte no consumidor de produção, inclusive quando
  houver subpath; o piloto local já valida o tarball e as 250 bandeiras.
- Concluir a migração gradual do portal. A inspeção de 2026-09-18 encontrou
  262 arquivos do portal usando `@aspprev/versi-ds`, mas ainda há referências a
  `@aspprev/design-system` e um workspace local legado. Esses arquivos ficam
  fora deste repositório e não foram alterados nesta revisão.
- Fazer revisão manual com leitor de tela. A matriz automatizada não certifica
  todos os estados de todos os componentes.
- O preview usa Google Fonts, e as referências existentes dependem de Nunito
  Sans e Chromium/Windows. O pacote npm não baixa nem inclui fontes.
- O payload telefônico não armazena ISO-2: restaurar um DDI compartilhado não
  identifica o país original. Não foi introduzida uma quebra nesse contrato.

A primeira tentativa da validação adicional React 18 excedeu o limite de
240 segundos no TypeScript completo. A repetição isolada concluiu com sucesso,
sem ampliar o timeout nem relaxar a checagem de tipos. A retomada também removeu
o log intermediário countries-validation.log; os logs finais foram preservados.

Referências técnicas consultadas: [Storybook React/Vite](https://storybook.js.org/docs/get-started/frameworks/react-vite)
e [conteúdo obrigatório do pacote npm](https://docs.npmjs.com/files/package.json/).


## Bandeiras autocontidas

Corrigida a resolução que publicava SVGs em dist mas ainda exigia /flags do consumidor. As 250 bandeiras agora integram o bundle como data URLs determinísticas, compartilhadas entre countries e forms. Opções flags.svg customizadas têm prioridade e ISO-2 desconhecido usa placeholder. API e SVGs preservados. Removida a cópia do piloto; adicionados testes SSR, integridade do tarball e fixture Next.js/Vite sem public. Nenhuma versão ou release foi criada. Detalhes e validação em BANDEIRAS.md.

Validação da distribuição autocontida: npm install, typecheck, build, 68 testes
unitários, 50 testes visuais desktop/mobile, npm pack --dry-run e test:package
aprovados. Fixture Next.js 16.3.5/Turbopack e Vite 8.3.0 aprovado em produção,
sem public/flags e sem erros de hidratação/runtime. Tarball: 295 arquivos,
250 SVGs e 4.905.186 bytes compactados. Acréscimo de JS: 4.806.167 bytes
(1.701.601 bytes gzip), com CSP img-src data: e carregamento do mapa completo
como limitações documentadas em BANDEIRAS.md. Publicação e escolha de versão
permanecem fora desta alteração.

## 0.7.0 — simplificação de secondary

A família cromática tertiary da 0.6.0 passa a secondary nas cinco APIs de componentes e no registro de tokens. A antiga secondary é removida. Preservados os papéis neutros de tipografia, placeholders, acentos e cores funcionais independentes. Guia e referência em [migração de secondary](migrations/0.7.0-secondary.md).
