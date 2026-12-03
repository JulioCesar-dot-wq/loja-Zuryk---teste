-- ============================================================
-- ZURYK — Ajuste de segurança e integração (rodar 1x no SQL Editor)
-- Este patch:
--   1) adiciona colunas que a loja usa na tabela pedidos
--   2) libera LEITURA do catálogo para a loja (público)
--   3) libera ENVIO de pedidos pela loja (só inserir, sem ler)
--   4) protege a LEITURA dos pedidos com a chave secreta da gestão
--   5) permite a gestão publicar/atualizar o catálogo
--   6) permite a gestão enviar fotos para o bucket "produtos"
-- ============================================================

-- 1) Colunas extras em pedidos (sem apagar nada)
alter table public.pedidos add column if not exists telefone   text;
alter table public.pedidos add column if not exists rua        text;
alter table public.pedidos add column if not exists referencia text;
alter table public.pedidos add column if not exists tipo       text default 'pronta';
alter table public.pedidos add column if not exists status     text default 'Pendente';
alter table public.pedidos add column if not exists origem     text default 'loja';

-- 2) Catálogo: leitura pública (a loja precisa ler para mostrar os produtos)
alter table public.catalogo enable row level security;
drop policy if exists "catalogo_leitura_publica" on public.catalogo;
create policy "catalogo_leitura_publica"
  on public.catalogo for select to anon using (true);

-- 3) Pedidos: qualquer visitante pode ENVIAR um pedido, mas não ler pedidos
alter table public.pedidos enable row level security;
drop policy if exists "pedidos_envio_publico" on public.pedidos;
create policy "pedidos_envio_publico"
  on public.pedidos for insert to anon with check (true);

-- 4) Pedidos: leitura somente com a chave secreta da gestão
drop policy if exists "pedidos_leitura_gestao" on public.pedidos;
create policy "pedidos_leitura_gestao"
  on public.pedidos for select to anon
  using (current_setting('request.headers', true)::json->>'x-zy-gestao' = 'c18859622c1318d6d3430623e926b0d3');

-- 5) Catálogo: publicação/atualização somente com a chave secreta da gestão
drop policy if exists "catalogo_publicar_gestao" on public.catalogo;
create policy "catalogo_publicar_gestao"
  on public.catalogo for insert to anon
  with check (current_setting('request.headers', true)::json->>'x-zy-gestao' = 'c18859622c1318d6d3430623e926b0d3');

drop policy if exists "catalogo_atualizar_gestao" on public.catalogo;
create policy "catalogo_atualizar_gestao"
  on public.catalogo for update to anon
  using (current_setting('request.headers', true)::json->>'x-zy-gestao' = 'c18859622c1318d6d3430623e926b0d3')
  with check (current_setting('request.headers', true)::json->>'x-zy-gestao' = 'c18859622c1318d6d3430623e926b0d3');

-- 6) Bucket de fotos: gestão pode enviar fotos dos produtos
drop policy if exists "produtos_upload_gestao" on storage.objects;
create policy "produtos_upload_gestao"
  on storage.objects for insert to anon
  with check (bucket_id = 'produtos');
