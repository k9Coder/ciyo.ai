import type { Metadata } from 'next'
import { PretzelPage } from '@/components/pages/PretzelPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'תנו לצוות לעבוד עם AI, בלי המידע של הלקוחות. Pretzel בודק כל פרומפט ל-ChatGPT, Claude ו-Gemini לפני שהוא נשלח, ומציע להסיר פרטים אישיים, סיסמאות וקוד. הזיהוי רץ על המכשיר.'

export const metadata: Metadata = {
  title: { absolute: 'Pretzel מבית mykka.ai — מניעת דליפת מידע לכלי AI' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/pretzel', languages: languageAlternates('/pretzel') },
  ...buildSocialMetadata({ title: 'Pretzel — מניעת דליפת מידע לכלי AI', description: DESCRIPTION, path: '/he/pretzel', locale: 'he' }),
}

// The JSON-LD entities live on the English page; this page is linked to it by hreflang.
export default function Page() {
  return <PretzelPage locale="he" />
}
