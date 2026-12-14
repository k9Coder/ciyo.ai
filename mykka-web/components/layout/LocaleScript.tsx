// Runs before first paint, like ThemeScript: the root layout is shared by both languages and always
// renders <html lang="en">, so Hebrew pages correct it here. Same rule as localeFromPath in lib/i18n.ts.
const script = `if(/^\\/he(\\/|$)/.test(location.pathname)){document.documentElement.lang='he';document.documentElement.dir='rtl'}`

export function LocaleScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
