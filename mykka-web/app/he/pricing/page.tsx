import type { Metadata } from 'next'
import { NoraPricingPage } from '@/components/pages/NoraPricingPage'
import { PricingPage } from '@/components/pages/PricingPage'
import { IS_PILOT_MODE, PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const TITLE = !PRETZEL_VISIBLE ? 'המחירים של נורה — מ-₪199 לחודש' : IS_PILOT_MODE ? 'מחירים — Pretzel חינם בתקופת הפיילוט' : 'מחירים — Pretzel, מחינם ועד $15 למשתמש לחודש'
const DESCRIPTION = !PRETZEL_VISIBLE
  ? 'נורה קובעת תורים בוואטסאפ לעסקים נותני שירות, מ-₪199 לחודש בתוספת מע״מ, בלי דמי הקמה. יש גם חבילות למספרות ולסטודיו.'
  : IS_PILOT_MODE
  ? 'Pretzel חינם בתקופת הפיילוט, עד 50 אנשים ובלי הגבלת סריקות. על מחירים נודיע מראש, לפני שמשהו משתנה.'
  : 'מסלול חינמי ליחידים, $49 לחודש במחיר קבוע לצוותים קטנים ו-$15 למשתמש לחודש להגנה על כל הארגון.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/pricing', languages: languageAlternates('/pricing') },
  ...buildSocialMetadata({ title: TITLE, description: DESCRIPTION, path: '/he/pricing', locale: 'he' }),
}

// The JSON-LD entities live on the English page; this page is linked to it by hreflang.
export default function Page() {
  return PRETZEL_VISIBLE ? <PricingPage locale="he" /> : <NoraPricingPage locale="he" />
}
