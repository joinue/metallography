/**
 * Browser access to the materials index, a static file generated at build time
 * by app/materials-index.json/route.ts. Fetched at most once per page load.
 */

import type { MaterialSummary } from '@/lib/content-types'

let request: Promise<MaterialSummary[]> | null = null

export function loadMaterialSummaries(): Promise<MaterialSummary[]> {
  if (!request) {
    request = fetch('/materials-index.json')
      .then(response => {
        if (!response.ok) throw new Error(`Failed to load materials index (${response.status})`)
        return response.json() as Promise<MaterialSummary[]>
      })
      .catch(error => {
        request = null // Allow a retry on the next call
        throw error
      })
  }
  return request
}

/** Case-insensitive match on name, category, composition, or microstructure. */
export function filterMaterials<T extends MaterialSummary>(materials: T[], query: string): T[] {
  const term = query.trim().toLowerCase()
  if (!term) return materials
  return materials.filter(m =>
    [m.name, m.category, m.composition, m.microstructure].some(field => field?.toLowerCase().includes(term))
  )
}
