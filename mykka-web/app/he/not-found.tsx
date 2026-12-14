import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'הדף לא נמצא | mykka.ai' },
}

export default function HebrewNotFound() {
  return (
    <div className="px-6 py-32">
      <div className="mx-auto max-w-xl text-center">
        <p className="mb-3 text-[13px] font-bold text-brand">404</p>
        <h1 className="mb-5 text-4xl font-bold text-ink">לא מצאנו את הדף הזה</h1>
        <p className="mb-10 text-[16px] leading-relaxed text-muted">יכול להיות שהוא הועבר, או שהכתובת לא מדויקת.</p>
        <Link href="/he" className="rounded-btn bg-btn px-7 py-3 text-[15px] font-medium text-btn-fg transition-opacity hover:opacity-90">
          חזרה לדף הבית
        </Link>
      </div>
    </div>
  )
}
