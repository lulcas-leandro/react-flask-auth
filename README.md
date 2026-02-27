# React Auth

Sistema de autenticação full-stack com Flask e React, utilizando JWT para gerenciamento de sessões.

## Tecnologias

**Backend**
- Flask 3.0
- Flask-JWT-Extended
- Flask-SQLAlchemy
- Flask-Bcrypt
- SQLite

**Frontend**
- React 18
- React Router DOM
- Vite
- CSS moderno com variáveis

## Funcionalidades

- Cadastro de usuários com validação
- Login com autenticação JWT
- Proteção de rotas autenticadas
- Perfil de usuário
- Design responsivo com split-screen layout
- Tratamento de erros e estados de loading

## Instalação

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
flask db upgrade
python run.py
```

O servidor estará rodando em `http://127.0.0.1:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

## Estrutura do Projeto

```
react_auth/
├── backend/
│   ├── app/
│   │   ├── auth/          # Blueprint de autenticação
│   │   ├── models/        # Modelos do banco de dados
│   │   ├── config.py      # Configurações
│   │   └── extensions.py  # Extensões Flask
│   ├── migrations/        # Migrações do banco
│   └── run.py            # Entry point
│
└── frontend/
    ├── src/
    │   ├── pages/        # Componentes de página
    │   ├── App.jsx       # Componente principal
    │   └── App.css       # Estilos globais
    └── index.html
```

## API Endpoints

**POST** `/auth/register` - Cadastro de novo usuário
```json
{
  "username": "usuario",
  "email": "email@exemplo.com",
  "password": "senha123"
}
```

**POST** `/auth/login` - Login de usuário
```json
{
  "email": "email@exemplo.com",
  "password": "senha123"
}
```

**GET** `/auth/profile` - Perfil do usuário autenticado (requer token JWT)

## Configuração

Crie um arquivo `.env` na pasta `backend/` com as seguintes variáveis:

```
SECRET_KEY=sua_chave_secreta_aqui
JWT_SECRET_KEY=sua_chave_jwt_aqui
SQLALCHEMY_DATABASE_URI=sqlite:///auth.db
```

## Licença

MIT
