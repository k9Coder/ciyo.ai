import Image from 'next/image'
import { CalendarCheck } from 'lucide-react'

// Illustrative Nora conversation (a barbershop booking, in Hebrew — Nora is Hebrew-first).
// The WhatsApp colours are deliberately fixed, not theme tokens, so it reads as WhatsApp in both themes.
const SHORT = [
  { from: 'customer', text: 'היי, יש תור מחר אחה״צ לתספורת + זקן?' },
  { from: 'nora', text: 'בטח! יש מחר ב־13:00 או ב־17:45. מה מתאים לך?' },
  { from: 'customer', text: '17:45 מעולה' },
  { from: 'nora', text: 'קבעתי! מחר ב־17:45, נתראה' },
] as const

const FULL = [
  { from: 'customer', text: 'היי, אפשר תור לתספורת + זקן מחר?' },
  { from: 'nora', text: 'בטח! מחר פנוי ב־10:30, 13:00 או 17:45. מה נוח לך?' },
  { from: 'customer', text: '17:45' },
  { from: 'nora', text: 'קבעתי לך: תספורת + זקן, מחר 17:45. 100₪, מזומן או ביט.' },
] as const

export function ChatBubbles({ full = false }: { full?: boolean }) {
  return (
    <div lang="he" dir="rtl" className="flex flex-col gap-2 text-[15px] leading-[1.4] text-[#111b21]">
      {(full ? FULL : SHORT).map((m, i) => (
        <div key={i}
          className={`max-w-[80%] rounded-[10px] px-3 py-2 ${m.from === 'customer' ? 'self-start bg-white' : 'self-end bg-[#d9fdd3]'}`}>
          {m.text}
        </div>
      ))}
    </div>
  )
}

export function WhatsAppPhone() {
  return (
    <div role="img" aria-label="Example: Nora books a haircut appointment for a customer on WhatsApp"
      className="w-[340px] max-w-full rounded-[40px] bg-[#18201c] p-3 shadow-(--shadow)">
      <div className="overflow-hidden rounded-[30px] bg-[#ece5dd]">
        <div lang="he" dir="rtl" className="flex items-center gap-2.5 bg-[#1f6b4f] px-[18px] py-4 text-white">
          <Image src="/images/nora-icon.png" alt="" width={36} height={36} className="rounded-full" />
          <div className="flex flex-col">
            <span className="text-[16px] font-semibold">מספרת שלום</span>
            <span className="text-[12px] text-[#cfe5d9]">חשבון עסקי</span>
          </div>
        </div>
        <div className="flex min-h-[380px] flex-col gap-2 p-4">
          <ChatBubbles full />
          <div lang="he" dir="rtl"
            className="mt-2.5 flex items-center gap-2.5 self-center rounded-xl bg-white px-3.5 py-2.5 text-[13px] text-[#111b21] shadow-[0_4px_14px_rgba(24,32,28,0.1)]">
            <CalendarCheck size={18} className="text-[#1f6b4f]" aria-hidden="true" />
            נורה קבעה תור חדש ביומן
          </div>
        </div>
      </div>
    </div>
  )
}
