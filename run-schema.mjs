import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';
import fs from 'fs';

// Load the local Vercel env vars we just pulled
dotenv.config({ path: '.env.local' });

const dbUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (!dbUrl) {
  console.error("No DATABASE_URL found in .env.local. Did you connect the database on Vercel?");
  process.exit(1);
}

const sql = neon(dbUrl);

async function run() {
  console.log('Connecting to database...');

  try {
    console.log('Creating uuid extension...');
    await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

    console.log('Creating users table...');
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        email text UNIQUE NOT NULL,
        password_hash text NOT NULL,
        created_at timestamptz DEFAULT now()
      )
    `;

    console.log('Creating resumes table...');
    await sql`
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
      )
    `;

    console.log('Creating indexes...');
    await sql`CREATE INDEX IF NOT EXISTS resumes_user_id_idx ON resumes(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS resumes_share_slug_idx ON resumes(share_slug)`;

    console.log('✅ ALL TABLES CREATED SUCCESSFULLY!');
  } catch (err) {
    console.error('❌ Error executing schema:', err);
  }
}

run();
