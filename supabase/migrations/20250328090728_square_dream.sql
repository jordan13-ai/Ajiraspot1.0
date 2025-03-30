/*
  # Add interview reminders

  1. Changes
    - Add reminder preferences to job_applications table
    - Add reminder_sent flag to track sent notifications
    - Add interview_location and interview_type fields
    - Add interview_notes for additional details

  2. Security
    - Enable RLS on existing policies
*/

ALTER TABLE job_applications
ADD COLUMN interview_type text CHECK (interview_type IN ('in-person', 'video', 'phone')) DEFAULT 'video',
ADD COLUMN interview_location text,
ADD COLUMN interview_notes text,
ADD COLUMN reminder_enabled boolean DEFAULT true,
ADD COLUMN reminder_sent boolean DEFAULT false,
ADD COLUMN reminder_time interval DEFAULT '24 hours'::interval;