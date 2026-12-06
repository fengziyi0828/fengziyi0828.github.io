import { STRENGTHS, TOOL_CARD } from '../data.js'
import Reveal from './Reveal.jsx'

function spot(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const CELL = ['wide', 'narrow offset', 'narrow', 'wide offset']

export default function Bento() {
  return (
    <section className="sec" id="skills">
      <div className="secHead">
        <span className="secNo">04</span>
        <h2 className="secTitle">优势</h2>
        <span className="secEn">WHAT I BRING</span>
        <p className="secDesc">不是罗列技能，是每块能力具体怎么落地。</p>
      </div>

      <div className="bento">
        {STRENGTHS.map((s, i) => (
          <Reveal key={s.no} delay={i * 50} className={`bentoCell ${CELL[i] || ''}`}>
            <div className="bCard" onPointerMove={spot} data-hot="1">
              <span className="bNo">{s.no}</span>
              <h3 className="bTitle">{s.title}</h3>
              <p className="bText">{s.text}</p>
              <ul className="bList">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}

        <Reveal delay={260} className="bentoCell full">
          <div className="bCard toolCard" onPointerMove={spot}>
            <span className="bNo">{TOOL_CARD.no}</span>
            <h3 className="bTitle">{TOOL_CARD.title}</h3>
            <p className="bText">{TOOL_CARD.text}</p>
            <div className="toolCols">
              {TOOL_CARD.groups.map((g) => (
                <div className="toolCol" key={g.name}>
                  <div className="toolColName">{g.name}</div>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
