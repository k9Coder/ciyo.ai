'use client'
import { useEffect, useState } from 'react'
import { translator, type Locale } from '@/lib/i18n'
import { ExamplePrompt, WarningCard } from './WarningCard'

const STEP_MS = 3600
const WARNING_STEP = 1

// Pretzel in four captioned steps. It opens on the warning, plays through once when asked, and each
// step can be picked by hand. Claims: see CONTENT_CLAIMS.md ("Admins see the rule and site, not the text").
export function PretzelWalkthrough({ locale = 'en' }: { locale?: Locale }) {
  const t = translator(locale)
  const [step, setStep] = useState(WARNING_STEP)
  const [playing, setPlaying] = useState(false)

  const captions = [
    t('Someone writes a prompt, as usual', 'כותבים פרומפט כרגיל'),
    t('Pretzel stops it before it is sent', 'Pretzel עוצר לפני השליחה'),
    t('The details come out, the work goes on', 'הפרטים יוצאים, העבודה ממשיכה'),
    t('IT sees the rule and the site, not the text', 'ב-IT רואים את הכלל והאתר, לא את הטקסט'),
  ]
  const last = captions.length - 1

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => (step < last ? setStep(step + 1) : setPlaying(false)), STEP_MS)
    return () => clearTimeout(timer)
  }, [playing, step, last])

  function togglePlay() {
    if (!playing) setStep(0)
    setPlaying(!playing)
  }

  const card = 'w-full max-w-[520px] rounded-[calc(var(--r)+4px)] border border-line bg-surface p-[22px] text-[17px] leading-[1.8]'
  return (
    <section id="video" className="scroll-mt-16 bg-[#18201c] text-[#f6f7f5]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-6 py-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">{t('See Pretzel in action', 'Pretzel בפעולה')}</h2>
          <button type="button" onClick={togglePlay}
            className="min-h-12 cursor-pointer rounded-btn border-0 bg-[#7fd08a] px-6 text-[16px] font-semibold text-[#101113]">
            {playing ? t('Stop', 'עצירה') : t('Play', 'הפעלה')}
          </button>
        </div>

        <div className="overflow-hidden rounded-[calc(var(--r)+4px)]">
          <div className="flex min-h-[460px] items-center justify-center bg-fill px-5 py-7 text-ink">
            {step === 0 && (
              <div className={card}>
                <div className="mb-2.5 text-[12px] text-muted"><bdi>chatgpt.com</bdi></div>
                <ExamplePrompt locale={locale} mark="" />
              </div>
            )}
            {step === WARNING_STEP && <WarningCard locale={locale} />}
            {step === 2 && (
              <div className={card}>
                <ExamplePrompt locale={locale} removed mark="rounded-[3px] bg-brand-soft px-1 py-px text-[15px] text-brand" />
                <div className="mt-3 text-[14px] font-medium text-brand">{t('Sent with 2 details removed', 'נשלח בלי 2 פרטים רגישים')}</div>
              </div>
            )}
            {step === last && (
              <div className={card}>
                <div className="grid grid-cols-2 gap-x-5 gap-y-1 text-[15px]">
                  <span className="text-muted">{t('Rule', 'כלל')}</span><span className="text-muted">{t('Site', 'אתר')}</span>
                  <bdi>Credit Card Number</bdi><bdi>chatgpt.com</bdi>
                  <bdi>AWS Access Key ID</bdi><bdi>chatgpt.com</bdi>
                </div>
                <div className="mt-3.5 border-t border-line pt-3.5 text-[15px] text-muted">{t('The prompt text is not shown', 'תוכן הפרומפט לא מוצג')}</div>
              </div>
            )}
          </div>
          <p aria-live="polite" className="m-0 bg-[#0c1210] px-5 py-[18px] text-center text-[clamp(20px,2.6vw,28px)] font-semibold">{captions[step]}</p>
        </div>

        <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {captions.map((caption, i) => (
            <li key={caption}>
              <button type="button" aria-current={i === step ? 'step' : undefined}
                onClick={() => { setPlaying(false); setStep(i) }}
                className={`flex min-h-12 w-full cursor-pointer gap-3 border-0 border-t-2 bg-transparent px-0 py-3.5 text-start text-[15px] leading-[1.4] text-[#f6f7f5] ${i === step ? 'border-[#7fd08a]' : 'border-[#33383d]'}`}>
                <span className="font-mono text-[#7fd08a]">{i + 1}</span>{caption}
              </button>
            </li>
          ))}
        </ol>
        {locale === 'he' && <p className="m-0 text-[14px] text-[#9aa0a6]">האזהרה של התוסף מוצגת כפי שהיא היום, באנגלית.</p>}
      </div>
    </section>
  )
}
