// Shared by the Azure Function (live site) and the local Express server.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value) => (typeof value === 'string' ? value.trim() : '');

export const INVALID_REQUEST =
  'Enter your name, a valid email address, and your company. Keep the message under 2,000 characters.';

/** Returns the cleaned request, or null when it is not valid. */
export function parseDemoRequest(body) {
  const { name, email, company, message = '' } = body && typeof body === 'object' ? body : {};
  const request = { name: text(name), email: text(email), company: text(company), message: text(message) };
  const valid =
    request.name && request.name.length <= 150 &&
    EMAIL.test(request.email) && request.email.length <= 254 &&
    request.company && request.company.length <= 200 &&
    typeof message === 'string' && request.message.length <= 2000;
  return valid ? request : null;
}
