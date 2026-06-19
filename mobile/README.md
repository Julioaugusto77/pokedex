# Pokédex — Mobile

Aplicativo **React Native + Expo** da Pokédex. Consome a **PokeAPI** para
explorar Pokémon e o **backend próprio** para o CRUD de capturados.

A UI segue a direção de design "Pocket Scholar" (pasta `/dd`): minimalista,
clean, com bastante espaço em branco, cards arredondados e sombras suaves.

## Tecnologias

- **Expo** + **Expo Router** (navegação baseada em arquivos)
- **TypeScript**
- **NativeWind** (Tailwind CSS) — estilização
- **React Query** (TanStack) — cache e estado de servidor
- **Axios** — cliente HTTP
- **React Hook Form** + **Zod** — formulários e validação
- **React Native Reanimated** — animações (skeleton, stats, splash)
- **React Native Gesture Handler**
- **AsyncStorage** — favoritos locais
- **React Native SVG** — ícones e logo
- **Inter** (`@expo-google-fonts/inter`) — tipografia

## Arquitetura

A navegação fica em `app/` (Expo Router). As rotas são **finas**: apenas
renderizam o componente de tela correspondente em `src/screens/`. A lógica
mora em hooks/services — as telas só compõem a UI.

```
mobile/
├── app/                        # rotas (Expo Router)
│   ├── _layout.tsx             # provedores + fontes + Stack
│   ├── index.tsx               # Splash
│   ├── (tabs)/                 # abas: Pokédex, Capturados, Perfil
│   ├── pokemon/[id].tsx        # detalhes
│   ├── capture/[id].tsx        # capturar
│   └── edit/[id].tsx           # editar
└── src/
    ├── api/                    # clientes Axios (PokeAPI e backend)
    ├── assets/                 # ícones/splash
    ├── components/             # componentes reutilizáveis
    │   ├── ui/                 # primitivos (Button, Card, Icon, ...)
    │   ├── form/               # campos de formulário
    │   ├── feedback/           # estados (empty/error)
    │   ├── pokemon/            # cards e widgets de Pokémon
    │   └── captured/           # card e formulário de capturados
    ├── constants/              # tema, tipos, config, query keys
    ├── hooks/                  # React Query e lógica de tela
    ├── navigation/             # Providers globais
    ├── screens/                # telas (UI)
    ├── services/               # PokeAPI, backend, storage, queryClient
    ├── types/                  # tipos de domínio
    └── utils/                  # formatação, validação, helpers
```

## Instalação

```bash
cd mobile
npm install
cp .env.example .env     # ajuste a URL da API se necessário
```

## Execução

```bash
npm start            # inicia o Metro / Expo Dev Tools
npm run android      # abre no Android
npm run ios          # abre no iOS (macOS)
npm run web          # abre no navegador
```

> **Backend é obrigatório** para as telas de capturados. Suba-o antes
> (`cd ../backend && npm run dev`).

## Variáveis de ambiente

| Variável               | Descrição                              |
| ---------------------- | -------------------------------------- |
| `EXPO_PUBLIC_API_URL`  | URL base do backend próprio            |

Dependendo de onde o app roda, ajuste a URL:

| Ambiente              | URL                              |
| --------------------- | -------------------------------- |
| Emulador Android      | `http://10.0.2.2:3333/api`       |
| Simulador iOS / Web   | `http://localhost:3333/api`      |
| Dispositivo físico    | `http://SEU_IP_LOCAL:3333/api`   |

## Funcionalidades

- **Splash** com animação do logo.
- **Home (Pokédex):** grade responsiva, busca por nome/número, scroll
  infinito, skeleton e estados de vazio/erro.
- **Detalhes:** imagem, tipos, altura, peso, habilidades e stats animados;
  botão "Capturar" e favoritar (AsyncStorage).
- **Capturar:** formulário (apelido, nível, observações) validado com Zod,
  salvo no backend.
- **Capturados:** lista do backend com editar/excluir, pull-to-refresh e
  empty state.
- **Editar:** altera apelido/nível/observações; também permite excluir.
- **Perfil:** identidade do projeto, estatísticas (capturados/favoritos),
  tecnologias e versão.

## Qualidade

- ESLint + Prettier (`npm run lint`, `npm run format`)
- Alias de importação `@/*` → `src/*`
- Tipagem completa e tokens de tema centralizados em `src/constants/theme.ts`
- Verificação de tipos: `npm run typecheck`

## Scripts

| Script               | Ação                          |
| -------------------- | ----------------------------- |
| `npm start`          | Inicia o Expo                 |
| `npm run android`    | Abre no Android               |
| `npm run ios`        | Abre no iOS                   |
| `npm run web`        | Abre no navegador             |
| `npm run lint`       | ESLint                        |
| `npm run format`     | Prettier                      |
| `npm run typecheck`  | Checagem de tipos             |
