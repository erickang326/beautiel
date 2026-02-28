/**
 * 입력 검증 유틸리티
 * Checkout 및 기타 폼에서 사용
 * SSRF 방지를 위한 URL 검증 포함
 */

// 검증 결과 타입
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// Checkout 폼 데이터 타입
export interface CheckoutFormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
}

/**
 * 이메일 검증
 * @returns 에러 메시지 또는 null (유효한 경우)
 */
export const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return 'Email is required';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }

  return null;
};

/**
 * 이름 검증 (이름/성)
 * @param name 검증할 이름
 * @param fieldName 필드명 (에러 메시지용)
 */
export const validateName = (name: string, fieldName: string = 'Name'): string | null => {
  if (!name.trim()) {
    return `${fieldName} is required`;
  }

  if (name.trim().length < 2) {
    return `${fieldName} must be at least 2 characters`;
  }

  if (name.trim().length > 50) {
    return `${fieldName} must be less than 50 characters`;
  }

  // 문자, 공백, 하이픈, 아포스트로피만 허용
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  if (!nameRegex.test(name)) {
    return `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`;
  }

  return null;
};

/**
 * 주소 검증
 */
export const validateAddress = (address: string): string | null => {
  if (!address.trim()) {
    return 'Address is required';
  }

  if (address.trim().length < 5) {
    return 'Please enter a complete address';
  }

  if (address.trim().length > 100) {
    return 'Address must be less than 100 characters';
  }

  return null;
};

/**
 * 도시 검증
 */
export const validateCity = (city: string): string | null => {
  if (!city.trim()) {
    return 'City is required';
  }

  if (city.trim().length < 2) {
    return 'Please enter a valid city name';
  }

  if (city.trim().length > 50) {
    return 'City name must be less than 50 characters';
  }

  return null;
};

/**
 * 우편번호 검증 (국가별)
 */
export const validatePostalCode = (postalCode: string, country: string): string | null => {
  if (!postalCode.trim()) {
    return 'Postal code is required';
  }

  const code = postalCode.trim();

  // Postal code patterns by country code (ISO 2-letter)
  const patterns: Record<string, { regex: RegExp; example: string }> = {
    US: { regex: /^\d{5}(-\d{4})?$/, example: '12345 or 12345-6789' },
    CA: { regex: /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/, example: 'A1A 1A1' },
    GB: { regex: /^[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2}$/, example: 'SW1A 1AA' },
    KR: { regex: /^\d{5}$/, example: '12345' },
    JP: { regex: /^\d{3}-?\d{4}$/, example: '123-4567' },
    AU: { regex: /^\d{4}$/, example: '1234' },
    DE: { regex: /^\d{5}$/, example: '12345' },
    FR: { regex: /^\d{5}$/, example: '75001' },
  };

  const pattern = patterns[country];
  if (pattern && !pattern.regex.test(code)) {
    return `Invalid postal code format (e.g., ${pattern.example})`;
  }

  // 패턴이 없는 국가는 기본 검증만
  if (!pattern && code.length < 3) {
    return 'Please enter a valid postal code';
  }

  return null;
};

/**
 * 전화번호 검증
 */
export const validatePhone = (phone: string): string | null => {
  if (!phone.trim()) {
    return 'Phone number is required';
  }

  // 숫자만 추출
  const digitsOnly = phone.replace(/\D/g, '');

  if (digitsOnly.length < 10) {
    return 'Phone number must be at least 10 digits';
  }

  if (digitsOnly.length > 15) {
    return 'Phone number is too long';
  }

  return null;
};

/**
 * Country code validation (ISO 2-letter codes used by shipping dropdown)
 */
export const validateCountry = (country: string): string | null => {
  if (!country || country.length < 2) {
    return 'Please select a country';
  }
  return null;
};

/**
 * 전체 Checkout 폼 검증
 */
export const validateCheckoutForm = (formData: CheckoutFormData): ValidationResult => {
  const errors: Record<string, string> = {};

  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;

  const firstNameError = validateName(formData.firstName, 'First name');
  if (firstNameError) errors.firstName = firstNameError;

  const lastNameError = validateName(formData.lastName, 'Last name');
  if (lastNameError) errors.lastName = lastNameError;

  const addressError = validateAddress(formData.address);
  if (addressError) errors.address = addressError;

  const cityError = validateCity(formData.city);
  if (cityError) errors.city = cityError;

  const postalCodeError = validatePostalCode(formData.postalCode, formData.country);
  if (postalCodeError) errors.postalCode = postalCodeError;

  const countryError = validateCountry(formData.country);
  if (countryError) errors.country = countryError;

  const phoneError = validatePhone(formData.phone);
  if (phoneError) errors.phone = phoneError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// =============================================================================
// URL Validation Utilities (SSRF Prevention)
// =============================================================================

/**
 * Allowed image domains for dynamic image loading
 * Only these domains are permitted for external image URLs
 */
const ALLOWED_IMAGE_DOMAINS = [
  'firebasestorage.googleapis.com',
  'storage.googleapis.com',
  'lh3.googleusercontent.com',
  'images.unsplash.com',
  'via.placeholder.com',
];

/**
 * Private IP ranges that should never be accessed
 */
const PRIVATE_IP_PATTERNS = [
  /^127\./,                     // Localhost
  /^10\./,                      // Class A private
  /^172\.(1[6-9]|2[0-9]|3[0-1])\./, // Class B private
  /^192\.168\./,                // Class C private
  /^169\.254\./,                // Link-local
  /^0\./,                       // Invalid
  /^localhost$/i,
  /^::1$/,                      // IPv6 localhost
  /^fc00:/,                     // IPv6 private
  /^fe80:/,                     // IPv6 link-local
];

/**
 * Validate URL for safe external resource loading
 * Prevents SSRF attacks by checking domain allowlist
 */
export const validateImageUrl = (url: string): { valid: boolean; error?: string } => {
  if (!url || typeof url !== 'string') {
    return { valid: false, error: 'URL is required' };
  }

  try {
    const parsedUrl = new URL(url);

    // Only allow HTTPS
    if (parsedUrl.protocol !== 'https:') {
      return { valid: false, error: 'Only HTTPS URLs are allowed' };
    }

    // Check against private IP patterns
    const hostname = parsedUrl.hostname.toLowerCase();
    for (const pattern of PRIVATE_IP_PATTERNS) {
      if (pattern.test(hostname)) {
        return { valid: false, error: 'Private IP addresses are not allowed' };
      }
    }

    // Check against allowed domains
    const isAllowedDomain = ALLOWED_IMAGE_DOMAINS.some(domain =>
      hostname === domain || hostname.endsWith(`.${domain}`)
    );

    if (!isAllowedDomain) {
      return { valid: false, error: `Domain ${hostname} is not in the allowlist` };
    }

    return { valid: true };
  } catch {
    return { valid: false, error: 'Invalid URL format' };
  }
};

/**
 * Validate and sanitize URL for safe usage
 * Returns sanitized URL or null if invalid
 */
export const sanitizeImageUrl = (url: string): string | null => {
  const result = validateImageUrl(url);
  if (!result.valid) {
    console.warn(`[URL Validation] Blocked URL: ${result.error}`);
    return null;
  }
  return url;
};

/**
 * Generic URL validation for API endpoints
 * Allows only trusted Google/Firebase APIs
 */
const ALLOWED_API_DOMAINS = [
  'googleapis.com',
  'firebaseio.com',
  'cloudfunctions.net',
  'generativelanguage.googleapis.com',
  'firestore.googleapis.com',
];

export const validateApiUrl = (url: string): { valid: boolean; error?: string } => {
  if (!url || typeof url !== 'string') {
    return { valid: false, error: 'URL is required' };
  }

  try {
    const parsedUrl = new URL(url);

    // Only allow HTTPS
    if (parsedUrl.protocol !== 'https:') {
      return { valid: false, error: 'Only HTTPS URLs are allowed' };
    }

    // Check against private IP patterns
    const hostname = parsedUrl.hostname.toLowerCase();
    for (const pattern of PRIVATE_IP_PATTERNS) {
      if (pattern.test(hostname)) {
        return { valid: false, error: 'Private IP addresses are not allowed' };
      }
    }

    // Check against allowed API domains
    const isAllowedDomain = ALLOWED_API_DOMAINS.some(domain =>
      hostname === domain || hostname.endsWith(`.${domain}`)
    );

    if (!isAllowedDomain) {
      return { valid: false, error: `API domain ${hostname} is not allowed` };
    }

    return { valid: true };
  } catch {
    return { valid: false, error: 'Invalid URL format' };
  }
};

/**
 * Sanitize user input to prevent XSS
 */
export const sanitizeHtml = (input: string): string => {
  if (typeof input !== 'string') return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

/**
 * Validate and sanitize general text input
 */
export const sanitizeTextInput = (input: string, maxLength: number = 1000): string => {
  if (typeof input !== 'string') return '';
  // Remove control characters except newlines
  const cleaned = input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  // Trim and limit length
  return cleaned.trim().substring(0, maxLength);
};
