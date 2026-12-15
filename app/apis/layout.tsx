import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Desenvolvimento de APIs e integrações | Bawerk Solutions',
  description: 'APIs personalizadas, webhooks e integrações entre CRM, ERP e sistemas empresariais. Conheça as soluções de automação da Bawerk.',
  alternates: { canonical: 'https://bawerk.solutions/apis' },
  openGraph: { title: 'Desenvolvimento de APIs e integrações | Bawerk Solutions', description: 'Conecte sistemas empresariais com APIs e automação sob medida.', url: 'https://bawerk.solutions/apis', type: 'website', locale: 'pt_BR' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
