import { useEffect, useRef, useState } from 'react'

const ITEMS = [
  { id: 'top', no: '01', label: '首页' },
  { id: 'work', no: '02', label: '经历' },
  { id: 'ops', no: '03', label: '运营' },
  { id: 'skills', no: '04', label: '优势' },
  { id: 'contact', no: '05', label: '联系' },
]

export default function TopNav({ onJump }) {
  const [show, setShow] = useState(false)
  const [active, setActive] = useState('top')
  const ticking = useRef(false)

  useEffect(() => {
    const measure = () => {
      const y = window.scrollY
      const on = y > window.innerHeight * 0.82
      setShow(on)
      document.documentElement.classList.toggle('glassOn', on)

      const mid = y + 90
      let cur = 'top'
      ITEMS.forEach((it) => {
        const el = document.getElementById(it.id)
        if (el && el.offsetTop <= mid) cur = it.id
      })
      setActive(cur)
    }
    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      window.requestAnimationFrame(() => {
        measure()
        ticking.current = false
      })
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.documentElement.classList.remove('glassOn')
    }
  }, [])

  return (
    <nav className={`topNav ${show ? 'on' : ''}`} aria-label="顶部导航" aria-hidden={!show}>
      <div className="tnInner">
        <button className="tnBrand" type="button" onClick={() => onJump('top')} data-hot="1">
          <span className="tnMark">FZ</span>
          <span className="tnName">冯子溢</span>
        </button>

        <div className="tnLinks">
          {ITEMS.map((it) => (
            <button
              key={it.id}
              type="button"
              className={`tnLink ${active === it.id ? 'on' : ''}`}
              onClick={() => onJump(it.id)}
              data-hot="1"
            >
              <span className="tnNo">{it.no}</span>
              {it.label}
            </button>
          ))}
        </div>

        <button className="tnCta" type="button" onClick={() => onJump('contact')} data-hot="1">
          call me
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
    </nav>
  )
}
