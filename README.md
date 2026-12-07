# ⚽ Bola Cheia (Back-end)

API do sistema **Bola Cheia**, para cadastro e gerenciamento de jogadores de futebol. Faz o cadastro e login de usuários com **JWT**, o **CRUD de jogadores** (salvos em banco SQLite) e a integração com a **API externa TheSportsDB**, usada para buscar times e jogadores reais.

Projeto final da disciplina de Desenvolvimento Web.

> Este repositório é o **back-end**. O front-end está em [projeto-web-frontend](https://github.com/Davi-Lorena/projeto-web-frontend).

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| Node.js + [Express](https://expressjs.com) | Servidor e rotas |
| TypeScript | Tipagem |
| [Prisma](https://www.prisma.io) + SQLite | Banco de dados |
| JWT (jsonwebtoken) + bcrypt | Autenticação e senhas criptografadas |
| Zod | Validação dos dados recebidos |
| [TheSportsDB](https://www.thesportsdb.com) | API externa de futebol |

## Como rodar

Pré-requisito: Node.js 20 ou mais.

```bash
git clone https://github.com/Davi-Lorena/Projeto-Web---Backend.git
cd Projeto-Web---Backend
npm install
cp .env.example .env
```

Abra o `.env` e troque o `JWT_SECRET` por um texto só seu. Depois:

```bash
npx prisma db push
npx prisma generate
npm run dev
```

O servidor sobe em `http://localhost:3001`.

### Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | Caminho do banco SQLite (ex.: `file:./dev.db`) |
| `JWT_SECRET` | Segredo usado para assinar o token JWT |
| `SPORTSDB_API_KEY` | Chave da TheSportsDB (`123` é a chave gratuita) |

## Rotas

Rotas marcadas como protegidas exigem o header `Authorization: Bearer <token>`.

| Método | Rota | Descrição | Protegida |
| --- | --- | --- | --- |
| POST | `/users` | Cadastra usuário | Não |
| POST | `/sessions` | Faz login e devolve o token JWT | Não |
| GET | `/jogadores` | Lista jogadores (filtros: `busca`, `time`, `divisao`) | Sim |
| GET | `/jogadores/times` | Lista os times cadastrados | Sim |
| GET | `/jogadores/:id` | Detalhe de um jogador | Sim |
| POST | `/jogadores` | Cadastra jogador | Sim |
| PUT | `/jogadores/:id` | Atualiza jogador | Sim |
| DELETE | `/jogadores/:id` | Remove jogador | Sim |
| GET | `/externo/times?busca=` | Busca times na TheSportsDB | Sim |
| GET | `/externo/jogadores?busca=` | Busca jogadores na TheSportsDB | Sim |

As chamadas à API externa passam pelo back-end para proteger a chave e tratar erros. As respostas ficam em cache por 10 minutos, e se a API estiver fora do ar a rota responde `503` com uma mensagem para o usuário preencher os dados manualmente.

## Estrutura de pastas

```
src/
├── configs/       # configurações (JWT, TheSportsDB)
├── controllers/   # recebem a requisição e validam com Zod
├── middlewares/   # autenticação e tratamento de erros
├── prisma/        # conexão com o banco
├── routes/        # definição das rotas
├── services/      # regras de negócio e acesso ao banco / API externa
└── utils/         # AppError e cache em memória
```

## Integrantes

| Nome | GitHub | Responsabilidades |
| --- | --- | --- |
| Davi Lorena | [@Davi-Lorena](https://github.com/Davi-Lorena) | Autenticação (cadastro, login, JWT e middleware) |
| Diego Nadur | [@diegonadurcrv-ux](https://github.com/diegonadurcrv-ux) | CRUD de jogadores, filtros e validação |
| Théo Fellipe | [@TheoFellipe](https://github.com/TheoFellipe) | Integração com a API externa, cache e configuração do `.env` |
