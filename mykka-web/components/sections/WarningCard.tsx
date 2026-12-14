import { MykkaLogo } from '@/components/layout/MykkaLogo'
import type { Locale } from '@/lib/i18n'

// Made-up values in formats the extension detects: the standard test card and the key from AWS's own docs.
const CARD = '4111 1111 1111 1111'
const KEY = 'AKIAIOSFODNN7EXAMPLE'

/** The example prompt, with its two sensitive values drawn by `mark`. `removed` shows it after redaction. */
export function ExamplePrompt({ locale, mark, removed = false }: { locale: Locale; mark: string; removed?: boolean }) {
  const value = (v: string) => <bdi className={`whitespace-nowrap ${mark}`}>{removed ? (locale === 'he' ? '[הוסר]' : '[removed]') : v}</bdi>
  return locale === 'he'
    ? <>תנסח מייל ללקוחה דנה. הכרטיס שלה {value(CARD)} ומפתח הגישה שלנו {value(KEY)}</>
    : <>Draft an email to our client Dana. Her card is {value(CARD)} and our access key is {value(KEY)}</>
}

// A picture of the extension's warning (pretzel/src/content/overlay/WarningModal.tsx), with its real
// wording. The extension is English only, so only the prompt inside it follows the site's language.
export function WarningCard({ locale }: { locale: Locale }) {
  return (
    <div lang="en" dir="ltr"
      className="flex w-full max-w-[430px] flex-col gap-2.5 rounded-[calc(var(--r)+4px)] border border-line bg-surface p-5 text-left text-ink shadow-(--shadow)">
      <div className="flex items-center gap-2 text-[13px] text-muted">
        <MykkaLogo size={16} /><span className="flex-1">Pretzel</span>
        <span className="rounded-btn border border-block px-2 py-px text-[12px] font-semibold text-block">Blocked</span>
      </div>
      <div className="text-[20px] font-semibold leading-[1.25]">Sensitive content detected</div>
      <div className="text-[14px] leading-[1.45] text-muted">
        Your policy does not allow sending this content. We can take the details out and send the rest.
      </div>
      <div lang={locale} dir={locale === 'he' ? 'rtl' : 'ltr'}
        className="rounded-[calc(var(--r)-4px)] bg-bg px-3.5 py-3 text-start text-[14px] leading-[1.75]">
        <ExamplePrompt locale={locale} mark="rounded-[3px] bg-(--mark-bg) px-1 py-px text-[13px] text-(--mark-fg)" />
      </div>
      {['Credit Card Number', 'AWS Access Key ID'].map((rule) => (
        <div key={rule} className="flex justify-between text-[13px] text-muted"><span>{rule}</span><span>Critical</span></div>
      ))}
      <div className="mt-1 flex flex-wrap gap-2 text-center text-[15px]">
        <span className="flex-[1_1_170px] rounded-btn bg-btn p-[11px] font-medium text-btn-fg">Remove details &amp; send</span>
        <span className="flex-[1_1_110px] rounded-btn border border-line p-2.5">Edit myself</span>
      </div>
    </div>
  )
}
