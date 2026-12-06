import { useEffect, useRef } from 'react'

export default function HeroCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const cvs = ref.current
    if (!cvs) return
    const ctx = cvs.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let last = 0
    let pts = []
    let rings = []
    let spawned = 0
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }

    const resize = () => {
      const r = cvs.parentElement.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      w = r.width || 1
      h = r.height || 1
      cvs.width = Math.floor(w * dpr)
      cvs.height = Math.floor(h * dpr)
      cvs.style.width = `${w}px`
      cvs.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const n = Math.min(130, Math.max(46, Math.floor((w * h) / 15400)))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.26,
        vy: -0.14 - Math.random() * 0.26,
        r: Math.random() * 1.6 + 0.5,
        a: Math.random() * 0.55 + 0.22,
        ph: Math.random() * Math.PI * 2,
      }))
    }

    const streak = (t) => {
      for (let i = 0; i < 3; i += 1) {
        const x = (w * (0.12 + i * 0.38) + Math.sin(t / 2600 + i) * w * 0.06)
        const len = h * (0.22 + i * 0.08)
        const y = ((t / (26 + i * 9)) % (h + len)) - len
        const g = ctx.createLinearGradient(x, y, x, y + len)
        g.addColorStop(0, 'rgba(255,60,60,0)')
        g.addColorStop(0.45, `rgba(255,70,70,${0.1 + i * 0.02})`)
        g.addColorStop(1, 'rgba(255,60,60,0)')
        ctx.strokeStyle = g
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x, y + len)
        ctx.stroke()
      }
    }

    const draw = (t) => {
      const dt = last ? Math.min(2.2, (t - last) / 16.67) : 1
      last = t
      ctx.clearRect(0, 0, w, h)

      mouse.x += (mouse.tx - mouse.x) * 0.06
      mouse.y += (mouse.ty - mouse.y) * 0.06
      const px = (mouse.x - 0.5) * 26
      const py = (mouse.y - 0.5) * 18

      streak(t)

      // 环形脉冲
      if (t - spawned > 2400) {
        spawned = t
        rings.push({ r: 0, a: 0.5 })
      }
      rings = rings.filter((rg) => rg.a > 0.01)
      rings.forEach((rg) => {
        rg.r += 2.6 * dt
        rg.a *= 0.985 ** dt
        ctx.beginPath()
        ctx.strokeStyle = `rgba(255,52,52,${rg.a})`
        ctx.lineWidth = 1.2
        ctx.arc(w * 0.62 + px, h * 0.44 + py, rg.r, 0, Math.PI * 2)
        ctx.stroke()
      })

      const arr = pts.map((p) => {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.ph += 0.004 * dt
        if (p.y < -20) {
          p.y = h + 16
          p.x = Math.random() * w
        }
        if (p.x < -20) p.x = w + 16
        if (p.x > w + 20) p.x = -16
        return { x: p.x + px, y: p.y + py, r: p.r, a: p.a, ph: p.ph }
      })

      // 连线
      for (let i = 0; i < arr.length; i += 1) {
        for (let j = i + 1; j < arr.length; j += 1) {
          const dx = arr[i].x - arr[j].x
          const dy = arr[i].y - arr[j].y
          const d2 = dx * dx + dy * dy
          if (d2 < 13200) {
            const al = (1 - d2 / 13200) * 0.2
            ctx.strokeStyle = `rgba(255,64,64,${al})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(arr[i].x, arr[i].y)
            ctx.lineTo(arr[j].x, arr[j].y)
            ctx.stroke()
          }
        }
      }

      // 粒子
      arr.forEach((p, i) => {
        const r = p.r * (1 + Math.sin(p.ph + i) * 0.14)
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5)
        g.addColorStop(0, `rgba(255,120,110,${p.a})`)
        g.addColorStop(0.4, `rgba(255,48,48,${p.a * 0.42})`)
        g.addColorStop(1, 'rgba(255,40,40,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, r * 5, 0, Math.PI * 2)
        ctx.fill()
      })

      if (!reduced && visible) raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      mouse.tx = e.clientX / window.innerWidth
      mouse.ty = e.clientY / window.innerHeight
    }

    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (visible && !reduced) {
          last = 0
          raf = requestAnimationFrame(draw)
        }
      },
      { threshold: 0.05 }
    )
    io.observe(cvs)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="heroCv" aria-hidden="true" />
}
