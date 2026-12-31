/** Blog dates are plain days ("2026-06-12"); format in UTC so they never shift by a day. */
export function formatPostDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
