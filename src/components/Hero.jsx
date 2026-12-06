import { PROFILE } from '../data.js'
import Reveal from './Reveal.jsx'
import HeroCanvas from './HeroCanvas.jsx'

export default function Hero({ onJump }) {
  return (
    <section className="hero" id="top">
      <div className="heroBg" aria-hidden="true">
        <span className="glow g1" />
        <span className="glow g2" />
        <span className="gridFloor" />
        <span className="ring g3" />
        <span className="scanBar" />
        <span className="diag" />
        <span className="diag d2" />
        <HeroCanvas />
      </div>

      <header className="heroHead">
        <span className="mark">FZ</span>
        <span className="headName">{PROFILE.name}</span>
        <span className="headMeta">
          {PROFILE.school} · {PROFILE.major}
        </span>
        <span className="live">
          <i /> OPEN FOR OFFER
        </span>
      </header>

      <div className="heroMain">
        <h1 className="bigName">
          <span className="chMask">
            <span className="ch" data-t="冯">冯</span>
          </span>
          <span className="chMask">
            <span className="ch outline" data-t="子">子</span>
          </span>
          <span className="chMask">
            <span className="ch" data-t="溢">溢</span>
          </span>
        </h1>

        <div className="heroSide">
          <div className="heroLede">
            <p>拥有一年工作经验：三段实习（用户运营、数据运营、市场运营）加一段自媒体账号从 0 到 1，深耕数据与运营两大赛道。</p>
            <p>习惯先把目标拆成指标和动作，再用数据盯住过程；能熟练使用 Agent 与 vibe coding 搭出自己的运营工作台，把取数、对账、报表这些重复动作交给工具跑。</p>
            <p>数据侧用数据透视表、SQL 做日常监控，用 Python 把重复的取数和报表流程自动化；沟通侧能跟用户把话聊透，执行力与复盘能力突出。</p>
          </div>
        </div>
      </div>

      <footer className="heroFoot">
        <button className="cta" type="button" onClick={() => onJump('contact')} data-hot="1">
          call me
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>

        <div className="scrollCue">
          <span>SCROLL</span>
          <i />
        </div>
      </footer>
    </section>
  )
}
