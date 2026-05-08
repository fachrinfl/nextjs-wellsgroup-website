-- Reserved second database for the Next app's own future needs (forms, etc.).
-- Strapi uses POSTGRES_DB from the env (created automatically by the entrypoint).
-- Tweak / remove if you don't want a separate app DB.
CREATE DATABASE wellsgroup_app;
GRANT ALL PRIVILEGES ON DATABASE wellsgroup_app TO wellsgroup;
