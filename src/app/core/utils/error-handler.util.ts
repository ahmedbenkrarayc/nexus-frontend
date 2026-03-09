/**
 * Centralized utility for extracting and mapping backend error messages to user-friendly strings.
 */
export const extractErrorMessage = (err: any): string => {
  const fallback = 'Something went wrong. Please try again later.';
  
  if (!err) return fallback;

  // 1. Connection errors
  if (err.status === 0) {
    return 'Unable to connect to the server. Please check your connection.';
  }

  // 2. Authentication errors (handled globally by interceptors, but fallback here)
  if (err.status === 401) {
    // If the error occurred on a login request, it's invalid credentials
    const isLogin = err.url?.includes('/login') || err.error?.instance?.includes('/login');
    if (isLogin) {
      return 'Invalid username or password.';
    }
    return 'Your session has expired. Please log in again.';
  }
  
  if (err.status === 403) {
    return 'You do not have permission to perform this action.';
  }

  // 3. Backend response body extraction
  const body = err.error;
  
  if (body && typeof body === 'object') {
    // Check for Spring Boot validation field errors array OR custom validationErrors object
    if (body.validationErrors && typeof body.validationErrors === 'object' && !Array.isArray(body.validationErrors)) {
      const msgs = Object.entries(body.validationErrors)
        .map(([field, msg]) => `${field}: ${msg}`)
        .join(' | ');
      if (msgs) return msgs;
    }

    if (Array.isArray(body.errors) && body.errors.length > 0) {
      const msgs = body.errors
        .map((e: any) => {
           const field = e.field ? `${e.field}: ` : '';
           const msg = e.defaultMessage || e.message || '';
           return `${field}${msg}`;
        })
        .filter((msg: string) => msg.length > 0)
        .join(' | ');
        
      if (msgs) return msgs;
    }
    
    // Check for detail or specific message string
    let rawMessage = body.detail || body.message || (err.status === 400 ? body.title : '');

    if (rawMessage && typeof rawMessage === 'string') {
      // 4. Manual mapping of technical backend strings to user-friendly ones
      return mapTechnicalToHuman(rawMessage);
    }
  }

  // 5. Fallback for string bodies
  if (typeof body === 'string' && body.trim() !== '' && !body.includes('<html')) {
    return mapTechnicalToHuman(body);
  }

  return fallback;
};

/**
 * Maps known technical backend error strings to human-readable versions.
 */
const mapTechnicalToHuman = (msg: string): string => {
  const lowercaseMsg = msg.toLowerCase();

  // Role related errors
  if (lowercaseMsg.includes('role(s) not found') || lowercaseMsg.includes('role not found')) {
    return 'The assigned role is invalid or could not be found. Please contact an administrator.';
  }

  // Technical infrastructure / Inter-service errors
  if (lowercaseMsg.includes('auth service failed') || lowercaseMsg.includes('external service') || lowercaseMsg.includes('auth service failed to register user')) {
    return 'Something went wrong. Please try again later.';
  }

  // Constraint violations
  if (lowercaseMsg.includes('duplicate entry') || lowercaseMsg.includes('already exists')) {
    if (lowercaseMsg.includes('email')) return 'A user with this email address already exists.';
    if (lowercaseMsg.includes('username')) return 'This username is already taken.';
    return 'This record already exists in our system.';
  }

  // 404 Generic
  if (lowercaseMsg.includes('not found') && !lowercaseMsg.includes('role')) {
    return 'The requested resource could not be found.';
  }

  // Database / Internal
  if (lowercaseMsg.includes('foreign key constraint') || lowercaseMsg.includes('is still referenced')) {
    return 'This item cannot be deleted as it is linked to other records.';
  }

  // If the message is already somewhat user-friendly (not a Java exception/debug log), return it
  if (msg && !msg.includes('Exception') && !msg.includes('Stacktrace') && msg.length < 200) {
    return msg;
  }

  return 'An unexpected error occurred. Please try again.';
};
