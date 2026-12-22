/**
 * Contact form submission integration point.
 *
 * Backend is NOT implemented in this Vite SPA yet.
 * When a contact API is ready, set:
 *
 *   VITE_CONTACT_API_URL=https://your-api.example.com/api/contact
 *
 * Expected request body:
 * {
 *   name: string,
 *   email: string,
 *   company?: string,
 *   budget: string,
 *   services: string[],
 *   details: string
 * }
 *
 * Expected success response: { success: true }
 * Expected error response:   { error: string }  (or non-2xx status)
 *
 * TODO: Wire to Resend (or equivalent) on the server:
 *  - Validate required fields
 *  - Email FiveLoop at info@thefiveloop.com
 *  - Send auto-reply to the user
 */

export class ContactSubmitError extends Error {
  constructor(message, { code } = {}) {
    super(message);
    this.name = 'ContactSubmitError';
    this.code = code || 'SUBMIT_FAILED';
  }
}

export function getContactApiUrl() {
  return import.meta.env.VITE_CONTACT_API_URL || '';
}

export function isContactApiConfigured() {
  return Boolean(getContactApiUrl().trim());
}

/**
 * @param {{
 *   name: string,
 *   email: string,
 *   company?: string,
 *   budget: string,
 *   services: string[],
 *   details: string
 * }} payload
 */
export async function submitContactForm(payload) {
  const endpoint = getContactApiUrl().trim();

  if (!endpoint) {
    throw new ContactSubmitError(
      'Contact form delivery is not configured yet. Email us at info@thefiveloop.com',
      { code: 'NOT_CONFIGURED' },
    );
  }

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ContactSubmitError(
      'Something went wrong. Email us at info@thefiveloop.com',
      { code: 'NETWORK_ERROR' },
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || data?.success !== true) {
    throw new ContactSubmitError(
      data?.error || 'Something went wrong. Email us at info@thefiveloop.com',
      { code: 'API_ERROR' },
    );
  }

  return data;
}
