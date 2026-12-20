import { useEffect } from 'react'

// Site-wide scroll reveal. Tags headings, cards, list items etc. with .rv and
// reveals them with a small stagger as they enter the viewport. Elements that
// framer-motion already animates (inline opacity style) are skipped.
const SELECTOR = [
  'main h1', 'main h2', 'main h3',
  'main .card', 'main article', 'main table', 'main details',
  'main ol > li', 'main ul > li',
  'footer .grid > *'
].join(',')

export default function useAutoReveal(path) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const tagged = new WeakSet()
    let batch = 0
    let batchTimer
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e) => {
            const el = e.target
            io.unobserve(el)
            el.style.setProperty('--rv-d', `${Math.min(batch, 5) * 70}ms`)
            batch += 1
            clearTimeout(batchTimer)
            batchTimer = setTimeout(() => (batch = 0), 120)
            requestAnimationFrame(() => el.classList.add('rv-in'))
            const done = () => {
              el.classList.remove('rv', 'rv-in')
              el.style.removeProperty('--rv-d')
              el.removeEventListener('transitionend', done)
            }
            el.addEventListener('transitionend', done)
            setTimeout(done, 1600)
          })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (tagged.has(el)) return
        tagged.add(el)
        if (el.closest('[style*="opacity"]') || el.closest('nav, header') || el.classList.contains('sr-only')) return
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight * 0.9 && r.bottom > 0 && window.scrollY < 40) {
          // above the fold on first paint: gentle entrance instead of waiting
        }
        el.classList.add('rv')
        io.observe(el)
      })
    }

    const timers = [setTimeout(scan, 120), setTimeout(scan, 700), setTimeout(scan, 1800)]
    return () => {
      timers.forEach(clearTimeout)
      io.disconnect()
    }
  }, [path])
}
