export const CONTACT_EMAIL = 'ashwani.jindal@jmgl.co.in'

export async function sendInquiry(subject, payload) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
  if (!accessKey) {
    console.error('VITE_WEB3FORMS_ACCESS_KEY is not set. Copy .env.example to .env.local and add the rotated key.')
    return false
  }

  try {
    const dataToSend = {
      access_key: accessKey,
      subject,
      from_name: payload.name || payload.email || payload.from || 'JMGL Website Inquiry',
      replyto: payload.email || '',
      email: payload.email || '',
      ...payload,
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(dataToSend),
    })
    const data = await response.json()
    return Boolean(data.success)
  } catch (err) {
    console.error('Web3Forms error:', err)
    return false
  }
}
