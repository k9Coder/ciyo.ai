import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/HomePage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'mykka.ai בונה מוצרי AI ממוקדים. Pretzel שומר שמידע של החברה לא יגיע לכלי AI כמו ChatGPT, Claude ו-Gemini. נורה מנהלת תורים, יומן ולקוחות בוואטסאפ לעסקים נותני שירות.'

export const metadata: Metadata = {
  title: { absolute: 'mykka.ai — Pretzel ונורה, מוצרי AI שמורידים מכם עבודה' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he', languages: languageAlternates('/') },
  ...buildSocialMetadata({ title: 'mykka.ai — Pretzel ונורה', description: DESCRIPTION, path: '/he', locale: 'he' }),
}

// The JSON-LD entities live on the English page; this page is linked to it by hreflang.
export default function Page() {
  return <HomePage locale="he" />
}
