-- Distingue les contenus de La Remise et de La Roulotte.
-- Les lignes existantes sont rattachées à La Remise par défaut.
alter table public.categories add column if not exists logement text not null default 'laremise' check (logement in ('laremise','laroulotte'));
alter table public.settings add column if not exists logement text not null default 'laremise' check (logement in ('laremise','laroulotte'));
alter table public.settings drop constraint if exists settings_key_key;
alter table public.settings add constraint settings_logement_key_key unique (logement, key);
create index if not exists categories_logement_idx on public.categories(logement);
