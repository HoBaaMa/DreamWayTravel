// Primary navigation. Section links point at landing-page anchors; `to` values with a hash
// work from any route and scroll into place on arrival.
export const siteNav = [
  { to: '/#feel', label: 'ابدأ بإحساس', section: 'feel' },
  { to: '/destinations', label: 'الوجهات' },
  { to: '/trips', label: 'الرحلات والباقات' },
  { to: '/map-explorer', label: 'الخريطة' },
  { to: '/#how', label: 'إزاي بنخطّط', section: 'how' },
  { to: '/about', label: 'من نحن' },
  { to: '/contact', label: 'تواصل معنا' },
] as const

export const PRIMARY_CTA = { to: '/#feel', label: 'اختار إحساس رحلتك' }
