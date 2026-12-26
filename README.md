# Meus Gastos

Aplicação web simples para registrar e acompanhar receitas e despesas pessoais. O projeto é composto por páginas HTML, CSS e JavaScript, sem etapa de compilação. A autenticação e os dados são armazenados no [Supabase](https://supabase.com/).

## O que tem no repositório

- `auth.html`: entrar ou solicitar uma conta.
- `lancamentos.html`: criar, editar, excluir e filtrar lançamentos; também permite importar e exportar CSV.
- `dashboard.html`: resumo financeiro por mês, com totais, distribuição por categoria, evolução mensal e lançamentos recentes.
- `configuracoes.html`: gerenciar categorias de receitas e despesas.
- `index.html`: redireciona para a página de acesso.
- `supabase-config.js`: URL do projeto Supabase e chave publicável usada pelo navegador.
- `supabase-client.js`: inicialização comum do cliente e verificação de sessão e aprovação.
- `supabase-setup.sql`: tabelas, gatilho de perfil e políticas de segurança do banco.
- `SUPABASE_SETUP.md`: instruções resumidas de configuração do Supabase.

## Requisitos

- Uma conta e um projeto no Supabase.
- Python 3 para servir os arquivos localmente (ou outro servidor HTTP estático).
- Conexão com a internet para carregar a biblioteca Supabase JS pelo jsDelivr e acessar o Supabase.

## Configurar o Supabase

1. No painel do Supabase, abra **SQL Editor**, cole o conteúdo de `supabase-setup.sql` e execute. Isso cria `profiles`, `categories` e `transactions`, além das políticas de acesso.
2. Em **Authentication → URL Configuration**, durante o desenvolvimento local, defina `http://localhost:8000` como **Site URL** e adicione `http://localhost:8000/**` às **Redirect URLs**.
3. Confira em `supabase-config.js` se `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` correspondem ao seu projeto. A chave publishable é destinada ao navegador. Não coloque nesse arquivo uma chave `secret`/`service_role` nem a senha do banco.

## Rodar localmente

Na pasta do projeto, inicie um servidor HTTP:

```bash
python -m http.server 8000
```

Abra <http://localhost:8000/>. Também é possível acessar diretamente <http://localhost:8000/auth.html>. Não abra os HTML com `file://`, pois a aplicação depende de requisições web.

## Primeiro acesso e aprovação

1. Na tela de acesso, escolha **Solicitar acesso**, informe e-mail e senha e envie o formulário.
2. Se a confirmação de e-mail estiver habilitada no Supabase, confirme o endereço recebido.
3. No painel Supabase, abra **Table Editor → profiles**, encontre o perfil pelo e-mail e altere `approved` para `true`.
4. Entre novamente na aplicação. Contas ainda não aprovadas não podem acessar os lançamentos ou categorias.

Cada usuário aprovado acessa apenas seus próprios lançamentos e categorias, conforme as políticas de Row Level Security configuradas pelo SQL.

## Uso básico

- Em **Lançamentos**, escolha receita ou despesa e preencha descrição, valor, categoria e data. Os registros podem ser editados, removidos e filtrados.
- Use **Configurações** para adicionar ou remover categorias de receitas e despesas.
- Em **Dashboard**, selecione um mês para consultar os totais e gráficos daquele período.
- Use a opção de CSV em **Lançamentos** para exportar dados ou importar um arquivo compatível.
- Use **Sair** no menu para encerrar a sessão.

## Segurança e dados

O banco usa Row Level Security (RLS) para restringir os dados ao usuário autenticado e aprovado. Mantenha as políticas do `supabase-setup.sql` habilitadas. A chave publicável aparece no código do navegador por projeto; credenciais administrativas e chaves secretas devem permanecer fora do repositório.

Os lançamentos e categorias ficam no Supabase, então o uso requer conexão com o serviço. O arquivo `.gitignore` exclui arquivos `.env` e outros arquivos locais de configuração.
