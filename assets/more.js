/* the tape and the closing mark */
(() => {
const $ = i => document.getElementById(i), T = window.IBRA_T, HE = document.documentElement.lang === 'he'
const tape = $('tape')
if (tape) {
  /* two tapes from one hook, in the visitor's own units: his waist, and the shoulders the rank asks for (the app's three ratios) */
  const TH = [1.45, 1.52, 1.6], grip = $('g-t'), bs = $('b-s'), bw = $('b-w'), num = $('cm'), wv = $('wv'), tr = document.querySelector('[data-tr]')
  const MIN = +grip.getAttribute('aria-valuemin'), MAX = +grip.getAttribute('aria-valuemax'), STEP = HE ? 1 : .5, TICK = HE ? 5 : 2, BIG = HE ? 20 : 10
  const still = () => document.documentElement.classList.contains('still') || matchMedia('(prefers-reduced-motion:reduce)').matches
  const up = v => Math.ceil(v / STEP - 1e-6) * STEP, fmt = v => String(+v.toFixed(1))
  let w = 0, u = 1, waist = +grip.getAttribute('aria-valuenow'), rank = 1, seen = false, A = 0, B = 0, raf = 0, held = false
  const marks = dark => { const n = MAX * TH[2] + TICK, X = c => HE ? n * u - c * u : c * u; let o = ''; for (let c = TICK; c < n; c += TICK) { const big = c % BIG === 0; o += `<path d="M${X(c).toFixed(1)} 0V${big ? 20 : 11}" stroke="${dark}" stroke-width="${big ? 2.4 : 1.3}"/>`; if (big) o += `<text x="${X(c).toFixed(1)}" y="37" font-size="17" font-weight="900" fill="${dark}" text-anchor="middle">${c}</text>` } return `<svg width="${n * u}" height="42" aria-hidden="true">${o}</svg>` }
  const size = () => { w = tape.clientWidth; u = (w - 6) / (MAX * TH[2]); bs.innerHTML = marks('#1D1E22'); bw.innerHTML = marks('#101013'); go() }
  const draw = () => {
    raf = 0; const need = waist * TH[rank - 1], a = seen ? need : 0, b = seen ? waist : 0, k = still() ? 1 : .2
    A = Math.abs(a - A) < .05 ? a : A + (a - A) * k; B = held ? b : Math.abs(b - B) < .05 ? b : B + (b - B) * k
    bs.style.width = A * u + 'px'; bw.style.width = B * u + 'px'
    for (const [e, v, r] of [[bs, A, 16], [bw, B, 36]]) for (const t of e.querySelectorAll('text')) t.style.opacity = +t.textContent + r / u > v ? 0 : 1 /* no half figures at the end or under the handle */
    grip.style.transform = `translate(${HE ? w - 5 - B * u : 5 + B * u}px,118px)`
    if (A !== a || B !== b) go()
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(draw) }
  const say = () => { const n = fmt(up(waist * TH[rank - 1])); num.textContent = n; wv.textContent = fmt(waist); tr.textContent = T.ranks[rank]; grip.setAttribute('aria-valuenow', waist); grip.setAttribute('aria-valuetext', fmt(waist) + '. ' + tr.parentNode.textContent + ': ' + n); go() }
  const to = v => { v = Math.max(MIN, Math.min(MAX, Math.round(v / STEP) * STEP)); if (v !== waist) { waist = v; if (v % TICK === 0) try { navigator.vibrate && navigator.vibrate(6) } catch {} say() } }
  const tap = () => to(waist >= MAX ? MIN : waist + TICK)
  grip.addEventListener('pointerdown', a => { a.preventDefault(); grip.focus({ preventScroll: true }); grip.setPointerCapture(a.pointerId); let far = 0; grip.classList.add('held'); const v0 = waist, mv = b => { if (b.pointerId !== a.pointerId) return; if (Math.abs(b.clientX - a.clientX) > 4) far = held = true; if (far) to(v0 + (b.clientX - a.clientX) * (HE ? -1 : 1) / u) }, end = b => { if (b.pointerId !== a.pointerId) return; held = false; grip.classList.remove('held'); for (const t of ['pointermove', 'pointerup', 'pointercancel']) grip.removeEventListener(t, t === 'pointermove' ? mv : end); if (!far && b.type === 'pointerup') tap() }
    grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', end) })
  grip.addEventListener('click', e => { if (!e.detail) tap() })
  grip.addEventListener('keydown', e => { const d = { ArrowUp: 1, ArrowDown: -1, ArrowLeft: HE ? 1 : -1, ArrowRight: HE ? -1 : 1, PageUp: 5, PageDown: -5 }[e.key]; if (d) { e.preventDefault(); to(waist + d * STEP) } })
  addEventListener('ibra-rank', () => { rank = Math.max(1, +document.documentElement.dataset.rank || 1); say() })
  new ResizeObserver(size).observe(tape); size(); say()
  const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); seen = true; go() } }, { threshold: .5 }); io.observe(tape)
}
new IntersectionObserver(e => document.documentElement.classList.toggle('atend', e[0].isIntersecting), { threshold: .3 }).observe($('get'))
})()
