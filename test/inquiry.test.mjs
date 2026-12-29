import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { emailInstead, sendInquiry } from '../src/inquiry.js'

const realFetch = globalThis.fetch
afterEach(() => { globalThis.fetch = realFetch })
const details = { email: 'buyer@example.com', origin: 'Mumbai & Pune', destination: 'Rotterdam' }

test('an enquiry counts as sent only when the form service says so', async () => {
  globalThis.fetch = async () => Response.json({ success: true })
  assert.equal(await sendInquiry('Quote', details, 'key'), true)
  globalThis.fetch = async () => Response.json({ success: false }, { status: 400 })
  assert.equal(await sendInquiry('Quote', details, 'key'), false)
  globalThis.fetch = async () => { throw new TypeError('offline') }
  assert.equal(await sendInquiry('Quote', details, 'key'), false)
})

test('without an access key nothing is sent and the caller is told', async () => {
  let called = false
  globalThis.fetch = async () => { called = true }
  assert.equal(await sendInquiry('Quote', details, ''), false)
  assert.equal(called, false)
})

test('a failed enquiry can be sent by email with nothing lost', () => {
  const link = new URL(emailInstead('Quote: Mumbai & Pune', details))
  assert.equal(link.protocol, 'mailto:')
  assert.equal(link.pathname, 'ashwani.jindal@jmgl.co.in')
  assert.equal(link.searchParams.get('subject'), 'Quote: Mumbai & Pune')
  assert.match(link.searchParams.get('body'), /origin: Mumbai & Pune\r\ndestination: Rotterdam/)
})
