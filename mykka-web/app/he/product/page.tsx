import type { Metadata } from 'next'
import { ProductPage } from '@/components/pages/ProductPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'Pretzel בודק פרומפטים לפני שהם נשלחים ל-ChatGPT, Claude ו-Gemini, ועוצר פרטים אישיים, סיסמאות ומידע רגיש. כללים בעברית ולמזהים ישראליים, מדיניות אחת בקונסולה אחת.'

export const metadata: Metadata = {
  title: { absolute: 'איך Pretzel עובד — הגנה על מידע בדפדפן ובמחשב' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/product', languages: languageAlternates('/product') },
  ...buildSocialMetadata({ title: 'איך Pretzel עובד', description: DESCRIPTION, path: '/he/product', locale: 'he' }),
}

// The JSON-LD entities live on the English page; this page is linked to it by hreflang.
export default function Page() {
  return <ProductPage locale="he" />
}
