# Configuração do Supabase

1. No painel do Supabase, abra **SQL Editor**, crie uma consulta, cole o conteúdo de `supabase-setup.sql` e execute.
2. Em **Authentication → URL Configuration**, configure a URL do site. Em desenvolvimento local, use `http://localhost:8000` como Site URL e adicione `http://localhost:8000/**` nas Redirect URLs.
3. Sirva os arquivos por HTTP (não abra `index.html` como `file://`). Na pasta do projeto, rode `python -m http.server 8000` e acesse `http://localhost:8000/auth.html`.
4. Crie sua conta pelo formulário. Depois, no painel, abra **Table Editor → profiles**, localize seu e-mail e altere `approved` para `true`.
5. Para aprovar outras pessoas, altere a coluna `approved` da linha correspondente. Contas pendentes não conseguem ler nem gravar lançamentos ou categorias.

O arquivo `supabase-config.js` contém somente a chave publishable, que é pública. Nunca coloque a senha do banco nem uma chave `secret`/`service_role` nos arquivos do site.
