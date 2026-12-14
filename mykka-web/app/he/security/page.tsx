import type { Metadata } from 'next'
import { SecurityPage } from '@/components/pages/SecurityPage'
import { PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'הזיהוי של Pretzel רץ על המכשיר, והטקסט המלא של הפרומפט לא מגיע לשרתים של mykka.ai. מה בדיוק נשמר, איפה, ומה עוד לא עשינו.'

export const metadata: Metadata = {
  // Open to existing Pretzel users, but kept out of search while Pretzel is hidden.
  ...(!PRETZEL_VISIBLE && { robots: { index: false } }),
  title: { absolute: 'אבטחה ב-Pretzel — איך אנחנו מטפלים במידע שלכם' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/he/security', languages: languageAlternates('/security') },
  ...buildSocialMetadata({ title: 'אבטחה ב-Pretzel', description: DESCRIPTION, path: '/he/security', locale: 'he' }),
}

// The JSON-LD entities live on the English page; this page is linked to it by hreflang.
export default function Page() {
  return <SecurityPage locale="he" />
}
