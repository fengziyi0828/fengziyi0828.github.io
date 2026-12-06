import { useEffect } from 'react'

export default function Cursor() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const ring = document.getElementById('curRing')
    const dot = document.getElementById('curDot')
    if (!ring || !dot) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0

    // 初始就对齐到画面中心，避免第一次移动前停在左上角
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`

    const move = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`
      const t = e.target
      const hot = t && t.closest && t.closest('a, button, [data-hot]')
      ring.classList.toggle('hot', !!hot)
      document.body.classList.toggle('hot-cursor', !!hot)
    }

    const loop = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    document.body.classList.add('has-cursor')

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div id="curRing" className="curRing" aria-hidden="true">
        <i className="c1" />
        <i className="c2" />
        <i className="c3" />
        <i className="c4" />
      </div>
      <div id="curDot" className="curDot" aria-hidden="true" />
    </>
  )
}
