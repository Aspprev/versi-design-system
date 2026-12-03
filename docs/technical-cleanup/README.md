# Limpeza técnica — 12/11/2026

Revisão estrutural sem mudança de versão, dependências, APIs públicas, temas, tokens, placeholders ou comportamento de componentes. As alterações já existentes do menu e de Secondary.stories.tsx foram preservadas. Sem commit, push ou publicação.

| Achado | Limpeza | Compatibilidade |
|---|---|---|
| 19 módulos internos de reexportação sem referências | Removidos após análise de imports/exports TypeScript nos entrypoints públicos, stories, configurações e testes | Os nomes públicos PhoneInput, CountrySelect e MultiSelect continuam exportados pelos módulos canônicos |
| Prefixo use client e ajuste dos source maps repetidos no build | Função compartilhada entre entrypoints de componentes e ilustrações | Mesmos caminhos e opções de build; comparação do artefato anterior e posterior |
| Busca em uma lista contendo apenas node_modules local | Resolução direta com a mesma validação de existência | Sem mudar a origem das ferramentas |
| Script de consumidores de bandeiras dependia exclusivamente de npm_execpath | Reutilização de resolveNpmCli, já adotado nos demais scripts | Mantém execução por npm e permite a mesma resolução em chamadas diretas no Windows/Linux |
| Opções de Vitest repetidas no package.json | Configuração central em vitest.config.ts | Pool threads e um worker preservados |
| Scratch local interferia em lint e monitoramento | .local ignorado pelo ESLint e pelo watcher do Storybook | Nenhum código versionado ou distribuído excluído das verificações |
| Configuração de reconciliação fora do typecheck | Incluída em tsconfig.stories.json | Amplia a cobertura de tipos sem emitir arquivos adicionais no pacote |

## Arquivos removidos

- src/components/button/index.ts
- src/components/circularLoading/index.ts
- src/components/countrySelect/index.ts
- src/components/divider/index.ts
- src/components/inputSlider/index.ts
- src/components/modalCard/index.ts
- src/components/multiSelect/index.ts
- src/components/notice/index.ts
- src/components/pageState/index.ts
- src/components/phoneInput/index.ts
- src/components/radioCardGroup/index.ts
- src/components/skipLink/index.ts
- src/components/text-group/index.ts
- src/components/themed-image/index.ts
- src/components/typography/index.ts
- src/components/countrySelect/CountrySelect.tsx
- src/components/multiSelect/MultiSelect.tsx
- src/components/multiSelect/MultiSelectView.tsx
- src/components/phoneInput/PhoneInput.tsx

O index de datePicker foi preservado: embora não seja alcançado pelos entrypoints de distribuição, é usado por um teste de contrato. Arquivos históricos, referências locais, tarballs anteriores e configurações pessoais não foram apagados.

## Verificação

Baseline de 448 arquivos de dist capturada antes da limpeza. A comparação SHA-256 encontrou **423 arquivos idênticos byte a byte**. Nos outros 25, foram verificadas somente diferenças de CRLF/LF (inclusive sourcesContent dos mapas), nome interno de um chunk com suas referências e ordem de membros de uniões nas declarações TypeScript. Nenhuma ordem de statements ou overloads foi normalizada. O conteúdo executável, os exports e os tipos públicos permaneceram equivalentes; CSS, tokens e componentes de ilustração mantiveram seus bytes. Detalhes em [distribution-comparison.json](distribution-comparison.json).

Validações concluídas:

- TypeScript da biblioteca, stories, testes visuais e configurações Playwright.
- ESLint completo sem avisos.
- Geração de tokens e bandeiras consistente.
- 222 testes unitários em 41 arquivos, incluindo os contratos dos aliases e a resolução do npm em Windows/Linux.
- Build completo e comparação dos 448 arquivos distribuídos.
- Estrutura do pacote: 11 entradas públicas, 250 bandeiras e 450 arquivos publicáveis.
- Tamanho e separação dos bundles dentro dos limites existentes.
- Governança, consistência da versão 0.8.0 e diff sem erros de whitespace.

A matriz extensa de navegador e a instalação de novos consumidores não foram repetidas: a limpeza não alterou código executável, CSS ou contratos públicos. Os testes de navegador e consumidores já aprovados na preparação da release permanecem registrados no [relatório da 0.8.0](../releases/0.8.0.md). Nenhuma dependência foi instalada, removida ou atualizada nesta limpeza.
