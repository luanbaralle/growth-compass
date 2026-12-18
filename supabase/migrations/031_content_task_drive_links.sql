-- Produção de conteúdo: links do Google Drive (direção criativa e arte finalizada)

alter table public.content_tasks
  add column if not exists briefing_creative_direction_url text;

alter table public.content_tasks
  add column if not exists briefing_final_art_url text;
