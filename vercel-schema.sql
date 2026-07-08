-- FutureCV AI — Vercel Postgres schema
-- Run this in the Vercel Dashboard -> Storage -> Postgres -> Query

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (since we are moving away from Supabase Auth)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Resumes table
CREATE TABLE IF NOT EXISTS resumes (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title text DEFAULT 'My Resume',
  data jsonb NOT NULL DEFAULT '{}',
  score integer DEFAULT 0,
  is_public boolean DEFAULT false,
  share_slug text UNIQUE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Optional: Create indexes for faster queries
CREATE INDEX IF NOT EXISTS resumes_user_id_idx ON resumes(user_id);
CREATE INDEX IF NOT EXISTS resumes_share_slug_idx ON resumes(share_slug);
