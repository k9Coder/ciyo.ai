import Image from 'next/image'
import { CalendarCheck } from 'lucide-react'
import { translator, type Locale } from '@/lib/i18n'

// Illustrative Nora conversation (a barbershop booking). The first reply discloses the bot, as in the product.
// The WhatsApp colours are deliberately fixed, not theme tokens, so it reads as WhatsApp in both themes.
type Message = { from: 'customer' | 'nora'; text: string }

/** Another business's conversation. Without `messages`, the barbershop one is shown. */
export interface Example {
  business: string
  label: string
  note: string
  messages?: Message[]
}

const SHORT: Record<Locale, Message[]> = {
  en: [
    { from: 'customer', text: 'Hi, any slot tomorrow for a haircut + beard?' },
    { from: 'nora', text: "Hi! I'm Nora, the automated assistant of Shalom Barbershop. Tomorrow I have 13:00 or 17:45. What works for you?" },
    { from: 'customer', text: '17:45 please' },
    { from: 'nora', text: 'Booked! Tomorrow at 17:45.' },
  ],
  he: [
    { from: 'customer', text: 'היי, יש תור מחר לתספורת + זקן?' },
    { from: 'nora', text: 'היי! אני נורה, העוזרת האוטומטית של מספרת שלום. מחר יש 13:00 או 17:45. מה מתאים לך?' },
    { from: 'customer', text: '17:45 בבקשה' },
    { from: 'nora', text: 'נקבע! מחר ב-17:45.' },
  ],
}

const FULL: Record<Locale, Message[]> = {
  en: [
    { from: 'customer', text: 'Hi, can I get a haircut + beard tomorrow?' },
    { from: 'nora', text: "🤖 Hi! I'm Nora, the automated assistant of Shalom Barbershop. You can ask to talk to the business owner at any time.\n\nTomorrow I have 10:30, 13:00 or 17:45. What works for you?" },
    { from: 'customer', text: '17:45' },
    { from: 'nora', text: 'Booked: haircut + beard, tomorrow at 17:45. ₪100, cash or Bit.' },
  ],
  he: [
    { from: 'customer', text: 'היי, אפשר תור מחר לתספורת + זקן?' },
    { from: 'nora', text: '🤖 היי! אני נורה, העוזרת האוטומטית של מספרת שלום. אפשר לבקש לדבר עם בעל העסק בכל שלב.\n\nמחר יש 10:30, 13:00 או 17:45. מה מתאים לך?' },
    { from: 'customer', text: '17:45' },
    { from: 'nora', text: 'נקבע: תספורת + זקן, מחר ב-17:45. 100 ₪, מזומן או ביט.' },
  ],
}

export function ChatBubbles({ full = false, locale = 'en', messages }: { full?: boolean; locale?: Locale; messages?: Message[] }) {
  return (
    <div className="flex flex-col gap-2 text-[15px] leading-[1.4] text-[#111b21]">
      {(messages ?? (full ? FULL : SHORT)[locale]).map((m, i) => (
        <div key={i}
          className={`max-w-[80%] whitespace-pre-line rounded-[10px] px-3 py-2 ${m.from === 'customer' ? 'self-end bg-[#d9fdd3]' : 'self-start bg-white'}`}>
          {m.text}
        </div>
      ))}
    </div>
  )
}

export function WhatsAppPhone({ locale = 'en', example }: { locale?: Locale; example?: Example }) {
  const t = translator(locale)
  return (
    <div role="img" aria-label={example?.label ?? t('Example: Nora books a haircut appointment for a customer on WhatsApp', 'דוגמה: נורה קובעת ללקוח תור לתספורת בוואטסאפ')}
      className="w-[340px] max-w-full rounded-[40px] bg-[#18201c] p-3 shadow-(--shadow)">
      <div className="overflow-hidden rounded-[30px] bg-[#ece5dd]">
        <div className="flex items-center gap-2.5 bg-[#1f6b4f] px-[18px] py-4 text-white">
          <Image src="/images/nora-icon.png" alt="" width={36} height={36} className="rounded-full" />
          <div className="flex flex-col">
            <span className="text-[16px] font-semibold">{example?.business ?? t('Shalom Barbershop', 'מספרת שלום')}</span>
            <span className="text-[12px] text-[#cfe5d9]">{t('Business account', 'חשבון עסקי')}</span>
          </div>
        </div>
        <div className="flex min-h-[380px] flex-col gap-2 p-4">
          <ChatBubbles full locale={locale} messages={example?.messages} />
          <div
            className="mt-2.5 flex items-center gap-2.5 self-center rounded-xl bg-white px-3.5 py-2.5 text-[13px] text-[#111b21] shadow-[0_4px_14px_rgba(24,32,28,0.1)]">
            <CalendarCheck size={18} className="text-[#1f6b4f]" aria-hidden="true" />
            {example?.note ?? t('Nora added a booking to the calendar', 'נורה הוסיפה תור ליומן')}
          </div>
        </div>
      </div>
    </div>
  )
}
