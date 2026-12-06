import { useEffect, useState } from 'react'

const ITEMS = [
  { id: 'top', no: '01', label: 'INDEX' },
  { id: 'work', no: '02', label: 'WORK' },
  { id: 'ops', no: '03', label: 'OPS' },
  { id: 'skills', no: '04', label: 'SKILL' },
  { id: 'contact', no: '05', label: 'CALL' }
]

export default function LeftNav({ onJump }) {
  const [active, setActive] = useState('top')
  const [prog, setProg] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.4
      let cur = 'top'
      ITEMS.forEach((it) => {
        const el = document.getElementById(it.id)
        if (el && el.offsetTop <= mid) cur = it.id
      })
      setActive(cur)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProg(h > 0 ? Math.min(1, window.scrollY / h) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className="leftNav" aria-label="导航">
        {ITEMS.map((it) => (
          <button
            key={it.id}
            type="button"
            className={`lnItem ${active === it.id ? 'on' : ''}`}
            onClick={() => onJump(it.id)}
          >
            <span className="lnNo">{it.no}</span>
            <span className="lnLabel">{it.label}</span>
          </button>
        ))}
      </nav>

      <div className="progress" aria-hidden="true">
        <span className="progressBar" style={{ transform: `scaleY(${prog})` }} />
        <span className="progressNum">{String(Math.round(prog * 100)).padStart(2, '0')}</span>
      </div>
    </>
  )
}
