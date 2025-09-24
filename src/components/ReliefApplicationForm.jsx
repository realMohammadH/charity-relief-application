import React, { useState, useRef } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Label } from './ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Alert, AlertDescription } from './ui/alert'
import { Upload, FileText, X, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { validateForm, sanitizeFormData, formatErrorMessages } from '../lib/validation'
import { applicationService, getClientIP } from '../lib/supabase'
import { toast } from 'react-toastify'

const ReliefApplicationForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    idNumber: '',
    displacedPlace: '',
    situation: '',
    documents: []
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', 'capacity_reached', 'already_submitted'
  const fileInputRef = useRef(null)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null
      }))
    }
  }

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files)
    const newDocuments = [...formData.documents, ...files]
    
    // Limit to 5 files maximum
    if (newDocuments.length > 5) {
      toast.error('Maximum 5 files allowed')
      return
    }

    setFormData(prev => ({
      ...prev,
      documents: newDocuments
    }))

    // Clear document errors
    if (errors.documents) {
      setErrors(prev => ({
        ...prev,
        documents: null
      }))
    }
  }

  const removeDocument = (index) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }))
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Sanitize and validate form data
      const cleanedData = sanitizeFormData(formData)
      const validation = validateForm({ ...cleanedData, documents: formData.documents })

      if (!validation.isValid) {
        setErrors(validation.errors)
        const errorMessages = formatErrorMessages(validation.errors)
        toast.error(`Please fix the following errors: ${errorMessages.join(', ')}`)
        setIsSubmitting(false)
        return
      }

      // Get user's IP address
      const ipAddress = await getClientIP()

      // Prepare application data (in real app, you'd upload files to storage first)
      const applicationData = {
        first_name: cleanedData.firstName,
        middle_name: cleanedData.middleName,
        last_name: cleanedData.lastName,
        id_number: cleanedData.idNumber,
        displaced_place: cleanedData.displacedPlace,
        situation: cleanedData.situation,
        documents: formData.documents.map(file => ({
          name: file.name,
          size: file.size,
          type: file.type
          // In production, you'd upload files and store URLs here
        }))
      }

      // Submit application
      const result = await applicationService.submitApplication(applicationData, ipAddress)

      if (result.success) {
        setSubmitStatus('success')
        toast.success(result.message)
        // Reset form
        setFormData({
          firstName: '',
          middleName: '',
          lastName: '',
          idNumber: '',
          displacedPlace: '',
          situation: '',
          documents: []
        })
        setErrors({})
      } else {
        if (result.error === 'CAPACITY_REACHED') {
          setSubmitStatus('capacity_reached')
        } else if (result.error === 'ALREADY_SUBMITTED') {
          setSubmitStatus('already_submitted')
        } else {
          setSubmitStatus('error')
        }
        toast.error(result.message)
      }

    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
      toast.error('An unexpected error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStatusAlert = () => {
    if (submitStatus === 'success') {
      return (
        <Alert className="mb-6 border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Your application has been submitted successfully! We will review your application and contact you soon.
          </AlertDescription>
        </Alert>
      )
    }

    if (submitStatus === 'capacity_reached') {
      return (
        <Alert className="mb-6 border-orange-200 bg-orange-50">
          <AlertCircle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Program Capacity Reached</strong><br />
            We sincerely appreciate your interest in our relief program. Unfortunately, we have reached our current capacity for applications. 
            Please stay connected with us through our social media channels for updates on future opportunities. 
            Thank you for your understanding.
          </AlertDescription>
        </Alert>
      )
    }

    if (submitStatus === 'already_submitted') {
      return (
        <Alert className="mb-6 border-blue-200 bg-blue-50">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800">
            <strong>Application Already Submitted</strong><br />
            Our records show that an application has already been submitted from this device. 
            If you believe this is an error, please contact our support team.
          </AlertDescription>
        </Alert>
      )
    }

    if (submitStatus === 'error') {
      return (
        <Alert className="mb-6 border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            There was an error submitting your application. Please check your information and try again.
          </AlertDescription>
        </Alert>
      )
    }

    return null
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-green-700">Relief Program Application</CardTitle>
        <CardDescription className="text-gray-600">
          Please fill out all required fields to apply for our charity relief program
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {renderStatusAlert()}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-sm font-medium">
                First Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className={errors.firstName ? 'border-red-500' : ''}
                placeholder="Enter first name"
                disabled={isSubmitting}
              />
              {errors.firstName && (
                <p className="text-sm text-red-600">{errors.firstName[0]}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="middleName" className="text-sm font-medium">
                Middle Name
              </Label>
              <Input
                id="middleName"
                type="text"
                value={formData.middleName}
                onChange={(e) => handleInputChange('middleName', e.target.value)}
                className={errors.middleName ? 'border-red-500' : ''}
                placeholder="Enter middle name"
                disabled={isSubmitting}
              />
              {errors.middleName && (
                <p className="text-sm text-red-600">{errors.middleName[0]}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm font-medium">
                Last Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className={errors.lastName ? 'border-red-500' : ''}
                placeholder="Enter last name"
                disabled={isSubmitting}
              />
              {errors.lastName && (
                <p className="text-sm text-red-600">{errors.lastName[0]}</p>
              )}
            </div>
          </div>

          {/* ID Number */}
          <div className="space-y-2">
            <Label htmlFor="idNumber" className="text-sm font-medium">
              ID Number <span className="text-red-500">*</span>
            </Label>
            <Input
              id="idNumber"
              type="text"
              value={formData.idNumber}
              onChange={(e) => handleInputChange('idNumber', e.target.value)}
              className={errors.idNumber ? 'border-red-500' : ''}
              placeholder="Enter your ID number"
              disabled={isSubmitting}
            />
            {errors.idNumber && (
              <p className="text-sm text-red-600">{errors.idNumber[0]}</p>
            )}
          </div>

          {/* Displaced Place */}
          <div className="space-y-2">
            <Label htmlFor="displacedPlace" className="text-sm font-medium">
              Displaced From <span className="text-red-500">*</span>
            </Label>
            <Input
              id="displacedPlace"
              type="text"
              value={formData.displacedPlace}
              onChange={(e) => handleInputChange('displacedPlace', e.target.value)}
              className={errors.displacedPlace ? 'border-red-500' : ''}
              placeholder="Enter the place you were displaced from"
              disabled={isSubmitting}
            />
            {errors.displacedPlace && (
              <p className="text-sm text-red-600">{errors.displacedPlace[0]}</p>
            )}
          </div>

          {/* Situation */}
          <div className="space-y-2">
            <Label htmlFor="situation" className="text-sm font-medium">
              Current Situation <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="situation"
              value={formData.situation}
              onChange={(e) => handleInputChange('situation', e.target.value)}
              className={errors.situation ? 'border-red-500' : ''}
              placeholder="Please describe your current situation and why you need assistance"
              rows={4}
              disabled={isSubmitting}
            />
            {errors.situation && (
              <p className="text-sm text-red-600">{errors.situation[0]}</p>
            )}
          </div>

          {/* Documents Upload */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              Supporting Documents <span className="text-red-500">*</span>
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-sm text-gray-600 mb-2">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500 mb-4">
                PDF, PNG, JPG up to 5MB each (max 5 files)
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={isSubmitting}
              >
                Choose Files
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
            
            {/* Display uploaded files */}
            {formData.documents.length > 0 && (
              <div className="space-y-2">
                {formData.documents.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-700">{file.name}</span>
                      <span className="text-xs text-gray-500">({formatFileSize(file.size)})</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeDocument(index)}
                      disabled={isSubmitting}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
            
            {errors.documents && (
              <p className="text-sm text-red-600">{errors.documents[0]}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting Application...
              </>
            ) : (
              'Submit Application'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default ReliefApplicationForm
