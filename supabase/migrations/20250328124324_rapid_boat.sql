/*
  # Fix RLS policies for users table

  1. Changes
    - Drop existing policies that might conflict
    - Create a new policy for initial user creation
    - Create a policy for users to manage their own profile
    - Add explicit policy for role selection

  2. Security
    - Ensure users can only modify their own records
    - Allow initial user creation during signup/role selection
    - Maintain data integrity and security
*/

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can manage their own profile" ON users;
DROP POLICY IF EXISTS "Users can insert their initial profile" ON users;

-- Create new policies with proper permissions
CREATE POLICY "Enable insert for authenticated users"
ON users
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = id AND
  role IN ('jobseeker', 'employer')
);

CREATE POLICY "Enable update for users based on id"
ON users
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

CREATE POLICY "Enable read access for users based on id"
ON users
FOR SELECT
TO authenticated
USING (auth.uid() = id);