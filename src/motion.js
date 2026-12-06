import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EASE = {
  out: 'expo.out',
  soft: 'power3.out',
  inOut: 'expo.inOut',
  long: 'power4.out'
}

/**
 * 全站动效：
 * 1) 首屏 opening：遮罩板 + 进度线 → 揭开 → 名字逐字压缩归位 → 正文/按钮依次进场
 * 2) 滚动：英文大标题整体进场，卡片 stagger，图片 clip reveal + 轻 parallax
 * 只在 transform / opacity / clip-path 上做动画，滚动监听用 ScrollTrigger.batch 合并。
 */
export function initMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const html = document.documentElement
  window.__motionReady = true
  html.classList.add('motion-on')

  const skipIntroNow = () =>
    window.scrollY > 60 || /[?&]static/.test(window.location.search)

  // 同一次浏览里只播完整开场；再次进入用短过渡，避免反复看到「字被切一半」
  const firstVisit = (() => {
    try {
      if (sessionStorage.getItem('fzy-intro') === '1') return false
      sessionStorage.setItem('fzy-intro', '1')
      return true
    } catch (e) {
      return true
    }
  })()

  const ctx = gsap.context(() => {
    /* ---------------- 首屏 opening ---------------- */
    const opening = document.querySelector('.opening')
    const heroBits = [
      '.heroHead .mark',
      '.heroHead .headName',
      '.heroHead .headMeta',
      '.heroHead .live'
    ]

    if (reduced || skipIntroNow()) {
      // 静态导出 / 减动效：直接给终态，不跑开场时间轴
      opening && opening.remove()
      gsap.set('.bigName .ch, .heroLede p, .cta, .scrollCue, .heroBg canvas, .heroBg .gridFloor', { clearProps: 'all' })
      gsap.set(['.heroHead .mark', '.heroHead .headName', '.heroHead .headMeta', '.heroHead .live'], { clearProps: 'all' })
      gsap.set('.rv', { clearProps: 'all' })
      gsap.set('.chMask', { clearProps: 'clipPath,overflow' })
    } else if (opening && !firstVisit) {
      opening.remove()
      const h = gsap.timeline({ defaults: { ease: EASE.long } })
      h.from('.bigName .ch', { yPercent: 45, opacity: 0, filter: 'blur(7px)', duration: 0.6, stagger: 0.05 })
        .to('.bigName .ch', { filter: 'blur(0px)', duration: 0.4 }, 0.15)
        .from(heroBits, { opacity: 0, duration: 0.4 }, 0.1)
        .from('.heroLede p, .cta, .scrollCue', { opacity: 0, y: 12, duration: 0.5, stagger: 0.06 }, 0.15)
    } else if (opening) {
      const tl = gsap.timeline({ defaults: { ease: EASE.inOut } })

      gsap.set('.openingBar i', { scaleX: 0, transformOrigin: 'left center' })

      tl.to('.openingBar i', { scaleX: 1, duration: 0.55, ease: 'power2.inOut' })
        .from('.openingMark span', { yPercent: 120, opacity: 0, duration: 0.5, stagger: 0.05, ease: EASE.long }, 0.03)
        .to('.openingMark span', { yPercent: -120, opacity: 0, duration: 0.32, stagger: 0.03, ease: 'power2.in' }, '+=0.05')
        .to('.openingBar', { opacity: 0, duration: 0.3 }, '<')
        .to('.openingPanel', {
          yPercent: -101,
          duration: 0.7,
          stagger: 0.05,
          ease: EASE.inOut
        }, '-=0.1')
        .set(opening, { display: 'none' })
        .add(heroIn(), '-=0.45')


      function heroIn() {
        const h = gsap.timeline({ defaults: { ease: EASE.long } })
        h.from('.heroBg canvas, .heroBg .gridFloor', { opacity: 0, scale: 1.1, duration: 1.9, ease: EASE.soft }, 0)
          // 遮罩用 clip-path 揭开，终态回到 none，静止后不会切到任何笔画
          .from('.bigName .ch', {
            yPercent: 42,
            opacity: 0,
            filter: 'blur(10px)',
            duration: 0.95,
            stagger: 0.075,
            ease: EASE.long
          }, 0.02)
          .to('.bigName .ch', { filter: 'blur(0px)', duration: 0.55, stagger: 0.05 }, 0.35)
          .set('.bigName .ch', { clearProps: 'filter,opacity,transform' }, 1.5)
          .from(heroBits, { y: -16, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.42)
          .from('.heroLede p', {
            y: 26,
            opacity: 0,
            clipPath: 'inset(0 0 100% 0)',
            duration: 1.1,
            stagger: 0.1
          }, 0.6)
          .from('.cta', {
            clipPath: 'inset(0 100% 0 0)',
            x: -8,
            duration: 0.85,
            ease: EASE.inOut
          }, 0.95)
          .from('.scrollCue', { opacity: 0, y: 10, duration: 0.8 }, 1.1)
        return h
      }
    }

    /* ---------------- 通用：字符级遮罩工具 ---------------- */
    // 标题用 clipPath 从下往上揭开，同时带一点位移和倾斜
    const revealHead = (head) => {
      const no = head.querySelector('.secNo')
      const title = head.querySelector('.secTitle')
      const en = head.querySelector('.secEn')
      const desc = head.querySelector('.secDesc')
      const line = head

      const t = gsap.timeline({
        scrollTrigger: { trigger: head, start: 'top 84%', once: true }
      })
      gsap.set(line, { '--headLine': 0 })

      if (no) t.from(no, { opacity: 0, x: -14, duration: 0.9, ease: EASE.soft }, 0)
      if (title) {
        t.from(title, {
          yPercent: 62,
          clipPath: 'inset(-10% -5% 100% -5%)',
          opacity: 0.2,
          duration: 1.5,
          ease: EASE.long
        }, 0.05)
      }
      if (en) t.from(en, { opacity: 0, y: 16, letterSpacing: '0.6em', duration: 1.3, ease: EASE.soft }, 0.25)
      if (desc) t.from(desc, { opacity: 0, y: 18, duration: 1.1, ease: EASE.soft }, 0.4)
      return t
    }

    document.querySelectorAll('.secHead').forEach(revealHead)

    /* ---------------- 每张卡片 / 每行：stagger 进场 ---------------- */
    const revealTargets = gsap.utils.toArray('.rv')

    ScrollTrigger.batch(revealTargets, {
      start: 'top 88%',
      once: true,
      batchMax: 6,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 1.25,
          stagger: 0.12,
          ease: EASE.soft,
          overwrite: true
        })
      }
    })

    /* ---------------- 时间轴小标题 ---------------- */
    gsap.utils.toArray('.tlGroupHead').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 22,
        duration: 1,
        ease: EASE.soft,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      })
      const lineEl = el.querySelector('.tlGroupLine') || null
      if (lineEl) {
        gsap.from(lineEl, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.4,
          ease: EASE.inOut,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true }
        })
      }
    })

    /* ---------------- 运营区配图：clip reveal + 轻 parallax ---------------- */
    gsap.utils.toArray('.opImg').forEach((imgWrap) => {
      const img = imgWrap.querySelector('img')
      if (!img) return
      gsap.fromTo(img,
        { clipPath: 'inset(0 0 100% 0)', scale: 1.18 },
        {
          clipPath: 'inset(0 0 0% 0)',
          scale: 1,
          duration: 1.6,
          ease: EASE.long,
          scrollTrigger: { trigger: imgWrap, start: 'top 86%', once: true }
        }
      )
      gsap.fromTo(img, { yPercent: -5 }, {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: imgWrap,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8
        }
      })
    })

    /* ---------------- 首屏背景：滚动视差 ---------------- */
    gsap.to('.heroBg', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
    })
    gsap.to('.heroMain', {
      yPercent: -8,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
    })

    /* ---------------- 编号轻漂移，制造纵深 ---------------- */
    gsap.utils.toArray('.secNo').forEach((el) => {
      gsap.fromTo(el, { y: 0 }, {
        y: -26,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
      })
    })

    /* ---------------- 联系页大字：整段揭开 ---------------- */
    const cTitle = document.querySelector('.cTitle')
    if (cTitle) {
      gsap.from(cTitle, {
        yPercent: 30,
        clipPath: 'inset(0 0 100% 0)',
        opacity: 0.2,
        duration: 1.6,
        ease: EASE.long,
        scrollTrigger: { trigger: cTitle, start: 'top 88%', once: true }
      })
    }

    const cRows = gsap.utils.toArray('.cRow')
    if (cRows.length) {
      gsap.from(cRows, {
        opacity: 0,
        y: 26,
        duration: 1.1,
        stagger: 0.14,
        ease: EASE.soft,
        scrollTrigger: { trigger: '.cRows', start: 'top 88%', once: true }
      })
    }

    /* ---------------- 底部大字跑马灯随滚动加速 ---------------- */
    const track = document.querySelector('.marqTrack')
    if (track) {
      gsap.fromTo(track, { xPercent: 0 }, {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: 1 }
      })
    }

    ScrollTrigger.refresh()
  })

  return () => {
    ctx.revert()
    html.classList.remove('motion-on')
  }
}
