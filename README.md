# Desafio DevClub - Agendamento de Serviços

Esta é uma aplicação full-stack de agendamento de serviços, contendo uma Área do Cliente para realizar agendamentos e uma Área Administrativa para gerenciar os pedidos.

## Tecnologias Utilizadas

- **Frontend & Backend:** Next.js 15 (App Router)
- **Linguagem:** JavaScript
- **Banco de Dados:** SQLite
- **ORM:** Prisma v7 com LibSQL Adapter
- **Estilização:** Vanilla CSS (com uso de variáveis CSS, responsividade e estética Glassmorphism)

## Ferramentas de IA Utilizadas

Durante o desenvolvimento, utilizei a inteligência artificial do **Google Gemini (Antigravity IDE)** para:
- Planejar a arquitetura do projeto e o modelo de banco de dados.
- Agilizar a criação do código base em Next.js e configuração do Prisma.
- Escrever este README e os textos da interface.
- Implementar as regras de negócio de validação de horário no backend (garantindo que horários ocupados não fiquem disponíveis).

## Como Executar o Projeto Localmente

1. **Pré-requisitos:** Certifique-se de ter o Node.js instalado (versão 20.19 ou superior).
2. **Instalar dependências:**
   ```bash
   npm install
   ```
3. **Configurar Banco de Dados:**
   A aplicação utiliza SQLite, que é um banco de dados local baseado em arquivo. O arquivo do banco (`dev.db`) será criado automaticamente, mas as tabelas precisam ser geradas.
   Execute as migrações do Prisma:
   ```bash
   npx prisma migrate dev
   ```
4. **Rodar a aplicação:**
   ```bash
   npm run dev
   ```
   Acesse a aplicação em [http://localhost:3000](http://localhost:3000)

## Credenciais de Acesso

Neste desafio, como o foco era na simplicidade e na estrutura da aplicação, não foi implementado um sistema de autenticação por senha para a Área Administrativa.
Você pode acessar o painel de admin diretamente pela URL `/admin` ou clicando no link "Área Admin" na página inicial.

## Decisões Técnicas Adotadas

1. **Next.js com App Router:** Escolhido por permitir criar o frontend e a API no mesmo projeto, facilitando o deploy e a manutenção. Utilizei JavaScript conforme os requisitos solicitados de usar JS puro para lógica.
2. **Vanilla CSS (Glassmorphism):** Para atender ao requisito de não utilizar Tailwind e ainda assim entregar uma interface rica e moderna, optei por Vanilla CSS com o tema *Glassmorphism* (fundo desfocado, bordas translúcidas), que é bonito e elegante.
3. **SQLite + Prisma:** Uma solução robusta para persistência de dados que dispensa a necessidade de configurar servidores de banco de dados externos para avaliação local do projeto. Com a atualização para o Prisma 7, foi adotado o uso do adapter do `libsql` que provê ótima compatibilidade e estabilidade em ambientes locais e Edge.
4. **Validação e UX:** O formulário previne agendamentos no passado, desabilita a escolha de horários enquanto as opções carregam do backend, e remove da lista de opções os horários já marcados no dia, garantindo integridade e boa experiência ao usuário.
