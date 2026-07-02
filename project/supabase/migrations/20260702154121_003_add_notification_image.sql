/*
# Add image_url to notifications table

This migration adds an image_url column to the notifications table to support rich media notifications.

## Changes
- Add `image_url` column (text, nullable) to notifications table
*/

ALTER TABLE notifications ADD COLUMN IF NOT EXISTS image_url text;

-- Update existing notifications to have null image_url
UPDATE notifications SET image_url = NULL WHERE image_url IS NULL;