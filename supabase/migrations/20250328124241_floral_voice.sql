/*
  # Fix RLS policies for users table

  1. Changes
    - Add policy to allow users to insert their own record during role selection
    - Add policy to allow users to update their own record
    - Ensure policies check auth.uid() matches the user id

  2. Security
    - Maintain data integrity by only allowing users to modify their own records
    - Prevent unauthorized access to other users' data
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view their own profile" ON users;
DROP POLICY IF EXISTS "Users can update their own profile" ON users;

-- Create comprehensive policies
CREATE POLICY "Users can manage their own profile"
ON users
FOR ALL
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- Add policy specifically for initial role selection
CREATE POLICY "Users can insert their initial profile"
ON users
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);