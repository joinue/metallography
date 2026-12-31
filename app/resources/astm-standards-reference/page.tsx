import type { Metadata } from 'next'
import { getAllStandards } from '@/lib/content'
import AstmReferenceClient from './AstmReferenceClient'

export const metadata: Metadata = {
  title: 'ASTM Standards Quick Reference | Metallography.org',
  description:
    'Quick reference guide to key ASTM standards relevant to metallography and metallographic sample preparation.',
  alternates: { canonical: 'https://metallography.org/resources/astm-standards-reference' },
}

export default function ASTMStandardsReferencePage() {
  return <AstmReferenceClient standards={getAllStandards()} />
}
