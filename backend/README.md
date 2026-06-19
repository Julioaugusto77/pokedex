# Pokédex — Backend

API REST que persiste os **Pokémon capturados** pelo usuário. Construída com
arquitetura em camadas (rotas → controllers → services → repositories), sem
regra de negócio dentro das rotas.

## Tecnologias

- **Node.js** + **Express** — servidor HTTP
- **TypeScript** — tipagem estática
- **Prisma** — ORM
- **SQLite** — banco de dados em arquivo
- **Zod** — validação de payloads
- **CORS** + **dotenv** — infraestrutura
- **tsx** — execução/dev com hot reload

## Estrutura

```
backend/
├── prisma/
│   ├── schema.prisma      # modelo CapturedPokemon (UUID)
│   ├── migrations/        # migration gerada automaticamente
│   └── seed.ts            # dados de exemplo (opcional)
└── src/
    ├── config/            # leitura de variáveis de ambiente
    ├── controllers/       # adaptação HTTP <-> service
    ├── middleware/        # validação, 404 e tratamento de erros
    ├── prisma/            # singleton do PrismaClient
    ├── repositories/      # acesso ao banco (Prisma)
    ├── routes/            # definição das rotas
    ├── services/          # regras de negócio
    ├── types/             # DTOs
    ├── utils/             # AppError, asyncHandler
    ├── validators/        # schemas Zod
    ├── app.ts             # configuração do Express
    └── server.ts          # ponto de entrada
```

### Separação de responsabilidades

| Camada       | Responsabilidade                                   |
| ------------ | -------------------------------------------------- |
| `routes`     | Apenas declara caminho, validação e controller     |
| `controller` | Lê a requisição e devolve a resposta HTTP          |
| `service`    | Regras de negócio e invariantes (ex.: 404)         |
| `repository` | Único que fala com o Prisma/banco                  |

## Instalação e execução

```bash
cd backend
npm install      # também gera o Prisma Client (postinstall)
npm run dev      # aplica a migration (cria o banco) e sobe a API
```

A API fica em `http://localhost:3333/api`. O `.env` já vem versionado, então
não precisa configurar nada.

```bash
npm run build    # compila para dist/
npm start        # roda a versão compilada (também aplica migrations)
npm run db:seed  # (opcional) popula o banco com exemplos
```

## Variáveis de ambiente (`.env`)

| Variável       | Padrão            | Descrição                     |
| -------------- | ----------------- | ----------------------------- |
| `PORT`         | `3333`            | Porta do servidor             |
| `DATABASE_URL` | `file:./dev.db`   | Conexão SQLite do Prisma      |
| `CORS_ORIGIN`  | `*`               | Origem permitida pelo CORS    |

## Endpoints

Base: `http://localhost:3333/api`

| Método   | Rota              | Descrição                | Status sucesso |
| -------- | ----------------- | ------------------------ | -------------- |
| `GET`    | `/health`         | Healthcheck + total      | `200`          |
| `GET`    | `/captured`       | Lista capturados         | `200`          |
| `GET`    | `/captured/:id`   | Detalhe por id (UUID)    | `200`          |
| `POST`   | `/captured`       | Cria capturado           | `201`          |
| `PUT`    | `/captured/:id`   | Atualiza capturado       | `200`          |
| `DELETE` | `/captured/:id`   | Remove capturado         | `204`          |

### Exemplo — criar

```bash
curl -X POST http://localhost:3333/api/captured \
  -H "Content-Type: application/json" \
  -d '{
    "pokemonId": 25,
    "name": "pikachu",
    "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    "type": "electric",
    "nickname": "Sparky",
    "level": 12,
    "notes": "Primeiro companheiro."
  }'
```

### Respostas de erro

```jsonc
// 400 — validação
{ "status": "error", "message": "Erro de validação", "issues": [ ... ] }

// 404 — não encontrado
{ "status": "error", "message": "Pokémon capturado não encontrado" }
```

## Modelo de dados (`CapturedPokemon`)

| Campo       | Tipo       | Observação                  |
| ----------- | ---------- | --------------------------- |
| `id`        | `String`   | UUID (chave primária)       |
| `pokemonId` | `Int`      | id na PokeAPI               |
| `name`      | `String`   | nome base                   |
| `image`     | `String`   | URL da artwork              |
| `type`      | `String`   | tipo principal              |
| `nickname`  | `String`   | apelido do usuário          |
| `level`     | `Int`      | nível (1–100)               |
| `notes`     | `String?`  | observações (opcional)      |
| `createdAt` | `DateTime` | criação                     |
| `updatedAt` | `DateTime` | atualização                 |

## Scripts

| Script               | Ação                              |
| -------------------- | --------------------------------- |
| `npm run dev`        | Servidor em modo desenvolvimento  |
| `npm run build`      | Compila TypeScript                |
| `npm start`          | Executa build de produção         |
| `npm run prisma:migrate` | Cria/aplica migrations        |
| `npm run prisma:studio`  | Abre o Prisma Studio          |
| `npm run db:seed`    | Popula o banco com exemplos       |
| `npm run lint`       | ESLint                            |
| `npm run format`     | Prettier                          |
