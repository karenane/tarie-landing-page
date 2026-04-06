/*
  # Create Waitlist and Volunteer Signup Tables

  ## New Tables
  
  ### waitlist
  - `id` (uuid, primary key) - Unique identifier for each waitlist entry
  - `email` (text, unique, not null) - User email address
  - `created_at` (timestamptz) - Timestamp when entry was created
  - `ip_address` (text) - IP address of the user for tracking duplicates
  - `user_agent` (text) - Browser user agent string
  
  ### volunteers
  - `id` (uuid, primary key) - Unique identifier for each volunteer entry
  - `name` (text, not null) - Volunteer's full name
  - `email` (text, unique, not null) - Volunteer email address
  - `phone` (text) - Phone number
  - `state` (text) - State of residence
  - `local_government` (text) - Local government area
  - `skills` (text) - Skills or areas of interest
  - `message` (text) - Additional message or motivation
  - `created_at` (timestamptz) - Timestamp when entry was created
  
  ## Security
  
  Both tables have Row Level Security (RLS) enabled with the following policies:
  - Public can insert their own entries (for signup forms)
  - No public read access (admin-only via service role)
  - No update or delete access (data integrity)
  
  ## Notes
  
  - Email addresses are unique to prevent duplicate signups
  - All timestamps default to current time
  - IP tracking helps identify duplicate submissions
  - Service role key required for admin data access
*/

-- Create waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  ip_address text,
  user_agent text,
  CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Create volunteers table
CREATE TABLE IF NOT EXISTS volunteers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text,
  state text,
  local_government text,
  skills text,
  message text,
  created_at timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Enable Row Level Security
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;

-- Waitlist policies: Allow anyone to insert, no public read/update/delete
CREATE POLICY "Anyone can join waitlist"
  ON waitlist FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "No public read access to waitlist"
  ON waitlist FOR SELECT
  TO anon, authenticated
  USING (false);

-- Volunteers policies: Allow anyone to signup, no public read/update/delete
CREATE POLICY "Anyone can signup as volunteer"
  ON volunteers FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "No public read access to volunteers"
  ON volunteers FOR SELECT
  TO anon, authenticated
  USING (false);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS waitlist_email_idx ON waitlist(email);
CREATE INDEX IF NOT EXISTS waitlist_created_at_idx ON waitlist(created_at DESC);
CREATE INDEX IF NOT EXISTS volunteers_email_idx ON volunteers(email);
CREATE INDEX IF NOT EXISTS volunteers_created_at_idx ON volunteers(created_at DESC);
