create extension if not exists vector;

create table if not exists public.kb_documents (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  title text not null,
  url text,
  content text not null,
  embedding vector(3072) not null,
  created_at timestamptz not null default now()
);

GRANT ALL ON public.kb_documents TO service_role;

ALTER TABLE public.kb_documents ENABLE ROW LEVEL SECURITY;

create index if not exists kb_documents_embedding_idx
  on public.kb_documents using hnsw ((embedding::halfvec(3072)) halfvec_cosine_ops);

create index if not exists kb_documents_source_idx on public.kb_documents (source);

create or replace function public.match_kb_documents(
  query_embedding vector(3072),
  match_count int default 6
)
returns table (id uuid, source text, title text, url text, content text, similarity float)
language sql
stable
security definer
set search_path = public
as $$
  select d.id, d.source, d.title, d.url, d.content,
         1 - (d.embedding::halfvec(3072) <=> query_embedding::halfvec(3072)) as similarity
  from public.kb_documents d
  order by d.embedding::halfvec(3072) <=> query_embedding::halfvec(3072)
  limit match_count;
$$;

revoke all on function public.match_kb_documents(vector, int) from public, anon, authenticated;
grant execute on function public.match_kb_documents(vector, int) to service_role;