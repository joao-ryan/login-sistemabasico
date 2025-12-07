# 🚀 Guia Rápido - Sistema de Login (SQLite)

## Como Rodar

### 1️⃣ Iniciar Backend
```bash
cd backend
npm start
```

Aguarde ver:
```
🚀 Servidor rodando na porta 3000
📡 API disponível em http://localhost:3000
💾 Usando SQLite (dev.db)
```

### 2️⃣ Abrir Frontend
Abra `index.html` no navegador

### 3️⃣ Fazer Login
- **Email:** `teste@email.com`
- **Senha:** `senha123`

---

## ✅ Tudo Pronto!

O backend está configurado com:
- ✅ SQLite (sem necessidade de MongoDB)
- ✅ Usuário de teste criado
- ✅ Servidor rodando na porta 3000

---

## 🔧 Scripts Úteis

```bash
npm start              # Inicia o servidor
npm run create:user    # Cria novo usuário de teste
```

---

## 📝 Endpoints da API

- `POST /api/register` - Registrar novo usuário
- `POST /api/login` - Fazer login
- `GET /` - Testar se o backend está funcionando
