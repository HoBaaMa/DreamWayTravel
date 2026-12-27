import { useEffect, type PointerEvent } from 'react'

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Scroll reveal for every `[data-reveal]` element, including ones mounted later (lazy routes,
 * filter results). Skipped entirely under reduced motion, so content is never hidden.
 * Variants: "" (rise) · mask · clip · stagger · route · eyebrow — styled in index.css.
 */
export function useRevealObserver(scopeKey: string) {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return
    // Elements fully hidden by clip-path report no intersection, so masked/clipped variants
    // are tracked through their parent (a sentinel) instead of themselves.
    const watchers = new Map<Element, HTMLElement[]>()
    const sentinelFor = (el: HTMLElement) => (el.dataset.reveal === 'mask' || el.dataset.reveal === 'clip') && el.parentElement ? el.parentElement : el
    const show = (el: HTMLElement) => {
      el.classList.add('is-visible')
      // Once the entrance has played, drop the reveal styles so the element's own
      // transitions (hover, selection, flex-grow…) are no longer overridden.
      const children = el.dataset.reveal === 'stagger' ? Math.min(el.children.length, 9) : 1
      window.setTimeout(() => {
        el.classList.remove('reveal', 'is-visible')
        el.dataset.revealDone = '1'
      }, 1500 + children * 80)
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          io.unobserve(e.target)
          watchers.get(e.target)?.forEach(show)
          watchers.delete(e.target)
        }),
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )
    const watch = (el: HTMLElement) => {
      const target = sentinelFor(el)
      const list = watchers.get(target)
      if (list) {
        if (!list.includes(el)) list.push(el)
      } else {
        watchers.set(target, [el])
        io.observe(target)
      }
    }
    const prepare = (el: Element) => {
      if (!(el instanceof HTMLElement)) return
      if (el.dataset.revealDone) return
      if (el.dataset.revealReady) {
        // Already prepared by a previous scope (same component kept across routes): keep watching.
        if (!el.classList.contains('is-visible')) watch(el)
        return
      }
      el.dataset.revealReady = '1'
      const v = el.dataset.reveal
      if (v === 'stagger' || v === 'route') [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)))
      el.classList.add('reveal')
      watch(el)
    }
    const scan = (root: ParentNode) => root.querySelectorAll('[data-reveal]').forEach(prepare)
    scan(document)
    const mo = new MutationObserver((records) =>
      records.forEach((r) =>
        r.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches('[data-reveal]')) prepare(n)
            scan(n)
          }
        }),
      ),
    )
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [scopeKey])
}

/**
 * Subtle vertical parallax for `[data-parallax="<speed>"]` elements (speed ≈ 0.05–0.15).
 * Uses the `translate` property, updates only while elements are on screen, one rAF per frame.
 */
export function useParallax(scopeKey: string) {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const visible = new Set<HTMLElement>()
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      visible.forEach((el) => {
        const r = el.getBoundingClientRect()
        const speed = Number(el.dataset.parallax) || 0.08
        const offset = (r.top + r.height / 2 - vh / 2) * -speed
        el.style.translate = `0 ${offset.toFixed(1)}px`
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        const el = e.target as HTMLElement
        if (e.isIntersecting) visible.add(el)
        else visible.delete(el)
      }),
    )
    const observe = () => document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => io.observe(el))
    observe()
    const mo = new MutationObserver(observe)
    mo.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      mo.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [scopeKey])
}

/** Pointer-driven perspective tilt for `.tilt` cards (mouse only; touch keeps the plain card). */
export const tiltHandlers = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.classList.add('is-tilting')
    el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`)
    el.style.setProperty('--tx', `${(-x * 14).toFixed(1)}px`)
    el.style.setProperty('--ty', `${(-y * 14).toFixed(1)}px`)
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget
    el.classList.remove('is-tilting')
    ;['--rx', '--ry', '--tx', '--ty'].forEach((p) => el.style.removeProperty(p))
  },
}
