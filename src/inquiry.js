export const CONTACT_EMAIL = 'ashwani.jindal@jmgl.co.in'

/** Sends an enquiry through Web3Forms. Resolves to true only if it was accepted. */
export async function sendInquiry(subject, payload, accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) {
  if (!accessKey) {
    console.error('VITE_WEB3FORMS_ACCESS_KEY is not set, so enquiries cannot be sent. See README.md.')
    return false
  }
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: payload.name || payload.email || 'JMGL Website Inquiry',
        replyto: payload.email,
        ...payload,
      }),
    })
    const data = await response.json()
    return Boolean(data.success)
  } catch (err) {
    console.error('Web3Forms error:', err)
    return false
  }
}

/** An email with the same details, for when sending through the form fails. */
export function emailInstead(subject, payload) {
  const body = Object.entries(payload)
    .filter(([, value]) => value)
    .map(([name, value]) => `${name}: ${value}`)
    .join('\r\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
