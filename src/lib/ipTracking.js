// IP tracking and submission limit utilities
import { supabase, TABLES } from './supabase'

// Enhanced IP detection with multiple fallback methods
export const getClientIP = async () => {
  const ipSources = [
    'https://api.ipify.org?format=json',
    'https://ipapi.co/json/',
    'https://httpbin.org/ip'
  ]

  for (const source of ipSources) {
    try {
      const response = await fetch(source)
      const data = await response.json()
      
      // Different APIs return IP in different formats
      const ip = data.ip || data.query || data.origin
      if (ip && isValidIP(ip)) {
        return ip
      }
    } catch (error) {
      console.warn(`Failed to get IP from ${source}:`, error)
      continue
    }
  }

  // Fallback: try to get IP from browser fingerprinting
  try {
    const fingerprint = await generateBrowserFingerprint()
    return `fp_${fingerprint}` // Use fingerprint as pseudo-IP
  } catch (error) {
    console.warn('Failed to generate browser fingerprint:', error)
  }

  // Ultimate fallback
  return '127.0.0.1'
}

// Validate IP address format
const isValidIP = (ip) => {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
  const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/
  return ipv4Regex.test(ip) || ipv6Regex.test(ip)
}

// Generate browser fingerprint as backup identification
const generateBrowserFingerprint = async () => {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  ctx.textBaseline = 'top'
  ctx.font = '14px Arial'
  ctx.fillText('Browser fingerprint', 2, 2)
  
  const fingerprint = {
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    screen: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    canvas: canvas.toDataURL(),
    webgl: getWebGLFingerprint()
  }

  // Create hash from fingerprint
  const fingerprintString = JSON.stringify(fingerprint)
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(fingerprintString))
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 16)
}

// Get WebGL fingerprint
const getWebGLFingerprint = () => {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) return 'no-webgl'
    
    return {
      vendor: gl.getParameter(gl.VENDOR),
      renderer: gl.getParameter(gl.RENDERER),
      version: gl.getParameter(gl.VERSION)
    }
  } catch (error) {
    return 'webgl-error'
  }
}

// Enhanced submission tracking with device fingerprinting
export const submissionTracker = {
  // Check if device/IP has submitted before
  async checkSubmissionStatus(identifier) {
    try {
      // Check both IP and browser fingerprint
      const { data: ipData, error: ipError } = await supabase
        .from(TABLES.IP_TRACKING)
        .select('*')
        .eq('ip_address', identifier)
        .single()

      if (ipError && ipError.code !== 'PGRST116') {
        console.error('Error checking IP submission:', ipError)
      }

      // Also check browser fingerprint if available
      let fingerprintData = null
      if (identifier.startsWith('fp_')) {
        const { data: fpData, error: fpError } = await supabase
          .from(TABLES.IP_TRACKING)
          .select('*')
          .eq('browser_fingerprint', identifier)
          .single()

        if (fpError && fpError.code !== 'PGRST116') {
          console.error('Error checking fingerprint submission:', fpError)
        } else {
          fingerprintData = fpData
        }
      }

      const hasSubmitted = (ipData && ipData.submission_count > 0) || 
                          (fingerprintData && fingerprintData.submission_count > 0)

      return {
        hasSubmitted,
        ipData,
        fingerprintData,
        lastSubmission: ipData?.last_submission || fingerprintData?.last_submission,
        submissionCount: Math.max(
          ipData?.submission_count || 0,
          fingerprintData?.submission_count || 0
        )
      }
    } catch (error) {
      console.error('Error checking submission status:', error)
      return {
        hasSubmitted: false,
        ipData: null,
        fingerprintData: null,
        lastSubmission: null,
        submissionCount: 0
      }
    }
  },

  // Record new submission
  async recordSubmission(ipAddress, additionalData = {}) {
    try {
      const browserFingerprint = await generateBrowserFingerprint()
      
      // Get current status
      const status = await this.checkSubmissionStatus(ipAddress)
      
      // Update or insert IP tracking record
      const { error } = await supabase
        .from(TABLES.IP_TRACKING)
        .upsert({
          ip_address: ipAddress,
          browser_fingerprint: browserFingerprint,
          submission_count: (status.submissionCount || 0) + 1,
          last_submission: new Date().toISOString(),
          user_agent: navigator.userAgent,
          screen_resolution: `${screen.width}x${screen.height}`,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          ...additionalData
        })

      if (error) {
        console.error('Error recording submission:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error recording submission:', error)
      return false
    }
  },

  // Get submission statistics
  async getSubmissionStats() {
    try {
      const { data, error } = await supabase
        .from(TABLES.IP_TRACKING)
        .select('ip_address, submission_count, last_submission')
        .order('last_submission', { ascending: false })

      if (error) {
        console.error('Error fetching submission stats:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error fetching submission stats:', error)
      return []
    }
  }
}

// Rate limiting utilities
export const rateLimiter = {
  // Check if too many attempts from same IP in short time
  async checkRateLimit(ipAddress, windowMinutes = 15, maxAttempts = 3) {
    try {
      const windowStart = new Date(Date.now() - windowMinutes * 60 * 1000).toISOString()
      
      const { data, error } = await supabase
        .from(TABLES.IP_TRACKING)
        .select('submission_count, last_submission')
        .eq('ip_address', ipAddress)
        .gte('last_submission', windowStart)

      if (error && error.code !== 'PGRST116') {
        console.error('Error checking rate limit:', error)
        return { allowed: true, remainingAttempts: maxAttempts }
      }

      const attempts = data?.length || 0
      return {
        allowed: attempts < maxAttempts,
        remainingAttempts: Math.max(0, maxAttempts - attempts),
        resetTime: new Date(Date.now() + windowMinutes * 60 * 1000)
      }
    } catch (error) {
      console.error('Error checking rate limit:', error)
      return { allowed: true, remainingAttempts: maxAttempts }
    }
  }
}

// Geolocation utilities (optional, for analytics)
export const geoLocation = {
  async getLocationInfo(ipAddress) {
    try {
      const response = await fetch(`https://ipapi.co/${ipAddress}/json/`)
      const data = await response.json()
      
      return {
        country: data.country_name,
        countryCode: data.country_code,
        region: data.region,
        city: data.city,
        latitude: data.latitude,
        longitude: data.longitude,
        timezone: data.timezone
      }
    } catch (error) {
      console.warn('Could not get location info:', error)
      return null
    }
  }
}
