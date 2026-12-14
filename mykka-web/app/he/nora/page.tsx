import type { Metadata } from 'next'
import { NoraPage } from '@/components/pages/NoraPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'נורה מבית mykka.ai היא מערכת לניהול תורים, יומן ולקוחות בוואטסאפ לעסקים נותני שירות. הלקוחות קובעים, מזיזים ומבטלים בצ׳אט, והכול מסתנכרן עם יומן Google, בעברית או באנגלית.'

export const metadata: Metadata = {
  title: { absolute: 'נורה מבית mykka.ai — ניהול תורים בוואטסאפ לעסקים' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/nora', languages: languageAlternates('/nora') },
  ...buildSocialMetadata({ title: 'נורה — תורים בוואטסאפ, מבית mykka.ai', description: DESCRIPTION, path: '/he/nora', locale: 'he' }),
}

// The JSON-LD entities live on the English page; this page is linked to it by hreflang.
export default function Page() {
  return <NoraPage locale="he" />
}
