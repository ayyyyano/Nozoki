import { DOCUMENT_SECURITY_HEADERS } from '../../shared/contracts/http-security'

export default defineEventHandler((event) => {
  // Conservative headers that do not require script/style nonces. Full script CSP remains
  // a release item because Nuxt payload and Varlet inject inline styles at runtime.
  for (const [name, value] of Object.entries(DOCUMENT_SECURITY_HEADERS))
    setResponseHeader(event, name, value)
  if (
    !getRequestURL(event).pathname.startsWith('/api/') &&
    !getRequestURL(event).pathname.startsWith('/_nuxt/')
  ) {
    setResponseHeader(event, 'Cache-Control', 'private, no-store')
    setResponseHeader(event, 'Vary', 'Cookie')
  }
})
