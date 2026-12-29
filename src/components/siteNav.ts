// Primary navigation. Section links point at landing-page anchors; `to` values with a hash
// work from any route and scroll into place on arrival. Paths are unprefixed; the locale-aware
// Link adds `/en` for English.
export const siteNav = [
  { to: '/#feel', label: { ar: 'ابدأ بإحساس', en: 'Start with a feeling' }, section: 'feel' },
  { to: '/destinations', label: { ar: 'الوجهات', en: 'Destinations' } },
  { to: '/trips', label: { ar: 'الرحلات والباقات', en: 'Trips & packages' } },
  { to: '/map-explorer', label: { ar: 'الخريطة', en: 'Map' } },
  { to: '/#how', label: { ar: 'إزاي بنخطّط', en: 'How we plan' }, section: 'how' },
  { to: '/about', label: { ar: 'من نحن', en: 'About us' } },
  { to: '/contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
] as const

export const PRIMARY_CTA = { to: '/#feel', label: { ar: 'اختار إحساس رحلتك', en: 'Choose your trip mood' } }
