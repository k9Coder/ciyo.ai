import type { Metadata } from 'next'
import { SolutionsPage } from '@/components/pages/SolutionsPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'כללים מוכנים בעברית לצוותי בריאות, משפטים, פיננסים ופיתוח, ששומרים שמידע רגיש לא יגיע לכלי AI. מתחילים מהתחום שלכם ומתאימים.'

export const metadata: Metadata = {
  title: { absolute: 'Pretzel לפי תחום — בריאות, משפטים, פיננסים ופיתוח' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/solutions', languages: languageAlternates('/solutions') },
  ...buildSocialMetadata({ title: 'Pretzel לפי תחום', description: DESCRIPTION, path: '/he/solutions', locale: 'he' }),
}

// The JSON-LD entities live on the English page; this page is linked to it by hreflang.
export default function Page() {
  return <SolutionsPage locale="he" />
}
