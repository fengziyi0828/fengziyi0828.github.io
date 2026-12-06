import { useState } from 'react'
import { INTERNSHIPS, PROJECTS } from '../data.js'
import Reveal from './Reveal.jsx'

const GROUPS = [
  { key: 'intern', zh: '实习经历', en: 'INTERNSHIP', items: INTERNSHIPS },
  { key: 'proj', zh: '项目经历', en: 'PROJECT', items: PROJECTS },
]

export default function Timeline() {
  const [open, setOpen] = useState(INTERNSHIPS[0].id)

  return (
    <section className="sec" id="work">
      <div className="secHead">
        <span className="secNo">02</span>
        <h2 className="secTitle">经历</h2>
        <span className="secEn">WORK / TIMELINE</span>
      </div>

      {GROUPS.map((g) => (
        <div className="tlGroup" key={g.key}>
          <div className="tlGroupHead">
            <span className="tlGroupZh">{g.zh}</span>
            <span className="tlGroupEn">{g.en}</span>
            <span className="tlGroupCount">{String(g.items.length).padStart(2, '0')}</span>
          </div>

          <div className="tl">
            {g.items.map((it, i) => {
              const isOpen = open === it.id
              return (
                <Reveal key={it.id} delay={i * 40}>
                  <div className={`tlRow ${isOpen ? 'open' : ''}`}>
                    <button className="tlHead" type="button" onClick={() => setOpen(isOpen ? '' : it.id)} data-hot="1">
                      <span className="tlIdx">{String(i + 1).padStart(2, '0')}</span>
                      <span className="tlPeriod">{it.period}</span>
                      <span className="tlMain">
                        <span className="tlOrg">
                          {it.org}
                          <em className="tlOps">{it.ops}</em>
                          {it.ongoing && <em className="tlLive">进行中</em>}
                        </span>
                        <span className="tlSum">{it.summary}</span>
                      </span>
                      <span className="tlPlus">{isOpen ? '−' : '+'}</span>
                    </button>

                    <div className="tlBody">
                      <div className="tlInner">
                        <ol className="tlDuties">
                          {it.duties.map((d, k) => (
                            <li key={k}>
                              <span className="dNo">{String(k + 1).padStart(2, '0')}</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ol>

                        {it.metrics && it.metrics.length > 0 && (
                          <div className="tlMetrics">
                            {it.metrics.map((m) => (
                              <div className="tlMetric" key={m.l}>
                                <b className={m.pending ? 'pending' : ''}>{m.v}</b>
                                <span>{m.l}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {it.note && <p className="tlNote">{it.note}</p>}
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      ))}
    </section>
  )
}
