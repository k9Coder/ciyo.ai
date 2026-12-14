import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { NoraPricingPage } from '@/components/pages/NoraPricingPage'
import { PricingPage } from '@/components/pages/PricingPage'
import { IS_PILOT_MODE, PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { noraPricingJsonLd } from '@/lib/nora-jsonld'

const TITLE = !PRETZEL_VISIBLE ? 'כמה עולה נורה? תורים בוואטסאפ מ-₪99 בפיילוט (₪149 רגיל)' : IS_PILOT_MODE ? 'מחירים — Pretzel חינם בתקופת הפיילוט' : 'מחירים — Pretzel, מחינם ועד $15 למשתמש לחודש'
const DESCRIPTION = !PRETZEL_VISIBLE
  ? 'נורה קובעת תורים בוואטסאפ לעסקים נותני שירות: 14 יום ניסיון חינם, החל מ-₪99 לחודש בפיילוט ההשקה (₪149 רגיל) בתוספת מע״מ, בלי דמי הקמה.'
  : IS_PILOT_MODE
  ? 'Pretzel חינם בתקופת הפיילוט, עד 50 אנשים ובלי הגבלת סריקות. על מחירים נודיע מראש, לפני שמשהו משתנה.'
  : 'מסלול חינמי ליחידים, $49 לחודש במחיר קבוע לצוותים קטנים ו-$15 למשתמש לחודש להגנה על כל הארגון.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/pricing', languages: languageAlternates('/pricing') },
  ...buildSocialMetadata({ title: TITLE, description: DESCRIPTION, path: '/he/pricing', locale: 'he' }),
}

// Pretzel's JSON-LD is on the English page only.
export default function Page() {
  if (PRETZEL_VISIBLE) return <PricingPage locale="he" />
  return (
    <>
      <JsonLd data={noraPricingJsonLd('he', DESCRIPTION)} />
      <NoraPricingPage locale="he" />
    </>
  )
}
