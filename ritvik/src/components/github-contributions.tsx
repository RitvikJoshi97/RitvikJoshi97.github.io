"use client"

import { useEffect, useState } from 'react'
import { Github } from 'lucide-react'
import { C } from '@/lib/palette'

const USER = 'RitvikJoshi97'
// Public, CORS-enabled mirror of the profile contribution calendar (includes
// private contributions when the profile shows them). Fetched on every visit,
// so the numbers stay live without rebuilding the site.
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
type Data = { total: number; streak: number; days: Day[] }

// Same 5 levels GitHub uses; level 1 needs clear contrast against empty days.
const LEVEL_FILL = [C.surface2, '#A3C9B1', '#5E9C77', C.forestMid, C.forest]

function currentStreak(days: Day[]) {
  let i = days.length - 1
  // Today not counted yet shouldn't break the streak.
  if (i >= 0 && days[i].count === 0) i--
  let n = 0
  while (i >= 0 && days[i].count > 0) { n++; i-- }
  return n
}

function useCountUp(target: number | null, duration = 1200) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (target == null) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setVal(target); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1)
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    // rAF is throttled in background tabs; make sure we always land on the real number.
    const done = setTimeout(() => setVal(target), duration + 100)
    return () => { cancelAnimationFrame(raf); clearTimeout(done) }
  }, [target, duration])
  return val
}

export function GitHubContributions() {
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(API, { signal: ctrl.signal })
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((j: { total: Record<string, number>; contributions: Day[] }) => {
        const days = j.contributions
        setData({ total: j.total.lastYear ?? days.reduce((s, d) => s + d.count, 0), streak: currentStreak(days), days })
      })
      .catch(e => { if (e.name !== 'AbortError') setFailed(true) })
    return () => ctrl.abort()
  }, [])

  const total = useCountUp(data?.total ?? null)

  if (failed) return null

  // Lay days out GitHub-style: one column per week, Sunday at the top.
  const days = data?.days ?? []
  const pad = days.length ? new Date(days[0].date + 'T00:00:00Z').getUTCDay() : 0
  const cols = Math.max(Math.ceil((pad + days.length) / 7), 53)
  const cell = 10, gap = 2, step = cell + gap

  return (
    <a data-goatcounter-click="github-contributions-card" href={`https://github.com/${USER}`} target="_blank" rel="noopener noreferrer"
      className="block w-full rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
      style={{ background: C.surface, border: `1.5px solid ${C.sep}` }}
      aria-label={data ? `${data.total} GitHub contributions in the last year` : 'GitHub contributions'}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="font-display font-black leading-none tabular-nums"
            style={{ color: C.forest, fontSize: 'clamp(1.6rem, 3vw, 2.1rem)' }}>
            {data ? total.toLocaleString('en-GB') : '—'}
          </p>
          <p className="text-xs mt-1" style={{ color: C.label2 }}>contributions in the last year</p>
        </div>
        <Github size={14} className="flex-shrink-0" style={{ color: C.label3 }} />
      </div>

      <svg viewBox={`0 0 ${cols * step - gap} ${7 * step - gap}`} className="w-full h-auto block" role="img"
        aria-hidden="true">
        {data
          ? days.map((d, i) => {
              const k = i + pad
              return (
                <rect key={d.date} x={Math.floor(k / 7) * step} y={(k % 7) * step} width={cell} height={cell} rx={2}
                  fill={LEVEL_FILL[d.level]}>
                  <title>{`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}</title>
                </rect>
              )
            })
          : Array.from({ length: cols * 7 }, (_, k) => (
              <rect key={k} x={Math.floor(k / 7) * step} y={(k % 7) * step} width={cell} height={cell} rx={2}
                fill={C.surface2} className="animate-pulse" />
            ))}
      </svg>

      {data && data.streak > 1 && (
        <p className="text-[11px] mt-2.5 font-semibold" style={{ color: C.label3 }}>
          {data.streak}-day streak going
        </p>
      )}
    </a>
  )
}
