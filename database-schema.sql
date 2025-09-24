-- Charity Relief Program Database Schema
-- Run this SQL in your Supabase SQL editor to create the required tables

-- Table for storing relief applications
CREATE TABLE relief_applications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100),
    last_name VARCHAR(100) NOT NULL,
    id_number VARCHAR(50) NOT NULL UNIQUE,
    displaced_place TEXT NOT NULL,
    situation TEXT NOT NULL,
    documents JSONB, -- Store document file paths/URLs
    ip_address INET,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table for tracking IP submissions to prevent duplicates
CREATE TABLE ip_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    ip_address INET NOT NULL UNIQUE,
    submission_count INTEGER DEFAULT 1,
    last_submission TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table for admin settings
CREATE TABLE admin_settings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    setting_name VARCHAR(100) NOT NULL UNIQUE,
    max_submissions INTEGER,
    allow_multiple BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default admin settings
INSERT INTO admin_settings (setting_name, max_submissions, allow_multiple) VALUES 
('submission_limit', 1000, FALSE),
('multiple_submissions', FALSE, FALSE);

-- Create indexes for better performance
CREATE INDEX idx_relief_applications_id_number ON relief_applications(id_number);
CREATE INDEX idx_relief_applications_submitted_at ON relief_applications(submitted_at);
CREATE INDEX idx_ip_submissions_ip_address ON ip_submissions(ip_address);
CREATE INDEX idx_admin_settings_setting_name ON admin_settings(setting_name);

-- Row Level Security (RLS) policies
ALTER TABLE relief_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE ip_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;

-- Policy to allow public read/write for applications (you may want to restrict this in production)
CREATE POLICY "Allow public insert on relief_applications" ON relief_applications
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select on relief_applications" ON relief_applications
    FOR SELECT USING (true);

-- Policy for IP tracking
CREATE POLICY "Allow public access to ip_submissions" ON ip_submissions
    FOR ALL USING (true);

-- Policy for admin settings (you may want to restrict this to admin users)
CREATE POLICY "Allow public read on admin_settings" ON admin_settings
    FOR SELECT USING (true);

CREATE POLICY "Allow public update on admin_settings" ON admin_settings
    FOR UPDATE USING (true);

-- Function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_relief_applications_updated_at 
    BEFORE UPDATE ON relief_applications 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ip_submissions_updated_at 
    BEFORE UPDATE ON ip_submissions 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_settings_updated_at 
    BEFORE UPDATE ON admin_settings 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
