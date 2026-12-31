import type { Metadata } from 'next'
import { getAllStandards } from '@/lib/content'
import StandardsClient from './StandardsClient'

export const metadata: Metadata = {
  title: 'Standards Database | Metallography.org',
  description:
    'Metallography and materials-testing standards from ASTM, ISO, SAE, and ASME.',
  alternates: { canonical: 'https://metallography.org/standards' },
}

export default function StandardsDatabasePage() {
  return <StandardsClient standards={getAllStandards()} />
}
