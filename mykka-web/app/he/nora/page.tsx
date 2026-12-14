import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { NoraPage } from '@/components/pages/NoraPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { noraJsonLd } from '@/lib/nora-jsonld'

const DESCRIPTION =
  'נורה קובעת, מזיזה ומבטלת תורים בוואטסאפ במקומכם, ומסתנכרנת עם יומן Google. למספרות, קוסמטיקאיות, קליניקות וסטודיו. 14 יום חינם, מ-₪99 בפיילוט (₪149 רגיל).'

export const metadata: Metadata = {
  title: { absolute: 'נורה: מערכת לקביעת תורים בוואטסאפ לעסקים | mykka.ai' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/nora', languages: languageAlternates('/nora') },
  ...buildSocialMetadata({ title: 'נורה: מערכת לקביעת תורים בוואטסאפ לעסקים', description: DESCRIPTION, path: '/he/nora', locale: 'he' }),
}

export default function Page() {
  return (
    <>
      <JsonLd data={noraJsonLd('he', DESCRIPTION)} />
      <NoraPage locale="he" />
    </>
  )
}
