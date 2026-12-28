/* one set, done by the visitor, at the app's own measures: more reps than last time, press, rest */
(() => {
const $ = i => document.getElementById(i), T = window.IBRA_T, st = $('set')
const past = () => document.documentElement.classList.toggle('past', scrollY > 420); addEventListener('scroll', past, { passive: true }); past()
const get = $('get'); if (get) new IntersectionObserver(e => document.documentElement.classList.toggle('atend', e[0].isIntersecting), { threshold: .3 }).observe(get)
if (!st) return
const LAST = 7, GOAL = 8, REST = 90, hw = y => 171.5 - (y - 200) / 297 * 25.5
const quad = (a, b, s, i = 0) => { const p = (x, y) => (187.5 + s * x).toFixed(1) + ' ' + y.toFixed(1); return `M${p(1.6 + i, a + i)}L${p(hw(a) - i, a + i)}L${p(hw(b) - i, b - i)}L${p(1.6 + i, b - i)}Z` }
let reps = GOAL, no = 2, busy = false, end = 0, tick = 0
const rows = () => { const n = Math.max(GOAL, reps), h = 297 / n; let o = ''
  for (let i = 0; i < n; i++) { const b = 497 - i * h, a = b - h, k = i >= reps ? 'fill="#0E0E10" stroke="#2C2C31"' : i >= LAST ? 'fill="#292B12" stroke="#E8FF3C" stroke-width="2"' : 'fill="#36363B"'
    for (const s of [1, -1]) o += `<path ${k} d="${quad(a + .8, b - .8, s, i < LAST && i < reps ? 0 : 1)}"/>` }
  $('rows').innerHTML = o
  $('no').textContent = reps; $('la').textContent = T.last(LAST, reps); const u = $('hit'); u.setAttribute('aria-valuenow', reps); u.setAttribute('aria-valuetext', reps + ' ' + T.reps)
  $('ru').innerHTML = [2, 1, -1, -2].map(d => reps + d > 0 ? `<text x="${T.he ? 310 : 65}" y="${373 - d * 34 + 6.5}" text-anchor="${T.he ? 'end' : 'start'}" opacity="${Math.abs(d) > 1 ? .28 : .75}">${reps + d}</text>` : '').join('') }
const to = v => { v = Math.max(4, Math.min(12, v)); if (v !== reps && !busy) { reps = v; rows() } }
const hit = $('hit')
let y0 = 0, r0 = 0, moved = false
hit.addEventListener('pointerdown', e => { y0 = e.clientY; r0 = reps; moved = false; if (e.pointerType === 'mouse') hit.setPointerCapture(e.pointerId) })
hit.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !e.buttons) return; const d = (y0 - e.clientY) / (st.clientWidth / 375 * 30); if (Math.abs(d) > .3) moved = true; if (moved) to(r0 + Math.round(d)) })
hit.addEventListener('click', e => { if (moved || !e.detail) return; const b = hit.getBoundingClientRect(); to(reps + (e.clientY < b.top + b.height / 2 ? 1 : -1)) })
hit.addEventListener('keydown', e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); to(reps + d) } })
const clock = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)), y = 497 - 297 * s / REST; $('ck').textContent = (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); $('lv').setAttribute('y', y); $('lv').setAttribute('height', 497 - y); if (!s) next() }
const next = () => { clearInterval(tick); no = no > 3 ? 1 : no + 1; reps = GOAL; busy = false; st.classList.remove('isrest', 'go'); $('sn').textContent = T.set(no); rows() }
$('done').addEventListener('click', () => { if (busy) return; busy = true; st.classList.add('go'); try { navigator.vibrate && navigator.vibrate(12) } catch {}
  setTimeout(() => { const win = reps > LAST; $('lo').textContent = T.logged(reps); $('try').textContent = T.after; $('he').textContent = win ? T.win : T.ok; $('he').classList.toggle('win', win); end = Date.now() + REST * 1000; clock(); st.classList.add('isrest'); clearInterval(tick); tick = setInterval(clock, 250); $('ready').focus({ preventScroll: true }) }, 620) })
$('ready').addEventListener('click', () => { next(); $('done').focus({ preventScroll: true }) })
rows()
})()
