<div align="center">

# 🔐 Sistema Full-Stack de Login

### Sistema de autenticação moderno e responsivo com backend SQLite

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

[🚀 Demo](#-demo) • [✨ Features](#-features) • [🛠️ Tecnologias](#️-tecnologias) • [📦 Instalação](#-instalação) • [📖 Documentação](#-documentação)

</div>

---

## 📖 Sobre o Projeto

Sistema de login full-stack desenvolvido com foco em **simplicidade**, **segurança** e **design moderno**. Utiliza SQLite como banco de dados, eliminando a necessidade de configurações externas complexas.

### 🎯 Objetivo

Fornecer uma solução completa de autenticação que pode ser facilmente integrada em qualquer projeto, com:
- ✅ Backend robusto e escalável
- ✅ Interface moderna e responsiva
- ✅ Zero configuração de banco de dados
- ✅ Código limpo e bem documentado

---

## ✨ Features

### 🎨 Frontend
- ✨ **Design Glassmorphism** com efeitos de blur e transparência
- 📱 **100% Responsivo** - Mobile, Tablet e Desktop
- 🎭 **Animações Suaves** com transições CSS
- 🔄 **Loading Screen** animado
- 🎨 **Paleta de Cores Moderna** (Azul gradient)
- 🔐 **Validação de Formulários** em tempo real
- 🌐 **Botões de Login Social** (Facebook, Google, GitHub, LinkedIn)

### 🔧 Backend
- 🔒 **Autenticação Segura** com bcrypt (hash de senhas)
- 💾 **SQLite Database** (zero configuração)
- 🔄 **Prisma ORM** para queries type-safe
- 🌐 **CORS Habilitado** para requisições cross-origin
- ⚡ **Express.js** - Framework minimalista e rápido
- 📝 **Validação de Dados** no servidor
- 🎯 **API RESTful** com endpoints claros

---

## 🛠️ Tecnologias

### Frontend
| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| HTML5 | - | Estrutura semântica |
| CSS3 | - | Estilos modernos com Flexbox |
| JavaScript | ES6+ | Lógica e interações |
| Bootstrap Icons | 1.11.3 | Ícones vetoriais |
| Google Fonts | - | Tipografia Montserrat |

### Backend
| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| Node.js | 18+ | Runtime JavaScript |
| Express | 4.18.2 | Framework web |
| Prisma | 5.22.0 | ORM moderno |
| SQLite | 3 | Banco de dados |
| bcryptjs | 2.4.3 | Hash de senhas |
| CORS | 2.8.5 | Cross-Origin Resource Sharing |
| dotenv | 16.3.1 | Variáveis de ambiente |

---

## 📦 Instalação

### Pré-requisitos

- [Node.js](https://nodejs.org/) versão 16 ou superior
- npm (vem com Node.js)

### 🚀 Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/sistema-login.git
cd sistema-login
```

2. **Instale as dependências do backend**
```bash
cd backend
npm install
```

3. **Configure o Prisma**
```bash
npm run prisma:generate
npm run prisma:push
```

4. **Crie um usuário de teste**
```bash
npm run create:user
```

Credenciais criadas:
- 📧 **Email:** `teste@email.com`
- 🔑 **Senha:** `senha123`

5. **Inicie o servidor**
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

6. **Abra o frontend**

Abra o arquivo `index.html` no navegador ou use um servidor local:

```bash
# Opção 1: Python
python -m http.server 8000

# Opção 2: Node.js
npx http-server
```

---

## 🎮 Como Usar

1. **Acesse a página de login** (`index.html`)
2. **Aguarde o loading** (2 segundos)
3. **Digite as credenciais:**
   - Email: `teste@email.com`
   - Senha: `senha123`
4. **Clique em "Entrar"**
5. **Sucesso!** Você será redirecionado para `page.html`

---

## 📁 Estrutura do Projeto

```
sistema-login/
├── 📂 backend/
│   ├── 📂 prisma/
│   │   ├── schema.prisma      # Schema do banco de dados
│   │   └── dev.db             # Banco SQLite (gerado)
│   ├── .env                   # Variáveis de ambiente
│   ├── .gitignore             # Arquivos ignorados
│   ├── package.json           # Dependências do backend
│   ├── server.js              # Servidor Express
│   └── createTestUser.js      # Script para criar usuário
│
├── 📂 assets/
│   ├── 📂 css/
│   │   ├── style.css          # Estilos da página de login
│   │   ├── page.css           # Estilos da página de sucesso
│   │   └── loading.css        # Estilos do loading
│   ├── 📂 js/
│   │   ├── login.js           # Lógica de autenticação
│   │   └── loading.js         # Animação de loading
│   ├── 📂 img/
│   │   └── ...                # Imagens do projeto
│   └── page.html              # Página de sucesso
│
├── index.html                 # Página principal de login
├── README.md                  # Documentação
├── QUICK_START.md             # Guia rápido
└── LICENSE                    # Licença MIT
```

---

## 🔐 Endpoints da API

### Base URL
```
http://localhost:3000
```

### 📍 Rotas Disponíveis

#### `GET /`
Verifica se o backend está funcionando

**Response:**
```json
{
  "message": "✅ Backend funcionando com SQLite!"
}
```

---

#### `POST /api/register`
Registra um novo usuário

**Request Body:**
```json
{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Response (201):**
```json
{
  "message": "Usuário criado com sucesso!",
  "userId": 1
}
```

**Response (400):**
```json
{
  "error": "Usuário já existe"
}
```

---

#### `POST /api/login`
Autentica um usuário

**Request Body:**
```json
{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Response (200):**
```json
{
  "message": "Login realizado com sucesso!",
  "userId": 1,
  "email": "usuario@email.com"
}
```

**Response (401):**
```json
{
  "error": "Credenciais inválidas"
}
```

---

## 🎨 Design System

### 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Azul Primário | `#4890f3` | Botões, links, ícones |
| Azul Escuro | `#2563eb` | Hover states, gradientes |
| Azul Navy | `#1e3a8a` | Textos principais |
| Branco | `#ffffff` | Backgrounds, textos em botões |
| Transparente | `rgba(255,255,255,0.4)` | Glassmorphism |

### 🔤 Tipografia

- **Fonte:** Montserrat (Google Fonts)
- **Pesos:** 300, 400, 500, 600, 700, 800

### 📐 Breakpoints Responsivos

| Dispositivo | Largura | Comportamento |
|-------------|---------|---------------|
| Mobile Pequeno | ≤ 375px | Layout compacto |
| Mobile Médio | 376px - 480px | Formulário centralizado |
| Mobile Grande | 481px - 768px | Espaçamentos ajustados |
| Tablet | 769px - 1024px | Imagem escondida |
| Desktop | 1025px - 1200px | Layout completo |
| Desktop Grande | > 1200px | Layout otimizado |

---

## 🔧 Scripts Disponíveis

### Backend

```bash
npm start              # Inicia o servidor
npm run dev            # Modo desenvolvimento (com nodemon)
npm run prisma:generate # Gera Prisma Client
npm run prisma:push    # Sincroniza banco de dados
npm run create:user    # Cria usuário de teste
```

---

## 🧪 Testes

### Teste Manual de Responsividade

1. Abra `index.html` no navegador
2. Abra DevTools (F12)
3. Ative o modo responsivo (Ctrl+Shift+M)
4. Teste nos seguintes tamanhos:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1920px)

### Teste de Login

1. Inicie o backend: `npm start`
2. Abra `index.html`
3. Use credenciais: `teste@email.com` / `senha123`
4. Verifique redirecionamento para `page.html`

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga os passos:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👤 Autor

**João Ryan**

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Nome](https://linkedin.com/in/seu-perfil)

---

## 🙏 Agradecimentos

- [Bootstrap Icons](https://icons.getbootstrap.com/) pelos ícones
- [Google Fonts](https://fonts.google.com/) pela tipografia Montserrat
- [Prisma](https://www.prisma.io/) pelo ORM incrível
- Comunidade open source ❤️

---

<div align="center">

### ⭐ Se este projeto te ajudou, deixe uma estrela!

**Feito com ❤️ e ☕**

</div>
