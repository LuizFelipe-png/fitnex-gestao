# FitNex Gestão — Front-end

Interface web do sistema **FitNex Gestão**, um sistema de gerenciamento de turmas e modalidades de uma academia. Este repositório contém **somente o front-end**; os dados vêm da API REST do projeto [`aula3-api-projeto-final`](https://github.com/LuizFelipe-png/aula3-api-projeto-final) (Node.js + Express + Prisma + PostgreSQL).

Projeto final do Curso Técnico em Desenvolvendo Web Front-End (SENAI).

## Sobre o projeto

A recepção da academia precisa organizar quais turmas existem, em quais dias e horários acontecem, quem é o professor e quantas vagas restam. O FitNex Gestão resolve isso com duas áreas:

- **Área pública:** qualquer pessoa consulta as turmas e as modalidades.
- **Área da recepção (com login):** cadastro, edição e exclusão de turmas e modalidades.

  ## Links

| Projeto | Link |
|---|---|
| Front-end (Vercel) | https://fitnex-gestao.vercel.app/ |
| API (Render) | https://aula3-api-projeto-final.onrender.com |
| Repositório do back-end | https://github.com/LuizFelipe-png/aula3-api-projeto-final/tree/main |

> A API está no plano gratuito do Render: se ficar um tempo sem uso, a primeira requisição pode demorar cerca de 1 minuto para responder.

## Funcionalidades

- **Autenticação:** cadastro de conta, login e logout. A sessão continua depois de atualizar a página (F5).
- **Turmas:**
  - listagem em cards, com aviso de **"Últimas vagas"** quando restam 3 ou menos;
  - busca por nome da turma ou do professor;
  - filtro por modalidade e por dia da semana;
  - página de detalhes da turma;
  - cadastro, edição e exclusão (com confirmação), só para usuário logado.
- **Modalidades:** listagem para todos; cadastro, edição (em modal) e exclusão para usuário logado. Dá para criar uma turma já a partir de uma modalidade.
- **Rotas protegidas:** telas de criar e editar turma redirecionam para `/login` se não houver sessão.
- **Tema claro e escuro**, com a escolha salva no navegador.
- **Feedback ao usuário:** indicador de carregamento e mensagens de erro e sucesso, com o texto vindo da API (400, 401, 404, 409...).

## Tecnologias

| Tecnologia | Uso |
|---|---|
| [Next.js 16](https://nextjs.org) (App Router) | Framework e roteamento |
| [React 19](https://react.dev) | Interface e componentes |
| CSS Modules + CSS global | Estilização e temas |
| `fetch` nativo | Comunicação com a API |
| `localStorage` | Sessão (token) e tema |
| ESLint | Padronização do código |

## Telas (rotas)

| Rota | Tela | Acesso |
|---|---|---|
| `/` | Turmas disponíveis, com busca e filtros | Todos |
| `/turmas/[id]` | Detalhes da turma; Editar e Excluir com login | Todos |
| `/turmas/novo` | Cadastro de turma | Logado |
| `/turmas/[id]/editar` | Edição de turma | Logado |
| `/modalidades` | Lista de modalidades; cadastro, edição e exclusão com login | Todos |
| `/login` | Entrar e criar conta | Todos |

## Arquitetura

O projeto é organizado em camadas, e as páginas nunca falam direto com a API:

```
Páginas (app/)  →  lib/banco.js  →  lib/banco-api.js  →  lib/api.js  →  API (back-end)
```

- **`app/`** — só as páginas (cada pasta é uma rota), mais `layout.js` e `globals.css`.
- **`components/`** — componentes reutilizáveis, um por pasta, com o `.js` e o `.module.css`.
- **`lib/banco.js`** — o "porteiro": as páginas importam sempre daqui (`@/lib/banco`).
- **`lib/banco-api.js`** — uma função por operação (`listarTurmas`, `criarTurma`, `fazerLogin`...), cada uma chamando uma rota da API.
- **`lib/api.js`** — `chamarApi()`: faz o `fetch`, envia o token JWT no header `Authorization` e transforma os erros da API em mensagens para a tela.
- **`lib/sessao.js`** — guarda quem está logado (`entrar`, `sair`, `pegarToken`) e o hook `useSessao()`.

### Estrutura de pastas

```
app/
├── layout.js               # layout geral (cabeçalho + conteúdo)
├── page.js                 # lista de turmas
├── globals.css             # variáveis de cores e temas
├── login/                  # login e cadastro
├── modalidades/            # CRUD de modalidades
└── turmas/
    ├── novo/               # nova turma
    └── [id]/               # detalhe e editar
components/
├── Cabecalho/              # menu, tema e usuário logado
├── CardTurma/              # card de uma turma
├── Carregando/             # indicador de carregamento
├── Filtro/                 # busca, modalidade e dia
├── FormTurma/              # formulário de criar e editar turma
├── ListaTurmas/            # grade de cards
├── Mensagem/               # mensagens de erro e sucesso
└── RotaProtegida/          # exige login para ver o conteúdo
lib/
├── api.js
├── banco.js
├── banco-api.js
└── sessao.js
```

## Integração com o back-end

A API precisa estar no ar para o sistema funcionar. As rotas consumidas são:

| Método | Rota | Uso |
|---|---|---|
| POST | `/usuarios` | Cadastro de conta |
| POST | `/login` | Login (devolve `{ token, nome }`) |
| GET, POST | `/modalidades` | Listar e cadastrar modalidades |
| PUT, DELETE | `/modalidades/:id` | Editar e excluir modalidade |
| GET, POST | `/turmas` | Listar e cadastrar turmas |
| GET, PUT, DELETE | `/turmas/:id` | Buscar, editar e excluir turma |

Os erros chegam como JSON com `mensagem` (ou `erro`) e são exibidos na tela. As rotas que alteram dados exigem o token JWT, que o front envia automaticamente quando há alguém logado.

## Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org) 20 ou superior
- O back-end rodando (veja o repositório [`aula3-api-projeto-final`](https://github.com/LuizFelipe-png/aula3-api-projeto-final))

### Passo a passo

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/LuizFelipe-png/fitnex-gestao.git
   cd fitnex-gestao
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o arquivo `.env.local` na raiz do projeto, com o endereço da API:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:3333
   ```

4. Suba o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra [http://localhost:3000](http://localhost:3000).

> Depois de criar ou alterar o `.env.local`, reinicie o `npm run dev`.

### Acesso de teste

Com o back-end populado (`npm run seed` na API), entre com:

- **E-mail:** `recepcao@fitnex.com`
- **Senha:** `123456`

Também é possível criar uma conta nova na tela de login.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run start` | Roda a versão de produção |
| `npm run lint` | Verifica o código com o ESLint |

## Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Endereço base da API | `http://localhost:3333` |

Na hospedagem (por exemplo, a Vercel), crie essa mesma variável com a URL pública do back-end e faça um novo deploy.

## Autor

**Luiz Felipe Costa Silva Murarolli**
GitHub: [@LuizFelipe-png](https://github.com/LuizFelipe-png)
