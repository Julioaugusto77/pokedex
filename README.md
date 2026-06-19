# Pokédex

Trabalho de um app de Pokédex feito com React Native (Expo) e um backend
próprio em Node. Dá pra explorar os Pokémon e montar seu time de capturados.

## O que o app faz

- Lista os Pokémon e permite pesquisar por nome ou número (dados da PokeAPI).
- Mostra os detalhes de cada um: tipos, altura, peso, habilidades e status.
- **CRUD dos Pokémon capturados** (salvos no backend):
  - **Criar:** capturar um Pokémon com apelido, nível e observações.
  - **Listar:** ver todos os capturados.
  - **Editar:** mudar apelido, nível e observações.
  - **Excluir:** remover do time.

## API pública usada

[PokeAPI](https://pokeapi.co/) — usada só para leitura (lista, detalhes,
imagem, tipos e status). O que o usuário captura é guardado no backend
próprio, não na PokeAPI.

## Tecnologias

- **Mobile:** React Native, Expo, TypeScript
- **Backend:** Node.js, Express, Prisma, SQLite

## Como rodar

Só precisa ter o **Node** instalado. São dois projetos: `backend` e `mobile`.
Não precisa configurar nada de `.env` — já vem pronto.

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

O `npm run dev` já cria o banco SQLite sozinho e sobe a API em
`http://localhost:3333`.

### 2. Mobile

Em outro terminal:

```bash
cd mobile
npm install
npx expo start
```

Depois é só abrir no **Expo Go** (celular) ou num emulador. O app acha o
backend sozinho. Deixe o backend rodando, senão a parte de capturados não
funciona.

> Obs.: o celular e o computador precisam estar na mesma rede Wi-Fi.
