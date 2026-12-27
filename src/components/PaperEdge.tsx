// Subdivide a broad uneven contour into progressively finer paper fibres.
function tear(seed: number) {
  let heights = [28, 13, 25, 40, 32, 17, 23, 11, 28, 44, 37, 20, 30]
  for (let roughness = 20; roughness > 1; roughness *= 0.65) {
    const finer = [heights[0]]
    for (let i = 1; i < heights.length; i++) {
      seed = (seed * 16807) % 2147483647
      finer.push((heights[i - 1] + heights[i]) / 2 + roughness * (seed / 2147483647 - 0.5), heights[i])
    }
    heights = finer
  }
  const step = 1536 / (heights.length - 1)
  return `M0 64L${heights.map((y, i) => `${i * step},${Math.round(y)}`).join(' ')}V64Z`
}

const paper = tear(69)
const backing = tear(209)

export default function PaperEdge({ top = false, hero = false }: { top?: boolean; hero?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1536 64"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 z-10 w-full ${hero ? 'h-[clamp(2.5rem,5vw,5rem)]' : 'h-[clamp(1.75rem,3vw,3.25rem)]'} ${top ? '-top-px rotate-180' : '-bottom-px'}`}
    >
      <path d={backing} transform="translate(0 -6)" fill="var(--color-sky)" opacity=".45" />
      <path d={paper} fill="var(--color-paper)" />
    </svg>
  )
}
