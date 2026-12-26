import { useEffect, useRef, useState } from 'react'
import ConceptA from './concepts/ConceptA'
import ConceptB from './concepts/ConceptB'
import ConceptC from './concepts/ConceptC'
import { notes, type ConceptId } from './concepts/notes'

const readHash = (): ConceptId => {
  const h = window.location.hash.replace('#', '').split('-')[0]
  return h === 'b' || h === 'c' ? h : 'a'
}

export default function App() {
  const [concept, setConcept] = useState<ConceptId>(readHash)
  const [notesOpen, setNotesOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const note = notes.find((n) => n.id === concept)!

  useEffect(() => {
    const onHash = () => {
      const next = readHash()
      setConcept((prev) => {
        if (prev !== next) window.scrollTo({ top: 0 })
        return next
      })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (!notesOpen) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setNotesOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [notesOpen])

  return (
    <>
      {/* Review chrome: English, LTR, visually separate from the concepts */}
      <div dir="ltr" lang="en" className="sticky top-0 z-50 bg-[#111] font-sans text-white">
        <div className="mx-auto flex h-12 max-w-[96rem] items-center justify-between gap-3 px-3 text-xs sm:px-5">
          <p className="hidden truncate text-white/60 lg:block">
            <span className="text-white">DreamWay Travel</span> · Concept studio · draft for review
          </p>
          <nav aria-label="Concepts" className="flex gap-1">
            {notes.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={concept === n.id ? 'page' : undefined}
                className={`rounded-md px-2.5 py-1.5 transition-colors sm:px-3 ${
                  concept === n.id ? 'bg-white text-[#111]' : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="font-semibold">{n.letter}</span>
                <span className="hidden sm:inline"> · {n.name.split(' — ')[1]}</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setNotesOpen(true)}
            className="rounded-md border border-white/25 px-3 py-1.5 hover:bg-white/10"
            aria-haspopup="dialog"
          >
            Concept notes
          </button>
        </div>
      </div>

      <main key={concept}>
        {concept === 'a' && <ConceptA />}
        {concept === 'b' && <ConceptB />}
        {concept === 'c' && <ConceptC />}
      </main>

      {notesOpen && (
        <div dir="ltr" lang="en" className="fixed inset-0 z-[70] font-sans">
          <div className="animate-fade absolute inset-0 bg-black/40" onClick={() => setNotesOpen(false)} aria-hidden="true" />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="notes-title"
            className="animate-fade absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-white text-[#111] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/10 p-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-black/50 uppercase">Concept {note.letter}</p>
                <h2 id="notes-title" className="mt-1 text-xl font-semibold">
                  {note.name}
                </h2>
                <p dir="rtl" lang="ar" className="mt-1 font-plex text-sm text-black/60">
                  {note.arName}
                </p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setNotesOpen(false)} className="rounded-md px-2 py-1 text-sm hover:bg-black/5">
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 text-sm leading-relaxed">
              <p className="text-base font-medium">{note.thesis}</p>
              <dl className="mt-6 space-y-5">
                {note.sections.map(([k, v], i) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold text-black/50">
                      {i + 1}. {k}
                    </dt>
                    <dd className="mt-1 text-black/80">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 rounded-lg bg-black/[0.04] p-4 text-xs text-black/70">
                <p className="font-semibold text-black">Temporary across all concepts</p>
                <p className="mt-1">
                  Wordmark, colors, fonts, numeral style, all trips, codes, destinations and seasonal ideas are demo content for evaluating
                  direction. No prices, ratings, reviews, credentials, contacts or availability are shown, because none are verified.
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
