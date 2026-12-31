import type { Metadata } from 'next'
import { getMaterialSummaries } from '@/lib/content'
import MaterialsClient from './MaterialsClient'

export const metadata: Metadata = {
  title: 'Materials Database | Metallography.org',
  description:
    'Searchable database of material properties and preparation information for metallographic analysis.',
  alternates: { canonical: 'https://metallography.org/materials' },
}

export default function MaterialsDatabasePage() {
  return <MaterialsClient materials={getMaterialSummaries()} />
}
