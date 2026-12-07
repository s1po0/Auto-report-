export const isArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ''))
export const dirOf = (s) => (isArabic(s) ? 'rtl' : 'ltr')

export function accuracyText(pct) {
  if (pct >= 100) return 'تەواو بە تەواوی دروست!'
  if (pct >= 80) return 'زۆر باش!'
  if (pct >= 50) return 'باشە، بەردەوام بە'
  return 'هەوڵ بدەوە'
}
