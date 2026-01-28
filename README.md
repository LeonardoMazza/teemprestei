# 🏴‍☠️ README – One Piece TCG Loan Manager

```markdown
# 🏴‍☠️ One Piece TCG Loan Manager

Bem-vindo ao **One Piece TCG Loan Manager**!  
Um aplicativo web para gerenciar cartas de TCG emprestadas, inspirado no mundo de **One Piece**.  
Aqui você consegue controlar quais cartas estão “em alto-mar”, para quem foram emprestadas e quando devem retornar, tudo de forma temática e divertida.

---

## ⚓ Tecnologias

**Frontend**
- React + TypeScript
- Tailwind CSS
- Axios
- Context API (estado global)
- Mobile-first

**Backend**
- PHP 8+ com Laravel
- API REST
- MySQL / PostgreSQL

**Extras**
- Toasts para feedback de ações
- Status de empréstimos: ACTIVE, OVERDUE, RETURNED
- Design system inspirado em One Piece TCG (cores, botões, cards)

---

## 🧭 Funcionalidades

### Dashboard (Mapa do Tesouro)
- Total de empréstimos ativos
- Cartas navegando (emprestadas)
- Visual rápido dos “tesouros” em circulação

### Cartas (Cofre)
- Cadastrar novas cartas
- Editar informações
- Excluir cartas (respeitando regras de empréstimos ativos)

### Pessoas (Tripulação)
- Cadastrar pessoas (quem pode receber cartas)
- Editar ou remover
- Visualizar contato

### Empréstimos (Recompensas)
- Criar novos empréstimos
- Marcar devoluções
- Filtros por status e pessoa
- Indicação de cartas atrasadas (OVERDUE)
- Empty states temáticos com CTA

### Feedback e UX
- Loading animado “🌊 Navegando pelos mares…”
- Toasts de sucesso e erro
- Confirmação antes de deletar ou marcar devolução
- Mobile-first e responsivo

---

## 🏗 Estrutura do Projeto

```
src/
├── api/
│   └── axios.ts
├── context/
│   ├── AppContext.tsx
│   └── AppProvider.tsx
├── services/
│   ├── cardService.ts
│   ├── personService.ts
│   └── loanService.ts
├── pages/
│   ├── Dashboard.tsx
│   ├── Cards.tsx
│   ├── People.tsx
│   └── Loans.tsx
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   ├── forms/
│   │   ├── CardForm.tsx
│   │   ├── PersonForm.tsx
│   │   └── LoanForm.tsx
│   └── lists/
│       └── LoanItem.tsx
├── routes/
│   └── AppRoutes.tsx
├── types/
│   ├── Card.ts
│   ├── Person.ts
│   └── Loan.ts
└── App.tsx
```

---

## 🔗 Rotas

| Rota             | Tela                 | Ícone/Label |
|-----------------|-------------------|-------------|
| `/`             | Dashboard           | 🧭 Mapa     |
| `/cartas`       | Cartas              | 🃏 Cartas   |
| `/tripulacao`   | Pessoas             | ☠️ Tripulação |
| `/emprestimos`  | Empréstimos         | 💰 Recompensas |

---

## 🎨 Design System (Tema One Piece TCG)

- Paleta inspirada em mar, piratas e recompensas
- Botões grandes, cards arredondados
- Status visual:
  - **ACTIVE** → cartas navegando normalmente
  - **OVERDUE** → atraso, cor amber
  - **RETURNED** → missão concluída, cor neutra
- Tipografia clara e legível
- Feedback visual para ações (toasts, loading, empty states)

---

## ⚙️ Configuração / Setup

### Backend (Laravel)
1. Clone o repositório e entre na pasta backend:
   ```bash
   cd backend
   ```
2. Instale dependências:
   ```bash
   composer install
   ```
3. Configure `.env`:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=onepiece_tcg
   DB_USERNAME=root
   DB_PASSWORD=
   ```
4. Rode migrations e seeders:
   ```bash
   php artisan migrate --seed
   ```
5. Inicie o servidor:
   ```bash
   php artisan serve
   ```

### Frontend (React + TS + Tailwind)
1. Entre na pasta frontend:
   ```bash
   cd frontend
   ```
2. Instale dependências:
   ```bash
   npm install
   ```
3. Configure `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   ```
4. Inicie o projeto:
   ```bash
   npm run dev
   ```
5. Abra `http://localhost:5173` no navegador.

---

## 🧭 Próximos Passos / Evoluções

- Autenticação (Login, JWT)
- Upload de imagens das cartas
- Histórico detalhado por tripulante
- Exportação de relatórios (PDF / Excel)
- Notificações e alertas de devolução atrasada
- PWA (modo offline)

---

## ⚓ Contribuição

1. Fork o repositório
2. Crie sua branch: `git checkout -b minha-feature`
3. Faça commits claros: `git commit -m "Feature: ..."`
4. Push: `git push origin minha-feature`
5. Abra pull request

---

## 📝 Licença

MIT License — Use, modifique e compartilhe com respeito ao tema original.

---

## 🌊 Observações Finais

Mantenha a tripulação unida, cuide das cartas e não deixe nenhuma “em alto-mar” por muito tempo!  
Este app é inspirado em One Piece TCG, mas **sem usar assets oficiais**.
```

