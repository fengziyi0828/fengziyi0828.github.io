import { useCallback, useEffect } from 'react'
import Cursor from './components/Cursor.jsx'
import LeftNav from './components/LeftNav.jsx'
import TopNav from './components/TopNav.jsx'
import Hero from './components/Hero.jsx'
import Timeline from './components/Timeline.jsx'
import OpsRail from './components/OpsRail.jsx'
import Bento from './components/Bento.jsx'
import Contact from './components/Contact.jsx'
import { initMotion } from './motion.js'

export default function App() {
  const onJump = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    window.scrollTo({ top: el.id === 'top' ? 0 : el.offsetTop - 58, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const cleanup = initMotion()
    return cleanup
  }, [])

  return (
    <>
      {/* 开场遮罩：三块竖向面板 + 标记 + 进度条，揭开后进入首屏 */}
      <div className="opening" aria-hidden="true">
        <span className="openingPanel" />
        <span className="openingPanel" />
        <span className="openingPanel" />
        <span className="openingMark">
          <span>FZ</span>
          <span>2026</span>
        </span>
        <span className="openingBar">
          <i />
        </span>
      </div>

      <Cursor />
      <div className="bgNoise" aria-hidden="true" />
      <div className="pageBg" aria-hidden="true">
        <span className="p1" />
        <span className="p2" />
        <span className="p3" />
        <span className="pRule" />
        <span className="pScan" />
      </div>
      <TopNav onJump={onJump} />
      <LeftNav onJump={onJump} />
      <main>
        <Hero onJump={onJump} />
        <Timeline />
        <OpsRail />
        <Bento />
        <Contact onTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
      </main>
    </>
  )
}
