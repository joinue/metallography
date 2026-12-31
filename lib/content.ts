/**
 * Materials and standards data layer.
 *
 * Content lives in data/materials.json and data/standards.json. To change a
 * material or standard, edit the JSON and commit; the site rebuilds on deploy.
 *
 * Server-only: importing this from a client component would ship the full
 * dataset to every visitor. Client components should take props from a server
 * page or use lib/materials-client.ts.
 */

import 'server-only'
import materialsJson from '@/data/materials.json'
import standardsJson from '@/data/standards.json'
import type { Material, MaterialSummary, Standard } from '@/lib/content-types'

// Display order is the order of the records in the JSON files.
const materials = (materialsJson as unknown as Material[]).filter(m => m.status === 'published')
const standards = (standardsJson as unknown as Standard[]).filter(s => s.status === 'published')

export function getAllMaterials(): Material[] {
  return materials
}

export function getMaterialBySlug(slug: string): Material | null {
  return materials.find(m => m.slug === slug) ?? null
}

export function getMaterialSummaries(): MaterialSummary[] {
  return materials.map(m => ({
    id: m.id,
    name: m.name,
    slug: m.slug,
    category: m.category,
    hardness: m.hardness,
    composition: m.composition,
    microstructure: m.microstructure,
    alternative_names: m.alternative_names,
    special_notes: m.special_notes,
    hardness_category: m.hardness_category,
    hardness_hrc: m.hardness_hrc,
    recommended_grinding_sequence: m.recommended_grinding_sequence,
    recommended_polishing_sequence: m.recommended_polishing_sequence,
  }))
}

export function getAllStandards(): Standard[] {
  return standards
}

export function getStandardBySlug(slug: string): Standard | null {
  return standards.find(s => s.slug === slug) ?? null
}

export function getStandardsByCategory(category: string): Standard[] {
  return standards.filter(s => s.category === category)
}
