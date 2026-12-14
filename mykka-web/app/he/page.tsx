import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { HomePage } from '@/components/pages/HomePage'
import { PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { homeJsonLd } from '@/lib/nora-jsonld'

const DESCRIPTION = !PRETZEL_VISIBLE
  ? 'mykka.ai בונה מוצרי AI ממוקדים. נורה מנהלת תורים, יומן ולקוחות בוואטסאפ לעסקים נותני שירות, בעברית ובאנגלית.'
  : 'mykka.ai בונה מוצרי AI ממוקדים. Pretzel שומר שמידע של החברה לא יגיע לכלי AI כמו ChatGPT, Claude ו-Gemini. נורה מנהלת תורים, יומן ולקוחות בוואטסאפ לעסקים נותני שירות.'

export const metadata: Metadata = {
  title: { absolute: PRETZEL_VISIBLE ? 'mykka.ai — Pretzel ונורה, מוצרי AI שמורידים מכם עבודה' : 'mykka.ai | נורה, עוזרת AI לניהול תורים בוואטסאפ לעסקים' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he', languages: languageAlternates('/') },
  ...buildSocialMetadata({ title: PRETZEL_VISIBLE ? 'mykka.ai — Pretzel ונורה' : 'mykka.ai | נורה, עוזרת AI לניהול תורים בוואטסאפ', description: DESCRIPTION, path: '/he', locale: 'he' }),
}

// With Pretzel shown, the JSON-LD is on the English page only.
export default function Page() {
  return (
    <>
      {!PRETZEL_VISIBLE && <JsonLd data={homeJsonLd('he', DESCRIPTION)} />}
      <HomePage locale="he" />
    </>
  )
}
