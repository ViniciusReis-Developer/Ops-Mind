# 🚀 OpsMind — Sistema de Gestão de Chamados (Full Stack)

O **OpsMind** é um sistema completo de gestão de chamados (ticketing system), desenvolvido com foco em simular um ambiente real de operação de TI.

---

# 🧠 Objetivo

Construir um sistema completo utilizando:

* Backend estruturado (API REST)
* Frontend integrado
* Banco de dados relacional
* Autenticação e regras de negócio

---

# 🏗️ Tecnologias Utilizadas

## 🔧 Backend

* FastAPI
* SQLAlchemy
* PostgreSQL
* JWT (autenticação)
* Pydantic

## 🎨 Frontend

* React + TypeScript
* TailwindCSS
* Axios

---

# 📂 Estrutura do Projeto

```bash
ops-mind/
│
├── backend/
│   ├── app/
│   │   ├── core/        # Segurança (JWT, hash)
│   │   ├── db/          # Conexão com banco
│   │   ├── models/      # Models SQLAlchemy
│   │   ├── routers/     # Rotas da API
│   │   ├── schemas/     # Schemas (Pydantic)
│   │   └── main.py      # Inicialização da API
│   │
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── api/         # Configuração do Axios
│   │   ├── assets/
│   │   ├── components/  # Layout e UI
│   │   ├── contexts/    # Context API (Auth)
│   │   ├── pages/       # Páginas do sistema
│   │   ├── routes/      # Rotas protegidas
│   │   ├── services/    # Integração com API
│   │   ├── types/       # Tipagens TS
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── index.html
│   └── package.json
│
├── docs/                # Prints do sistema
└── README.md
```

---

# ⚙️ Funcionalidades

## 🔐 Autenticação

* Login com JWT
* Rotas protegidas
* Controle por perfil

---

## 👥 Usuários

* Criar, listar, atualizar e deletar
* Associação com equipe

---

## 🏢 Equipes

* Criar equipe
* Editar nome e descrição
* Excluir com validação

🔒 Regra:

> Não é possível excluir equipes com chamados vinculados

---

## 🗂️ Categorias

* CRUD completo

---

## 🎫 Chamados

* Criar chamado
* Atualizar status
* Atribuir responsável
* Deletar chamado

---

## 💬 Comentários

* Adicionar comentários por ticket

---

## 📜 Histórico

* Registro de alterações (audit log)

---

## 📊 Dashboard

* Métricas:

  * Total de chamados
  * Por status
  * Críticos

---

# 👤 Perfis de Usuário

* **Admin** → controle total
* **Analyst** → gerencia chamados
* **Requester** → abre chamados

---

# 🧪 Como Rodar

## Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# 🌐 Acesso

* API Docs: http://localhost:8000/docs
* Frontend: http://localhost:5173

---

# 🔥 Aprendizados

Durante o desenvolvimento:

* Diferença entre model x banco
* Tratamento de erros HTTP (404, 401, 422)
* Estruturação de API real
* Integração frontend/backend
* Regras de negócio e validações

---

# 🚀 Diferenciais

* Projeto completo (não é CRUD simples)
* Arquitetura próxima de ambiente corporativo
* Controle de acesso por perfil
* Validações reais de integridade
* Uso de tecnologias modernas

---

# 🎯 Próximos Passos

* Deploy (Render / Railway)
* Alembic (migrations)
* Melhorias de UI/UX
* Exibir nome da equipe ao invés de ID

---

# 💼 Autor

**Vinícius Reis**
Estudante de Engenharia da Computação

---

# ⭐ Conclusão

O OpsMind é um sistema full stack completo, com regras reais, validações e integração entre múltiplas camadas, demonstrando capacidade prática de desenvolvimento profissional.

---

🔥 Projeto desenvolvido com foco em entrada no mercado de tecnologia.
