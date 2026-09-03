// src/utils/validation.js
// Form validation utilities for AI CoLegion registration

/**
 * Validate email address format
 */
export const validateEmail = (value) => {
  if (!value || !value.trim()) return 'Email address is required';
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(value.trim())) return 'Please enter a valid email address';
  return '';
};

/**
 * Validate Indian phone number (10 digits, optionally starting with +91 or 0)
 */
export const validatePhone = (value) => {
  if (!value || !value.trim()) return 'Phone number is required';
  const cleaned = value.replace(/[\s\-().+]/g, '');
  // Strip country code if present
  const digits = cleaned.replace(/^(0|91)/, '');
  if (!/^\d{10}$/.test(digits)) return 'Enter a valid 10-digit Indian phone number';
  return '';
};

/**
 * Validate required text field
 */
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || !value.trim()) return `${fieldName} is required`;
  return '';
};

/**
 * Validate required select field
 */
export const validateSelect = (value, fieldName = 'Please select') => {
  if (!value || value === '') return `${fieldName} an option`;
  return '';
};

/**
 * Validate number within range
 */
export const validateNumberRange = (value, min, max, fieldName = 'Value') => {
  if (!value && value !== 0) return `${fieldName} is required`;
  const num = Number(value);
  if (isNaN(num)) return `${fieldName} must be a number`;
  if (num < min) return `${fieldName} must be at least ${min}`;
  if (num > max) return `${fieldName} must be at most ${max}`;
  return '';
};

/**
 * Run all field validations for the registration form
 */
export const validateRegistrationForm = (formData) => {
  const errors = {};

  errors.fullName = validateRequired(formData.fullName, 'Full name');
  errors.email = validateEmail(formData.email);
  errors.collegeName = validateRequired(formData.collegeName, 'College/Institution name');
  errors.yearOfStudy = validateSelect(formData.yearOfStudy, 'Please select your year');
  errors.branch = validateSelect(formData.branch, 'Please select your branch');
  errors.phone = validatePhone(formData.phone);
  errors.eventSelection = validateSelect(formData.eventSelection, 'Please select an event');
  errors.teamName = ''; // Optional
  errors.teamMembers = ''; // Optional
  errors.requirements = ''; // Optional

  // If team name is provided, team members count should also be provided
  if (formData.teamName && formData.teamName.trim()) {
    if (!formData.teamMembers) {
      errors.teamMembers = 'Please enter the number of team members';
    } else {
      errors.teamMembers = validateNumberRange(formData.teamMembers, 1, 10, 'Team members');
    }
  }

  // Clear empty errors
  Object.keys(errors).forEach((key) => {
    if (!errors[key]) delete errors[key];
  });

  return errors;
};

/**
 * Check if form has any errors
 */
export const hasErrors = (errors) => Object.keys(errors).length > 0;
