import { createClient } from '@supabase/supabase-js'

// These would be your actual Supabase credentials
// For demo purposes, using placeholder values
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database table names
export const TABLES = {
  APPLICATIONS: 'relief_applications',
  IP_TRACKING: 'ip_submissions',
  ADMIN_SETTINGS: 'admin_settings'
}

// Admin functions
export const adminService = {
  // Get current submission limit
  async getSubmissionLimit() {
    const { data, error } = await supabase
      .from(TABLES.ADMIN_SETTINGS)
      .select('max_submissions')
      .eq('setting_name', 'submission_limit')
      .single()
    
    if (error) {
      console.error('Error fetching submission limit:', error)
      return 1000 // Default limit
    }
    
    return data?.max_submissions || 1000
  },

  // Update submission limit
  async updateSubmissionLimit(newLimit) {
    const { error } = await supabase
      .from(TABLES.ADMIN_SETTINGS)
      .upsert({
        setting_name: 'submission_limit',
        max_submissions: newLimit,
        updated_at: new Date().toISOString()
      })
    
    if (error) {
      console.error('Error updating submission limit:', error)
      return false
    }
    
    return true
  },

  // Get current submission count
  async getCurrentSubmissionCount() {
    const { count, error } = await supabase
      .from(TABLES.APPLICATIONS)
      .select('*', { count: 'exact', head: true })
    
    if (error) {
      console.error('Error fetching submission count:', error)
      return 0
    }
    
    return count || 0
  },

  // Check if admin allows multiple submissions
  async getAllowMultipleSubmissions() {
    const { data, error } = await supabase
      .from(TABLES.ADMIN_SETTINGS)
      .select('allow_multiple')
      .eq('setting_name', 'multiple_submissions')
      .single()
    
    if (error) {
      console.error('Error fetching multiple submission setting:', error)
      return false
    }
    
    return data?.allow_multiple || false
  },

  // Toggle multiple submissions permission
  async toggleMultipleSubmissions(allow) {
    const { error } = await supabase
      .from(TABLES.ADMIN_SETTINGS)
      .upsert({
        setting_name: 'multiple_submissions',
        allow_multiple: allow,
        updated_at: new Date().toISOString()
      })
    
    if (error) {
      console.error('Error updating multiple submission setting:', error)
      return false
    }
    
    return true
  }
}

// Application submission functions
export const applicationService = {
  // Check if IP has already submitted
  async checkIPSubmission(ipAddress) {
    return await submissionTracker.checkSubmissionStatus(ipAddress)
  },

  // Submit new application
  async submitApplication(applicationData, ipAddress) {
    try {
      // Check current submission count vs limit
      const currentCount = await adminService.getCurrentSubmissionCount()
      const maxSubmissions = await adminService.getSubmissionLimit()
      
      if (currentCount >= maxSubmissions) {
        return {
          success: false,
          error: 'CAPACITY_REACHED',
          message: 'The relief program has reached its capacity. Please try again in our next round.'
        }
      }

      // Check IP submission status
      const allowMultiple = await adminService.getAllowMultipleSubmissions()
      const ipStatus = await applicationService.checkIPSubmission(ipAddress)
      
      if (ipStatus.hasSubmitted && !allowMultiple) {
        return {
          success: false,
          error: 'ALREADY_SUBMITTED',
          message: 'This device has already submitted an application.'
        }
      }

      // Insert application
      const { data: appData, error: appError } = await supabase
        .from(TABLES.APPLICATIONS)
        .insert([{
          ...applicationData,
          ip_address: ipAddress,
          submitted_at: new Date().toISOString()
        }])
        .select()
        .single()

      if (appError) {
        console.error('Error submitting application:', appError)
        return {
          success: false,
          error: 'SUBMISSION_ERROR',
          message: 'Failed to submit application. Please try again.'
        }
      }

      // Update IP tracking with enhanced data
      const trackingSuccess = await submissionTracker.recordSubmission(ipAddress, {
        application_id: appData.id
      })

      if (!trackingSuccess) {
        console.warn('Failed to record submission tracking')
      }

      return {
        success: true,
        data: appData,
        message: 'Application submitted successfully!'
      }

    } catch (error) {
      console.error('Unexpected error during submission:', error)
      return {
        success: false,
        error: 'UNEXPECTED_ERROR',
        message: 'An unexpected error occurred. Please try again.'
      }
    }
  },

  // Get all applications (admin only)
  async getAllApplications() {
    const { data, error } = await supabase
      .from(TABLES.APPLICATIONS)
      .select('*')
      .order('submitted_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching applications:', error)
      return []
    }
    
    return data || []
  }
}

// Import enhanced IP tracking
import { getClientIP, submissionTracker } from './ipTracking'

// Re-export for backward compatibility
export { getClientIP }
