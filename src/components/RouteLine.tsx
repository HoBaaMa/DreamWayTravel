import { useId } from 'react'
import { stopName } from '../data/en/stops'
import { tr } from '../i18n/locale'

const photos: Record<string, string> = {
  القاهرة: 'b-cairo',
  'مرسى مطروح': 'stop-matrouh',
  سيوة: 'p-siwa-salt',
  'شرم الشيخ': 'b-reef',
  دهب: 'b-dahab',
  'رأس أبو جالوم': 'stop-galum',
  'رأس محمد': 'p-sharm-boat',
  'خليج نعمة': 'stop-naama',
  الأقصر: 'p-karnak',
  إسنا: 'stop-esna',
  إدفو: 'stop-edfu',
  أسوان: 'b-aswan',
  الغردقة: 'p-hurghada-family',
  'جزيرة الجفتون': 'p-sharm-boat',
  إسطنبول: 'b-istanbul',
  كابادوكيا: 'p-cappadocia',
  'دبي القديمة': 'p-dubai-creek',
  'وسط دبي': 'stop-downtown',
  'صحراء دبي': 'p-dubai-desert',
  تبليسي: 'p-tbilisi',
  كازبيجي: 'b-georgia',
  سيغناغي: 'stop-sighnaghi',
  العُلا: 'stop-alula',
  الحِجر: 'p-alula',
  ماليه: 'stop-male',
  المنتجع: 'p-maldives',
}

const flightPath = 'M1010 131 C860 90 842 -8 690 49 S490 128 355 62 S137 21 -10 138'

export default function RouteLine({ stops, className = '' }: { stops: string[]; className?: string }) {
  const mask = useId()
  return (
    <div className={`@container ${className}`}>
      <div data-reveal="route" className="route-scene relative overflow-hidden rounded-2xl bg-ocean-deep text-white">
        <svg aria-hidden="true" viewBox="0 0 1000 160" preserveAspectRatio="none" className="absolute inset-x-0 top-[4%] h-[44%] w-full ltr:-scale-x-100" fill="white">
          <mask id={mask}>
            <path className="route-ink" d={flightPath} pathLength="1" strokeDasharray="1" stroke="white" strokeWidth="12" fill="none" />
          </mask>
          <path mask={`url(#${mask})`} d={flightPath} fill="none" stroke="white" strokeOpacity=".6" strokeWidth="4" strokeDasharray="7 10" strokeLinecap="round" />
          <g className="route-symbol" transform="translate(771 21) scale(1.9)">
            <path d="M-12 0 0-4 12 0 8 7H-8ZM-8-2V-7H8V-2L0-5ZM-5-8V-11H2L5-8Z" />
            <path d="M-12 9q3 2 6 0t6 0 6 0 6 0" fill="none" stroke="white" strokeWidth="1.6" />
          </g>
          <g className="route-symbol" transform="translate(507 84) scale(1.95)">
            <path fillRule="evenodd" d="M-12-6Q-12-9-9-9H6Q9-9 10-5L12 2V6H-12ZM-9-6V0H-5V-6ZM-3-6V0H2V-6ZM4-6V0H9L7-6Z" />
            <circle cx="-7" cy="6" r="3.2" /><circle cx="7" cy="6" r="3.2" />
          </g>
          <path className="route-symbol" transform="translate(204 27) rotate(-12) scale(2)" d="M-13 0Q-12-2-8-2H-4L3-11H6L2-2H9L12-5H14L13 0L14 5H12L9 2H2L6 11H3L-4 2H-8Q-12 2-13 0" />
        </svg>
        <ol aria-label={tr('خط السير', 'Route')} className="absolute inset-x-[4%] top-[36%] bottom-[-12%] flex gap-[3.6%]">
          {stops.map((stop) => (
            <li key={stop} className="route-photo relative min-w-0 flex-1">
              <img src={`/images/${photos[stop]}.webp`} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute flex items-center gap-0.5 whitespace-nowrap rounded-full bg-accent text-charcoal font-bold shadow-sm">
                <svg aria-hidden="true" viewBox="0 0 16 20" className="w-[.85em]" fill="currentColor">
                  <path fillRule="evenodd" d="M8 20S0 11 0 8a8 8 0 1 1 16 0c0 3-8 12-8 12ZM8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6" />
                </svg>
                {stopName(stop)}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
