/*
  # Create password_hashes table

  1. New Tables
    - `password_hashes`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `hash_value` (text, the SHA-256 hash)
      - `created_at` (timestamp with timezone)

  2. Security
    - Enable RLS on `password_hashes` table
    - Add policy for authenticated users to read their own hashes
    - Add policy for authenticated users to insert their own hashes
    - Add policy for authenticated users to delete their own hashes

  3. Indexes
    - Index on user_id for faster queries
    - Index on created_at for sorting
*/

CREATE TABLE IF NOT EXISTS password_hashes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  hash_value text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_password_hashes_user_id ON password_hashes(user_id);
CREATE INDEX IF NOT EXISTS idx_password_hashes_created_at ON password_hashes(created_at DESC);

ALTER TABLE password_hashes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own hashes"
  ON password_hashes
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own hashes"
  ON password_hashes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own hashes"
  ON password_hashes
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
