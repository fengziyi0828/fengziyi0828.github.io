import { PROFILE } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Contact({ onTop }) {
  return (
    <section className="contact" id="contact">
      <div className="marq" aria-hidden="true">
        <div className="marqTrack">
          <span>call me · call me · call me · call me ·</span>
          <span>call me · call me · call me · call me ·</span>
        </div>
      </div>

      <div className="contactInner">
        <Reveal>
          <div className="cTop">
            <span className="secNo">05</span>
            <span className="cEn">CONTACT / 2026</span>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="cTitle">
            找一个
            <br />
            能把事做成的人
          </h2>
        </Reveal>

        <div className="cRows">
          <a className="cRow" href={`tel:${PROFILE.phone.replace(/-/g, '')}`} data-hot="1">
            <span className="cK">PHONE</span>
            <span className="cV">{PROFILE.phone}</span>
            <span className="cA">拨打 →</span>
          </a>
          <a className="cRow" href={`mailto:${PROFILE.email}`} data-hot="1">
            <span className="cK">EMAIL</span>
            <span className="cV">{PROFILE.email}</span>
            <span className="cA">写信 →</span>
          </a>
          <div className="cRow static">
            <span className="cK">WECHAT</span>
            <span className="cV">{PROFILE.wechat}</span>
            <span className="cA">加好友 →</span>
          </div>
        </div>

        <footer className="cFoot">
          <span>{PROFILE.name} · 用户运营 / 数据运营 / 市场运营 / 新媒体运营</span>
          <span>{PROFILE.school} / {PROFILE.major}</span>
          <button type="button" onClick={onTop} data-hot="1">BACK TO TOP ↑</button>
        </footer>
      </div>
    </section>
  )
}
