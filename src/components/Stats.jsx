import { useEffect, useRef, useState } from 'react'

const ITEMS = [
  { v: 3, pad: 2, label: '段实习', sub: 'INTERNSHIP' },
  { v: 632, pad: 3, label: '条反馈闭环', sub: 'FEEDBACK LOOP' },
  { v: 97.3, pad: 2, dec: 1, suffix: '%', label: '版本升级率', sub: 'UPGRADE RATE' },
  { v: 1, pad: 2, label: '年工作经验', sub: 'EXPERIENCE' }
]

function Counter({ to, pad, dec = 0, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(to)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || done.current) return
        done.current = true
        const t0 = performance.now()
        const dur = 1100
        const step = (now) => {
          const p = Math.min(1, (now - t0) / dur)
          const eased = 1 - Math.pow(1 - p, 3)
          setN(dec ? Number((to * eased).toFixed(dec)) : Math.round(to * eased))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
        io.disconnect()
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to])

  return (
    <span ref={ref} className="statNum">
      {dec ? n.toFixed(dec) : String(n).padStart(pad, '0')}
      {suffix && <em className="statSuffix">{suffix}</em>}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="stats" aria-label="概览">
      {ITEMS.map((it) => (
        <div className="statCell" key={it.label}>
          <Counter to={it.v} pad={it.pad} dec={it.dec} suffix={it.suffix} />
          <div className="statText">
            <span className="statLabel">{it.label}</span>
            <span className="statSub">{it.sub}</span>
          </div>
        </div>
      ))}
    </section>
  )
}
