'use client'
import { useState } from 'react'
import Link from 'next/link'
import { APP_URL, IS_PILOT_MODE } from '@/lib/config'
import { translator, type Locale } from '@/lib/i18n'
import { pilotFaq } from '@/lib/pricing-faq'

const TIERS_EN = [
  {
    name: 'Solo', monthly: 0, annual: 0, per: 'forever',
    desc: 'For individuals validating Pretzel before recommending it.',
    cta: 'Start free', href: `${APP_URL}/onboarding`, featured: false,
    features: ['3 users', '1 subject (policy group), 5 rules', 'Keyword detection only', '500 scans / month (pauses at limit)', 'Basic Console access'],
    missing: ['Analytics', 'Org hierarchy', 'Entropy/pattern detection', 'AI assistant'],
  },
  {
    name: 'Starter', monthly: 49, annual: 40, per: '/mo flat',
    desc: 'Small teams. Easy to expense — no per-seat maths.',
    cta: 'Start free', href: `${APP_URL}/onboarding`, featured: false,
    features: ['25 users', 'Unlimited subjects + rules', 'Keyword + regex detection', '50,000 scans / month', 'Analytics dashboard', 'Audit log', 'Email support'],
    missing: ['Entropy detection', 'AI assistant'],
  },
  {
    name: 'Business', monthly: 15, annual: 12, per: '/user/mo',
    desc: 'Full protection for the whole org. Scales with headcount.',
    cta: 'Start free', href: `${APP_URL}/onboarding`, featured: true,
    features: ['Unlimited users', 'All detection types', 'Unlimited scans', 'Audit log & analytics', 'Division & team hierarchy', 'AI policy assistant', 'Priority support'],
    missing: [],
  },
  {
    name: 'Enterprise', monthly: null, annual: null, per: '/year',
    desc: 'Custom contract for 500+ seat deployments.',
    cta: 'Talk to Sales', href: 'mailto:sales@mykka.ai', featured: false,
    features: ['Everything in Business', 'Custom seat limits & rollout support', 'Dedicated policy onboarding', 'Custom retention & contract terms', 'Roadmap input for SSO / SIEM'],
    missing: [],
  },
]

const TIERS_HE: typeof TIERS_EN = [
  {
    name: 'Solo', monthly: 0, annual: 0, per: 'לתמיד',
    desc: 'למי שרוצה לבדוק את Pretzel לפני שממליצים עליו.',
    cta: 'להתחיל בחינם', href: `${APP_URL}/onboarding`, featured: false,
    features: ['3 משתמשים', 'נושא אחד (קבוצת מדיניות), 5 כללים', 'זיהוי לפי מילים בלבד', '500 סריקות בחודש (נעצר במכסה)', 'גישה בסיסית לקונסולה'],
    missing: ['נתוני שימוש', 'מבנה ארגוני', 'זיהוי לפי תבניות ואנטרופיה', 'עוזר AI'],
  },
  {
    name: 'Starter', monthly: 49, annual: 40, per: 'לחודש, מחיר קבוע',
    desc: 'לצוותים קטנים. מחיר אחד, בלי חישוב לפי משתמש.',
    cta: 'להתחיל בחינם', href: `${APP_URL}/onboarding`, featured: false,
    features: ['25 משתמשים', 'נושאים וכללים ללא הגבלה', 'זיהוי לפי מילים ותבניות', '50,000 סריקות בחודש', 'לוח נתונים', 'יומן אירועים', 'תמיכה במייל'],
    missing: ['זיהוי לפי אנטרופיה', 'עוזר AI'],
  },
  {
    name: 'Business', monthly: 15, annual: 12, per: 'למשתמש לחודש',
    desc: 'הגנה מלאה לכל הארגון. גדל עם מספר העובדים.',
    cta: 'להתחיל בחינם', href: `${APP_URL}/onboarding`, featured: true,
    features: ['משתמשים ללא הגבלה', 'כל סוגי הזיהוי', 'סריקות ללא הגבלה', 'יומן אירועים ונתונים', 'מחלקות וצוותים', 'עוזר מדיניות AI', 'תמיכה בעדיפות'],
    missing: [],
  },
  {
    name: 'Enterprise', monthly: null, annual: null, per: 'לשנה',
    desc: 'חוזה מותאם לפריסה של 500 משתמשים ומעלה.',
    cta: 'דברו עם המכירות', href: 'mailto:sales@mykka.ai', featured: false,
    features: ['כל מה שב-Business', 'מכסת משתמשים מותאמת וליווי בפריסה', 'ליווי בהגדרת המדיניות', 'תנאי שמירת מידע וחוזה מותאמים', 'השפעה על תוכנית הפיתוח של SSO ו-SIEM'],
    missing: [],
  },
]

const PAID_FAQ_EN = [
  ['What counts as a scan?', 'Every time the Pretzel extension evaluates a prompt against your policy rules counts as one scan. Scans are counted when a prompt is submitted, not when the page loads.'],
  ['Can I change plans at any time?', 'Yes. Upgrade instantly from the Console Settings page. Downgrade takes effect at the next billing cycle.'],
  ['What happens when I hit my scan limit?', 'On the free tier, once you reach 500 scans the extension stops scanning new prompts until the next month begins. The Console displays an upgrade prompt. Paid tiers have generous limits — most teams never hit them.'],
  ['Do you store the contents of prompts?', 'Pretzel records which rule fired, which AI site, and which member triggered the event. For rules configured to report matched content, a brief excerpt of the matched text may be retained for audit purposes. Full prompt text is never stored.'],
  ['Is there a free trial on paid tiers?', '14-day free trial on Business. No credit card required to start.'],
]

const PAID_FAQ_HE = [
  ['מה נחשב סריקה?', 'כל פעם שהתוסף בודק פרומפט מול הכללים שלכם נחשבת סריקה אחת. הספירה היא בזמן השליחה, לא בטעינת הדף.'],
  ['אפשר להחליף מסלול בכל זמן?', 'כן. שדרוג נכנס לתוקף מיד, דרך עמוד ההגדרות בקונסולה. מעבר למסלול קטן יותר נכנס לתוקף במחזור החיוב הבא.'],
  ['מה קורה כשמגיעים למכסת הסריקות?', 'במסלול החינמי, אחרי 500 סריקות התוסף מפסיק לבדוק פרומפטים חדשים עד תחילת החודש הבא. הקונסולה מציגה הצעה לשדרג.'],
  ['אתם שומרים את תוכן הפרומפטים?', 'Pretzel רושם איזה כלל הופעל, באיזה אתר ואצל מי. בכללים שהוגדרו לדיווח מפורט נשמר גם קטע קצר מהטקסט שזוהה. הטקסט המלא לא נשמר.'],
  ['יש תקופת ניסיון במסלולים בתשלום?', '14 ימי ניסיון חינם ב-Business. לא צריך כרטיס אשראי כדי להתחיל.'],
]

export function PricingPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [annual, setAnnual] = useState(false)

  if (IS_PILOT_MODE) {
    return (
      <div className="px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-brand">{t('Early Access', 'גישה מוקדמת')}</p>
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-ink">
            {t('Free During Early Access', 'חינם בתקופת הפיילוט')}
          </h1>
          <p className="mx-auto mb-8 max-w-lg text-[16px] text-muted">
            {t(
              'Pretzel is in early access. All features are free while we learn from real teams. Pricing will be announced with notice before anything changes. Early access accounts include up to 50 members per organisation.',
              'Pretzel בשלב מוקדם. כל האפשרויות חינם בזמן שאנחנו לומדים מצוותים אמיתיים. על מחירים נודיע מראש, לפני שמשהו משתנה. כל ארגון יכול לצרף עד 50 אנשים.',
            )}
          </p>
          <Link
            href={`${APP_URL}/onboarding`}
            className="inline-block rounded-xl bg-btn px-8 py-3 text-[14px] font-bold text-btn-fg hover:opacity-90"
          >
            {t('Start free →', 'להתחיל בחינם ←')}
          </Link>

          <div className="mt-16 text-start">
            <h2 className="mb-6 text-center text-2xl font-bold text-ink">{t('Common questions', 'שאלות נפוצות')}</h2>
            {pilotFaq(locale).map(({ question, answer }) => (
              <details key={question} open className="mb-3 rounded-xl border border-line bg-surface p-5">
                <summary className="cursor-pointer text-[14px] font-semibold text-ink">{question}</summary>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-widest text-brand">{t('Pricing', 'מחירים')}</p>
        <h1 className="mb-4 text-center text-5xl font-extrabold tracking-tight text-ink">
          {t('Transparent Pricing', 'מחירים ברורים')}
        </h1>
        <p className="mx-auto mb-8 max-w-lg text-center text-[16px] text-muted">
          {t('Start free. Scale when you need it. No surprise invoices.', 'מתחילים בחינם. גדלים כשצריך. בלי חשבוניות מפתיעות.')}
        </p>

        <div className="mb-12 flex items-center justify-center gap-3">
          <span className={`text-[13px] font-semibold ${!annual ? 'text-ink' : 'text-muted'}`}>{t('Monthly', 'חודשי')}</span>
          <button dir="ltr" onClick={() => setAnnual(!annual)}
            className={`relative h-6 w-11 rounded-full transition-colors ${annual ? 'bg-btn' : 'bg-fill'}`}
            aria-label={t('Toggle annual pricing', 'מעבר למחיר שנתי')}>
            <span className={`absolute top-0.5 size-5 rounded-full bg-surface shadow transition-transform ${annual ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
          <span className={`text-[13px] font-semibold ${annual ? 'text-ink' : 'text-muted'}`}>
            {t('Annual', 'שנתי')} <span className="text-brand">{t('— save 2 months', '(חודשיים מתנה)')}</span>
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {t(TIERS_EN, TIERS_HE).map(({ name, monthly, annual: annualPrice, per, desc, cta, href, featured, features, missing }) => {
            const price = annual ? annualPrice : monthly
            return (
              <div key={name} className={`relative flex flex-col rounded-2xl border p-6 ${featured ? 'border-brand bg-brand-soft' : 'border-line bg-surface'}`}>
                {featured && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-btn px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-btn-fg">{t('Most Popular', 'הכי פופולרי')}</span>}
                <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-muted">{name}</p>
                <div className="mb-2">
                  {price === null
                    ? <p className="text-3xl font-extrabold text-ink">{t('Custom', 'בהתאמה')}</p>
                    : <p className="text-3xl font-extrabold text-ink">{price === 0 ? t('Free', 'חינם') : `$${price}`}<span className="text-[12px] font-normal text-muted"> {per}</span></p>
                  }
                </div>
                <p className="mb-5 text-[12px] text-muted">{desc}</p>
                <ul className="mb-5 flex-1 space-y-2">
                  {features.map(f => <li key={f} className="flex gap-2 text-[12px] text-muted"><span className="shrink-0 text-brand">✓</span>{f}</li>)}
                  {missing.map(f => <li key={f} className="flex gap-2 text-[12px] text-muted"><span className="shrink-0">–</span>{f}</li>)}
                </ul>
                <Link href={href} className={`block rounded-xl py-2.5 text-center text-[13px] font-bold transition ${featured ? 'bg-btn text-btn-fg hover:opacity-90' : 'border border-line bg-fill text-ink hover:bg-line'}`}>
                  {cta}
                </Link>
              </div>
            )
          })}
        </div>

        <div className="mt-20">
          <h2 className="mb-8 text-center text-2xl font-bold text-ink">{t('Frequently asked questions', 'שאלות נפוצות')}</h2>
          {t(PAID_FAQ_EN, PAID_FAQ_HE).map(([q, a]) => (
            <details key={q} className="mb-3 rounded-xl border border-line bg-surface p-5">
              <summary className="cursor-pointer text-[14px] font-semibold text-ink">{q}</summary>
              <p className="mt-3 text-[13px] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
