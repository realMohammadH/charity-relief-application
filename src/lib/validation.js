// Form validation utilities for the charity relief application

export const validationRules = {
  // Name validation - Arabic and English names
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\u0600-\u06FF\s]+$/, // Arabic and English letters only
    message: 'Name must contain only letters and spaces (2-50 characters)'
  },

  // ID number validation - flexible format for different countries
  idNumber: {
    required: true,
    minLength: 8,
    maxLength: 20,
    pattern: /^[0-9A-Za-z]+$/, // Alphanumeric
    message: 'ID number must be 8-20 alphanumeric characters'
  },

  // Displaced place validation
  displacedPlace: {
    required: true,
    minLength: 2,
    maxLength: 200,
    message: 'Please specify the place you were displaced from (2-200 characters)'
  },

  // Situation description validation
  situation: {
    required: true,
    minLength: 10,
    maxLength: 1000,
    message: 'Please describe your situation (10-1000 characters)'
  }
}

export const validateField = (fieldName, value, customRules = {}) => {
  const rules = { ...validationRules[fieldName], ...customRules }
  const errors = []

  if (!value || value.trim() === '') {
    if (rules.required) {
      errors.push(`${fieldName} is required`)
    }
    return errors
  }

  const trimmedValue = value.trim()

  // Length validation
  if (rules.minLength && trimmedValue.length < rules.minLength) {
    errors.push(`${fieldName} must be at least ${rules.minLength} characters`)
  }

  if (rules.maxLength && trimmedValue.length > rules.maxLength) {
    errors.push(`${fieldName} must be no more than ${rules.maxLength} characters`)
  }

  // Pattern validation
  if (rules.pattern && !rules.pattern.test(trimmedValue)) {
    errors.push(rules.message || `${fieldName} format is invalid`)
  }

  return errors
}

export const validateForm = (formData) => {
  const errors = {}

  // Validate first name
  const firstNameErrors = validateField('name', formData.firstName)
  if (firstNameErrors.length > 0) {
    errors.firstName = firstNameErrors
  }

  // Validate middle name (optional but if provided, must be valid)
  if (formData.middleName && formData.middleName.trim()) {
    const middleNameErrors = validateField('name', formData.middleName, { required: false })
    if (middleNameErrors.length > 0) {
      errors.middleName = middleNameErrors
    }
  }

  // Validate last name
  const lastNameErrors = validateField('name', formData.lastName)
  if (lastNameErrors.length > 0) {
    errors.lastName = lastNameErrors
  }

  // Validate ID number
  const idNumberErrors = validateField('idNumber', formData.idNumber)
  if (idNumberErrors.length > 0) {
    errors.idNumber = idNumberErrors
  }

  // Validate displaced place
  const displacedPlaceErrors = validateField('displacedPlace', formData.displacedPlace)
  if (displacedPlaceErrors.length > 0) {
    errors.displacedPlace = displacedPlaceErrors
  }

  // Validate situation
  const situationErrors = validateField('situation', formData.situation)
  if (situationErrors.length > 0) {
    errors.situation = situationErrors
  }

  // Validate documents (at least one document should be uploaded)
  if (!formData.documents || formData.documents.length === 0) {
    errors.documents = ['At least one supporting document is required']
  } else {
    // Validate file types and sizes
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
    const maxSize = 5 * 1024 * 1024 // 5MB
    const documentErrors = []

    formData.documents.forEach((file, index) => {
      if (!allowedTypes.includes(file.type)) {
        documentErrors.push(`File ${index + 1}: Only JPEG, PNG, and PDF files are allowed`)
      }
      if (file.size > maxSize) {
        documentErrors.push(`File ${index + 1}: File size must be less than 5MB`)
      }
    })

    if (documentErrors.length > 0) {
      errors.documents = documentErrors
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const formatErrorMessages = (errors) => {
  const messages = []
  
  Object.entries(errors).forEach(([field, fieldErrors]) => {
    if (Array.isArray(fieldErrors)) {
      fieldErrors.forEach(error => messages.push(error))
    } else {
      messages.push(fieldErrors)
    }
  })
  
  return messages
}

// Utility function to clean and format form data
export const sanitizeFormData = (formData) => {
  return {
    firstName: formData.firstName?.trim() || '',
    middleName: formData.middleName?.trim() || '',
    lastName: formData.lastName?.trim() || '',
    idNumber: formData.idNumber?.trim() || '',
    displacedPlace: formData.displacedPlace?.trim() || '',
    situation: formData.situation?.trim() || '',
    documents: formData.documents || []
  }
}
