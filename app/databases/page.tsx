import type { Metadata } from 'next'
import { getAllMaterials, getAllStandards } from '@/lib/content'
import DatabasesClient from './DatabasesClient'

export const metadata: Metadata = {
  title: 'Databases | Metallography.org',
  description:
    'Searchable databases of materials, etchants, and standards for metallographic sample preparation.',
  alternates: { canonical: 'https://metallography.org/databases' },
}

export default function DatabasesPage() {
  return (
    <DatabasesClient
      materialCount={getAllMaterials().length}
      standardCount={getAllStandards().length}
    />
  )
}
