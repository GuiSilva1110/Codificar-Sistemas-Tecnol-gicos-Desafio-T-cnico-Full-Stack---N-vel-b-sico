Sistema de Gestão de Chamados (Help Desk)

Aplicação fullstack para gerenciamento de chamados.



Tecnologias Utilizadas

Backend

* Node.js
* Express
* Prisma ORM
* SQLite

Frontend

* React (Vite)
* TailwindCSS



Estrutura do Projeto

```
chamados-app/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── dev.db
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── server.js
│   └── prisma.config.ts
│
├── frontend/
│   ├── src/
│   └── index.html
```



Como Rodar o Projeto

Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd chamados-app
```



BACKEND

Instalar dependências

```bash
cd backend
npm install
```



Configurar banco de dados (Prisma)

Gerar client:

```bash
npx prisma generate
```

Rodar migrations:

```bash
npx prisma migrate dev --name init
```



 Rodar servidor

```bash
node src/server.js
```

Servidor disponível em:

```
http://localhost:3001
```



FRONTEND

Instalar dependências

```bash
cd ../frontend
npm install
```



Rodar aplicação

```bash
npm run dev
```

Aplicação disponível em:

```
http://localhost:5173
```



Integração

O frontend consome a API local:

```
http://localhost:3001
```



 Funcionalidades

* Criar chamados
* Listar chamados
* Definir prioridade (Baixa, Média, Alta)
* Vincular responsável
* Interface simples e funcional


Testes de API

Exemplo de criação de chamado:

**POST /chamados**

```json
{
  "titulo": "Erro no sistema",
  "descricao": "Tela travando",
  "prioridade": "Alta",
  "status": "Aberto",
  "responsavelId": 1
}
```

Escolha das Tecnologias

A escolha das tecnologias foi baseada em critérios de produtividade, simplicidade e escalabilidade, considerando um cenário real de desenvolvimento de produto.

🔹 Node.js + Express
Permite construção rápida de APIs REST
Grande adoção no mercado
Estrutura simples e flexível
Ideal para aplicações SaaS e microserviços

🔹 Prisma ORM
ORM moderno com tipagem forte
Facilita a comunicação com banco de dados
Reduz erros comuns de SQL
Excelente para produtividade e manutenção

🔹 SQLite
Banco leve e sem necessidade de instalação externa
Ideal para testes técnicos e prototipação
Permite rápida inicialização do projeto

🔹 React + Vite
React pela popularidade e componentização
Vite pela velocidade de build e desenvolvimento
Stack moderna amplamente utilizada no mercado

🔹 TailwindCSS
Estilização rápida e consistente
Evita CSS complexo e repetitivo
Facilita criação de interfaces modernas

Observações

* O banco SQLite é criado automaticamente via Prisma Migrate.
* Não é necessário instalar banco externo.
* Caso necessário, é possível popular dados manualmente via API ou script seed.


Possíveis Melhorias

* Autenticação de usuários
* Dashboard com métricas
* Sistema de SLA
* Notificações
* Deploy em nuvem (Vercel + Render)




