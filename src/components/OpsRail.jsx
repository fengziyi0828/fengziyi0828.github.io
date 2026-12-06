import { useRef } from 'react'
import { OPS } from '../data.js'
import Reveal from './Reveal.jsx'
import imgUser from '../assets/card-user.jpg'
import imgData from '../assets/card-data.jpg'
import imgMarket from '../assets/card-converge.jpg'
import imgNewMedia from '../assets/card-content.jpg'

const IMGS = {
  user: imgUser,
  data: imgData,
  market: imgMarket,
  newmedia: imgNewMedia
}

export default function OpsRail() {
  const railRef = useRef(null)
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: 0 })

  const move = (dir) => {
    const el = railRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.82, behavior: 'smooth' })
  }

  const onDown = (e) => {
    const el = railRef.current
    drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft, moved: 0 }
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d.down) return
    const el = railRef.current
    const dx = e.clientX - d.startX
    d.moved = Math.max(d.moved, Math.abs(dx))
    el.scrollLeft = d.startLeft - dx
  }
  const onUp = () => {
    drag.current.down = false
  }

  return (
    <section className="sec opsSec" id="ops">
      <div className="secHead tight">
        <span className="secNo">03</span>
        <h2 className="secTitle">运营</h2>
        <span className="secEn">FOUR LANES / DRAG →</span>
        <p className="secDesc">四种运营就是四种看问题的方式。左右拖动，一条条看。</p>
      </div>

      <div
        className="rail"
        ref={railRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        {OPS.map((o, i) => (
          <Reveal key={o.id} delay={i * 50} className="railCell">
            <article className="opPanel">
              <div className="opImg">
                <img src={IMGS[o.img]} alt={o.type} loading="lazy" decoding="async" />
                <span className="opBigNo">{o.no}</span>
              </div>
              <div className="opTxt">
                <h3 className="opType">{o.type}</h3>
                <p className="opHead">{o.headline}</p>
                <p className="opBody">{o.text}</p>
                <ul className="opSkills">
                  {o.skills.slice(0, 3).map((s) => (
                    <li key={s.t}>
                      <b>{s.t}</b>
                      <span>{s.d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="railCtrl">
        <button type="button" onClick={() => move(-1)} aria-label="上一张" data-hot="1">←</button>
        <button type="button" onClick={() => move(1)} aria-label="下一张" data-hot="1">→</button>
        <span className="railHint">按住拖动 / 点箭头</span>
      </div>
    </section>
  )
}
