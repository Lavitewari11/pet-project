/**
 * Form validation utilities for adoption and contact forms
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s\-+()]{10,15}$/;

export function validateEmail(email) {
  if (!email?.trim()) return 'Email is required';
  if (!EMAIL_REGEX.test(email.trim())) return 'Please enter a valid email address';
  return '';
}

export function validatePhone(phone) {
  if (!phone?.trim()) return 'Phone number is required';
  if (!PHONE_REGEX.test(phone.trim())) return 'Please enter a valid phone number';
  return '';
}

export function validateRequired(value, fieldName) {
  if (!value?.trim()) return `${fieldName} is required`;
  if (value.trim().length < 2) return `${fieldName} must be at least 2 characters`;
  return '';
}

export function validateMinLength(value, min, fieldName) {
  if (!value?.trim()) return `${fieldName} is required`;
  if (value.trim().length < min) return `${fieldName} must be at least ${min} characters`;
  return '';
}

/** Validate full adoption application */
export function validateAdoptionForm(data) {
  const errors = {};

  const fullName = validateRequired(data.fullName, 'Full name');
  if (fullName) errors.fullName = fullName;

  const email = validateEmail(data.email);
  if (email) errors.email = email;

  const phone = validatePhone(data.phone);
  if (phone) errors.phone = phone;

  const address = validateMinLength(data.address, 10, 'Address');
  if (address) errors.address = address;

  const reason = validateMinLength(data.reason, 20, 'Adoption reason');
  if (reason) errors.reason = reason;

  return errors;
}

/** Validate contact form */
export function validateContactForm(data) {
  const errors = {};

  const name = validateRequired(data.name, 'Name');
  if (name) errors.name = name;

  const email = validateEmail(data.email);
  if (email) errors.email = email;

  const subject = validateRequired(data.subject, 'Subject');
  if (subject) errors.subject = subject;

  const message = validateMinLength(data.message, 10, 'Message');
  if (message) errors.message = message;

  return errors;
}
