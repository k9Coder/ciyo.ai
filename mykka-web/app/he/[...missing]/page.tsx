import { notFound } from 'next/navigation'

// Unknown /he/* addresses land here so they get the Hebrew 404 (../not-found.tsx). The site-wide 404 is
// prerendered in English and would not match the Hebrew header and footer in the browser.
export default function MissingHebrewPage() {
  notFound()
}
