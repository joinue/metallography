import { getMaterialSummaries } from '@/lib/content'

// Generated once at build time and served as a static file.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(getMaterialSummaries())
}
