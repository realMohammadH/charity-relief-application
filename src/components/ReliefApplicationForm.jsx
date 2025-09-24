import React, { useState, useRef } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Label } from './ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Alert, AlertDescription } from './ui/alert'
import { Upload, FileText, X, Loader2, CheckCircle, AlertCircle, User, IdCard, MapPin, FileUp } from 'lucide-react'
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
        <Alert className="mb-6 sm:mb-8 alert-success animate-bounce-gentle">
          <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" />
          <AlertDescription className="text-sm sm:text-base">
            <strong>Success!</strong> Your application has been submitted successfully! We will review your application and contact you soon.
          </AlertDescription>
        </Alert>
      )
    }

    if (submitStatus === 'capacity_reached') {
      return (
        <Alert className="mb-6 sm:mb-8 alert-warning">
          <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5" />
          <AlertDescription className="text-sm sm:text-base">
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
        <Alert className="mb-6 sm:mb-8 alert-info">
          <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5" />
          <AlertDescription className="text-sm sm:text-base">
            <strong>Application Already Submitted</strong><br />
            Our records show that an application has already been submitted from this device. 
            If you believe this is an error, please contact our support team.
          </AlertDescription>
        </Alert>
      )
    }

    if (submitStatus === 'error') {
      return (
        <Alert className="mb-6 sm:mb-8 alert-error">
          <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5" />
          <AlertDescription className="text-sm sm:text-base">
            There was an error submitting your application. Please check your information and try again.
          </AlertDescription>
        </Alert>
      )
    }

    return null
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="card-charity shadow-charity">
        <CardHeader className="text-center pb-6 sm:pb-8">
          <CardTitle className="text-2xl sm:text-3xl font-bold text-charity-green-700 mb-2">
            Relief Program Application
          </CardTitle>
          <CardDescription className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Please fill out all required fields to apply for our charity relief program. 
            All information will be kept confidential and secure.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="px-4 sm:px-6 lg:px-8">
          {renderStatusAlert()}
          
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            {/* Personal Information Section */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center space-x-2 pb-2 border-b border-gray-200">
                <User className="h-5 w-5 text-charity-green-600" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Personal Information</h3>
              </div>

              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="form-label text-sm sm:text-base">
                    First Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className={`form-input ${errors.firstName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                    placeholder="Enter first name"
                    disabled={isSubmitting}
                  />
                  {errors.firstName && (
                    <p className="text-xs sm:text-sm text-red-600 mt-1">{errors.firstName[0]}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="middleName" className="form-label text-sm sm:text-base">
                    Middle Name
                  </Label>
                  <Input
                    id="middleName"
                    type="text"
                    value={formData.middleName}
                    onChange={(e) => handleInputChange('middleName', e.target.value)}
                    className={`form-input ${errors.middleName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                    placeholder="Enter middle name"
                    disabled={isSubmitting}
                  />
                  {errors.middleName && (
                    <p className="text-xs sm:text-sm text-red-600 mt-1">{errors.middleName[0]}</p>
                  )}
                </div>

                <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                  <Label htmlFor="lastName" className="form-label text-sm sm:text-base">
                    Last Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={`form-input ${errors.lastName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                    placeholder="Enter last name"
                    disabled={isSubmitting}
                  />
                  {errors.lastName && (
                    <p className="text-xs sm:text-sm text-red-600 mt-1">{errors.lastName[0]}</p>
                  )}
                </div>
              </div>

              {/* ID Number */}
              <div className="space-y-2">
                <Label htmlFor="idNumber" className="form-label text-sm sm:text-base flex items-center space-x-2">
                  <IdCard className="h-4 w-4 text-charity-green-600" />
                  <span>ID Number <span className="text-red-500">*</span></span>
                </Label>
                <Input
                  id="idNumber"
                  type="text"
                  value={formData.idNumber}
                  onChange={(e) => handleInputChange('idNumber', e.target.value)}
                  className={`form-input ${errors.idNumber ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  placeholder="Enter your government-issued ID number"
                  disabled={isSubmitting}
                />
                {errors.idNumber && (
                  <p className="text-xs sm:text-sm text-red-600 mt-1">{errors.idNumber[0]}</p>
                )}
              </div>
            </div>

            {/* Location Information Section */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center space-x-2 pb-2 border-b border-gray-200">
                <MapPin className="h-5 w-5 text-charity-green-600" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Location Information</h3>
              </div>

              {/* Displaced Place */}
              <div className="space-y-2">
                <Label htmlFor="displacedPlace" className="form-label text-sm sm:text-base">
                  Displaced From <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="displacedPlace"
                  type="text"
                  value={formData.displacedPlace}
                  onChange={(e) => handleInputChange('displacedPlace', e.target.value)}
                  className={`form-input ${errors.displacedPlace ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  placeholder="Enter the place you were displaced from"
                  disabled={isSubmitting}
                />
                {errors.displacedPlace && (
                  <p className="text-xs sm:text-sm text-red-600 mt-1">{errors.displacedPlace[0]}</p>
                )}
              </div>

              {/* Situation */}
              <div className="space-y-2">
                <Label htmlFor="situation" className="form-label text-sm sm:text-base">
                  Current Situation <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="situation"
                  value={formData.situation}
                  onChange={(e) => handleInputChange('situation', e.target.value)}
                  className={`form-textarea min-h-[120px] ${errors.situation ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  placeholder="Please describe your current situation and why you need assistance. Be as detailed as possible to help us understand your needs."
                  disabled={isSubmitting}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.situation && (
                    <p className="text-xs sm:text-sm text-red-600">{errors.situation[0]}</p>
                  )}
                  <p className="text-xs text-gray-500 ml-auto">
                    {formData.situation.length}/1000 characters
                  </p>
                </div>
              </div>
            </div>

            {/* Documents Section */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center space-x-2 pb-2 border-b border-gray-200">
                <FileUp className="h-5 w-5 text-charity-green-600" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Supporting Documents</h3>
              </div>

              <div className="space-y-2">
                <Label className="form-label text-sm sm:text-base">
                  Upload Documents <span className="text-red-500">*</span>
                </Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 sm:p-8 text-center hover:border-charity-green-400 transition-colors duration-200">
                  <Upload className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-gray-400 mb-4" />
                  <div className="space-y-2 sm:space-y-3">
                    <p className="text-sm sm:text-base text-gray-600 font-medium">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500">
                      PDF, PNG, JPG up to 5MB each (maximum 5 files)
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isSubmitting}
                      className="mt-3 sm:mt-4"
                    >
                      Choose Files
                    </Button>
                  </div>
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
                  <div className="space-y-2 sm:space-y-3 mt-4">
                    <p className="text-sm font-medium text-gray-700">Uploaded Files:</p>
                    {formData.documents.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg border">
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm sm:text-base text-gray-700 truncate">{file.name}</p>
                            <p className="text-xs sm:text-sm text-gray-500">{formatFileSize(file.size)}</p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeDocument(index)}
                          disabled={isSubmitting}
                          className="flex-shrink-0 ml-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                
                {errors.documents && (
                  <p className="text-xs sm:text-sm text-red-600 mt-2">{errors.documents[0]}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 sm:pt-8">
              <Button
                type="submit"
                className="w-full btn-charity-primary h-12 sm:h-14 text-base sm:text-lg font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  'Submit Application'
                )}
              </Button>
              <p className="text-xs sm:text-sm text-gray-500 text-center mt-3">
                By submitting this form, you agree to our terms and conditions and privacy policy.
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default ReliefApplicationForm
