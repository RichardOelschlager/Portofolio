'use client'

import { useState } from 'react'
import { useAnimateIn } from '@/hooks/useAnimateIn'

interface Role {
  title: string
  company: string
  type: string
  period: string
  duration: string
  location?: string
  summary?: string
  highlights?: string[]
  skills?: string[]
}

// Newest first. Source: LinkedIn profile.
const roles: Role[] = [
  {
    title: 'Mjukvaruutvecklare, praktikant',
    company: 'Sigma Technology Group',
    type: 'Praktik',
    period: 'jan 2026 – jun 2026',
    duration: '6 mån',
  },
  {
    title: 'Mjukvaruutvecklare',
    company: 'sparksense',
    type: 'Frilans',
    period: 'feb 2023 – apr 2023',
    duration: '3 mån',
    location: 'Distans',
    summary:
      'Utvecklade mjukvara i JavaScript och levererade värde stegvis till kunderna och teamet.',
    skills: ['JavaScript', 'Mjukvaruutveckling'],
  },
  {
    title: 'Internationell marknadsförare',
    company: 'Levebee',
    type: 'Praktik',
    period: 'aug 2022 – jan 2023',
    duration: '6 mån',
    location: 'Distans',
    summary:
      'Lanserade och genomförde pilotkampanjer för marknadsföring i Tyskland, vilket gav 100 % fler kunder.',
    skills: ['Digital marknadsföring', 'E-lärande'],
  },
  {
    title: 'Webbprojektadministratör',
    company: 'ESN Växjö (Växjö International Students)',
    type: 'Heltid',
    period: 'jun 2022 – dec 2022',
    duration: '7 mån',
    location: 'Växjö',
    highlights: [
      'Implementerade Ghost CMS för föreningens webbplats, vilket ökade webbtrafiken med 350 %.',
      'Byggde ett helt digitalt biljettsystem som sparade 20–40 arbetstimmar på biljettförsäljningen vid varje evenemang.',
      'Designade och satte upp en Discord-server för styrelsen, vilket gjorde kommunikationen 30 % effektivare.',
      'Startade en kommitté för att tillsammans skapa innehåll till webbplatsen.',
      'Koordinerade och organiserade ESN Växjös resa till Kalmar, med 50 % fler deltagare som resultat.',
      'Marknadsförde evenemanget Sea Battle som Local Community Coordinator, på sociala medier och på plats, vilket gav 100 % fler deltagare.',
      'Omarbetade föreningens stadgar, som godkändes på årsmötet och gav nöjdare medlemmar.',
      'Vikarierade som ACC och koordinerade aktivitetskommittén under maskeradevenemanget Blå Måne.',
      'Deltog i sommarens National Assembly (NA) i Stockholm.',
    ],
    skills: ['Ghost CMS', 'Discord', 'Biljettsystem', 'Kommunikation', 'Problemlösning'],
  },
  {
    title: 'Teknisk supportspecialist',
    company: 'Gesellschaft für Messdienstleistungen',
    type: 'Deltid',
    period: 'okt 2016 – nov 2019',
    duration: '3 år 2 mån',
    location: 'Bukarest, Rumänien',
    summary: 'Teknisk support för elektriska strömmätare.',
    skills: ['Kommunikation', 'Problemlösning'],
  },
  {
    title: 'Teknisk supportspecialist',
    company: 'Teleperformance',
    type: 'Heltid',
    period: 'apr 2015 – okt 2016',
    duration: '1 år 7 mån',
    location: 'Bukarest, Rumänien',
    summary:
      'Teknisk support på tyska för Electronic Arts kunder, för alla EA:s produkter och med EA:s internt utvecklade verktyg.',
    skills: ['Kommunikation', 'Problemlösning'],
  },
]

// How many highlights a role shows before "Visa fler" (keeps phones from
// scrolling through one very long card).
const COLLAPSED_HIGHLIGHTS = 4

export default function Experience() {
  const header = useAnimateIn()

  return (
    <section id="erfarenhet" className="py-14 sm:py-20 px-5 bg-white overflow-hidden">
      <div className="max-w-content mx-auto">
        <div
          ref={header.ref}
          className={`animate-fade-up ${header.visible ? 'visible' : ''} mb-10 sm:mb-14 text-center`}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Erfarenhet
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-2 mb-3">
            Det jag har gjort hittills
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Utvecklarroller, föreningsarbete och flera år med teknisk support.
          </p>
        </div>

        <ol className="max-w-3xl mx-auto">
          {roles.map((role, i) => (
            <RoleItem key={role.company + role.period} role={role} last={i === roles.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function RoleItem({ role, last }: { role: Role; last: boolean }) {
  const item = useAnimateIn(0.1)
  const [expanded, setExpanded] = useState(false)

  const highlights = role.highlights ?? []
  const hidden = highlights.length - COLLAPSED_HIGHLIGHTS
  const shown = expanded || hidden <= 0 ? highlights : highlights.slice(0, COLLAPSED_HIGHLIGHTS)

  return (
    <li className={`relative pl-7 sm:pl-10 ${last ? '' : 'pb-6 sm:pb-8'}`}>
      {/* Timeline line + dot */}
      {!last && (
        <span aria-hidden="true" className="absolute left-[7px] sm:left-[11px] top-3 bottom-0 w-px bg-slate-200" />
      )}
      <span
        aria-hidden="true"
        className="absolute left-0 sm:left-1 top-[18px] sm:top-[22px] w-[15px] h-[15px] rounded-full bg-brand-500 border-[3px] border-white ring-1 ring-brand-200"
      />

      <div
        ref={item.ref}
        className={`animate-fade-up ${item.visible ? 'visible' : ''} bg-surface border border-slate-100 rounded-2xl p-5 sm:p-6`}
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2 text-xs">
          <span className="font-semibold text-brand-700">{role.period}</span>
          <span className="text-muted">· {role.duration}</span>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-700 bg-brand-100 px-2 py-0.5 rounded-full">
            {role.type}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-ink leading-snug">{role.title}</h3>
        <p className="text-sm text-muted mt-0.5">
          {role.company}
          {role.location && <> · {role.location}</>}
        </p>

        {role.summary && (
          <p className="text-sm text-ink/80 leading-relaxed mt-3">{role.summary}</p>
        )}

        {shown.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {shown.map(h => (
              <li key={h} className="flex items-start gap-2 text-sm text-ink/80 leading-relaxed">
                <svg className="w-4 h-4 text-brand-500 shrink-0 mt-[3px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="mt-1 inline-flex items-center gap-1 min-h-11 text-sm font-semibold text-brand-600 hover:text-brand-700 active:text-brand-700"
          >
            {expanded ? 'Visa färre' : `Visa ${hidden} till`}
            <svg
              className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        )}

        {role.skills && (
          <ul className={`flex flex-wrap gap-1.5 ${hidden > 0 ? 'mt-2' : 'mt-4'}`}>
            {role.skills.map(s => (
              <li key={s} className="text-xs text-muted bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}
