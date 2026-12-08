# Forge Gym — Interface Web

Aplicação front-end desenvolvida em React para o **Forge Gym**, plataforma de gestão de academias. O sistema oferece área pública para apresentação de planos e status da unidade, além de um painel administrativo completo para gestão de alunos, matrículas, planos e horários de funcionamento.

## 🔗 Demonstração ao Vivo
- **Aplicação:** https://academia-interface.vercel.app
- **API:** https://forge-gym-api-wprn.onrender.com
- **E-mail de teste:** `demo@forgegym.com`
- **Senha de teste:** `Demo@1234`

## ✨ Principais Funcionalidades
- **Área Pública e Autenticação:** exibição de planos disponíveis, acompanhamento do status da academia em tempo real, cadastro e login de usuários com rotas protegidas.
- **Dashboard Administrativo:** visão geral com métricas de crescimento, últimas matrículas realizadas e indicador de ocupação em tempo real.
- **Gestão de Matrículas e Planos:** criação e edição de planos, cálculo automático de vencimento de matrículas (`date-fns`), além de suporte a upgrade e downgrade de planos.
- **Configurações Operacionais:** controle de horários regulares e cadastro de horários especiais de funcionamento.
- **Validação e Experiência do Usuário:** formulários validados com `React Hook Form` + `Yup`, máscaras de CPF e formatação monetária.

## 🧱 Stack Tecnológica
- **Core:** React 19, Vite, JavaScript
- **Estilização & Ícones:** Styled-Components, FontAwesome
- **Roteamento & HTTP:** React Router DOM, Axios
- **Formulários, Datas & Feedback:** React Hook Form, Yup, date-fns, React Toastify
- **Qualidade de Código:** ESLint, Prettier

## ⚙️ Como Rodar Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/diogoguilherme-dev/academia-interface.git](https://github.com/diogoguilherme-dev/academia-interface.git)
   cd academia-interface
   ```

2. **Instale as dependências:**
   ```bash
   yarn install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto a partir do `.env.example` e informe a URL da API:
   ```bash
   cp .env.example .env
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   yarn dev
   ```

## 📝 Convenções do Projeto
- Padronização e formatação configuradas com **ESLint** e **Prettier**.
- Histórico de commits seguindo **Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`).