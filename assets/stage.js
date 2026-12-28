/* IBRA home: one steel object, zoomed out from a rep to a body.
   Everything on the stage is the same split slab. No library, no idle loop: it draws only when something moves. */
(() => {
const $ = i => document.getElementById(i), doc = document.documentElement
const story = $('story'), pin = $('pin'), cv = $('cv')
if (!story || !cv || !cv.getContext) return doc.classList.remove('grow')
const g = cv.getContext('2d'), HE = doc.lang === 'he', T = window.IBRA_T
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t
const sm = (v, a, b) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const back = t => { t = cl(t) - 1; return 1 + 2.1 * t ** 3 + 1.1 * t * t }
const mq = matchMedia('(prefers-reduced-motion:reduce)')
let still = mq.matches || (() => { try { return localStorage.still === '1' } catch { return false } })()

/* ---------- layout ---------- */
const N = 12, WEEK = 4, OUT = 5, SEAM = 3, WAIST = 11 /* the V ends in a waist, like the mark, not in a point */
const LEN = [.95, 1.45, 1.45, 1.9, 1.15], S = LEN.reduce((a, l) => [...a, a[a.length - 1] + l], [0])
let W = 0, H = 0, D = 1, wide = false, R = [], Z = 1 /* a very large screen gets a larger object */
const panels = [...document.querySelectorAll('#pin .p')]
const two = matchMedia('(min-width:900px),(min-width:560px) and (max-height:500px)')
const measure = () => {
  panels.forEach(p => p.style.transform = '')
  W = pin.clientWidth; H = pin.clientHeight; wide = two.matches; Z = W >= 1800 && H >= 900 ? 1.35 : 1; D = Math.min(W * H > 2e6 ? 1.5 : 3, devicePixelRatio || 1)
  story.style.height = (S[5] + 1) * H + 'px'
  document.querySelectorAll('#story .an').forEach(a => a.style.top = (S[+a.dataset.b] + .62) * H + 'px')
  cv.width = W * D; cv.height = H * D
  const x0 = Math.max(24, W / 2 - 600)
  R = panels.map((p, k) => {
    const box = p.querySelector('.t').getBoundingClientRect(), base = pin.getBoundingClientRect().top
    const foot = p.querySelector('.f'), fb = foot ? foot.getBoundingClientRect().top - base : H
    if (wide) { const side = Math.max(20, Math.min(72, W * .05)), e = Math.max(16, (W - 1200 * Z) / 2) + side, w = Math.min(700 * Z, W * .43, W * .5 - e - 14) /* from the page margin to the words: the handle passes neither */; return { cx: HE ? e + w / 2 : W - e - w / 2, w, y: k ? Math.max(72, H * .15) : Math.max(122, H * .19), h: Math.min(H * .72, 680 * Z, H - Math.max(k ? 72 : 122, H * (k ? .15 : .19)) - (k ? 16 : 56)) } }
    const y = box.bottom - base + (k ? 26 : 74), b = fb - (k ? 24 : 46), up = k || H < 700 ? 0 : 10
    return { cx: W / 2, w: Math.min(W - 40, 420), y: y + up, h: Math.max(96, b - y - up) }
  })
}

/* ---------- the V: the visitor's choice drives its width everywhere ---------- */
const RMIN = 1.3, RMAX = 1.64, TH = [1.45, 1.52, 1.6]
let ratio = 1.45
const hwOf = (r, w) => (w / 2 - (wide ? 24 : 22)) * mix(.64, 1, (r - RMIN) / (RMAX - RMIN))
const layers = (n, r, hw, gap, k = 1) => { /* k: the last scene shows the same V larger */
  hw *= k; const wa = WAIST * k, h = Math.min(r.h, Math.min(r.h, r.w * .74) * k), y = r.y + (r.h - h) * (wide ? .5 : .46), o = []
  const at = i => i / n, half = v => mix(hw, wa, v / h)
  for (let i = 0; i < n; i++) {
    const b = h - h * at(i) - (i ? gap / 2 : 0), a = h - h * at(i + 1) + (i < n - 1 ? gap / 2 : 0)
    o.push({ cx: r.cx, y0: y + a, y1: y + b, wt: half(a), wb: half(b), m: 0, a: 1 })
  }
  o.top = y; o.h = h; o.hw = hw; o.wa = wa; return o
}
const block = r => {
  const w = Math.min(r.w / 2, wide ? 215 * Z : 180), h = Math.min(r.h, wide ? 470 * Z : 400), y = r.y + (r.h - h) / 2
  return { cx: r.cx, y0: y, y1: y + h, wt: w, wb: w * .9 }
}
const cut = (b, n, i, gap) => {
  const f = v => mix(b.wt, b.wb, v), v0 = 1 - (i + 1) / n, v1 = 1 - i / n, h = b.y1 - b.y0
  return { cx: b.cx, y0: b.y0 + h * v0 + (i < n - 1 ? gap / 2 : 0), y1: b.y0 + h * v1 - (i ? gap / 2 : 0), wt: f(v0), wb: f(v1), m: 0, a: 1 }
}
const tw = (a, b, t) => ({ cx: mix(a.cx, b.cx, t), y0: mix(a.y0, b.y0, t), y1: mix(a.y1, b.y1, t), wt: mix(a.wt, b.wt, t), wb: mix(a.wb, b.wb, t), m: mix(a.m, b.m, t), a: mix(a.a, b.a, t) })

/* ---------- matte steel ---------- */
const brush = document.createElement('canvas'); brush.width = 320; brush.height = 128
{ const b = brush.getContext('2d'); let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647
  for (let i = 0; i < 520; i++) { b.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${.005 + rnd() * .014})`; b.fillRect(rnd() * 320 - 60, rnd() * 128, 60 + rnd() * 260, .6 + rnd() * .8) } }
let grain, light = .3
/* m: -1 graphite, 0 steel, 1 lime */
const ST = [163, 166, 175], SB = [122, 125, 135], GT = [58, 58, 64], GB = [48, 48, 53], L = [232, 255, 60], LB = [214, 238, 44]
const tone = (m, a, b, c) => { const p = m < 0 ? a : c, t = Math.abs(m); return 'rgb(' + b.map((v, i) => Math.round(mix(v, p[i], t))) + ')' }
const quad = (s, x, dy = 0) => { g.beginPath(); g.moveTo(s.cx + x * SEAM, s.y0 + dy); g.lineTo(s.cx + x * Math.max(SEAM, s.wt), s.y0 + dy); g.lineTo(s.cx + x * Math.max(SEAM, s.wb), s.y1 + dy); g.lineTo(s.cx + x * SEAM, s.y1 + dy); g.closePath() }
const slab = (s, i = 0, depth = 7, flat = 0) => { /* flat 1: only the bottom lip, no side */
  if (s.a <= .01 || s.y1 < -60 || s.y0 > H + 60 || s.y1 - s.y0 < .4) return
  g.globalAlpha = cl(s.a)
  const d = Math.min(depth, (s.y1 - s.y0) * .2)
  for (const x of [1, -1]) {
    const q = s.dx ? { ...s, cx: s.cx + s.dx } : s
    if (d > .5) {
      g.beginPath(); g.moveTo(q.cx + x * SEAM, q.y1); g.lineTo(q.cx + x * q.wb, q.y1); const ex = mix(q.wt, q.wb, flat), ey = mix(q.y0, q.y1, flat); g.lineTo(q.cx + x * ex, ey); g.lineTo(q.cx + x * ex, ey + d); g.lineTo(q.cx + x * q.wb, q.y1 + d); g.lineTo(q.cx + x * SEAM, q.y1 + d); g.closePath()
      g.fillStyle = s.m > .5 ? '#8c9a1e' : s.m < -.5 ? '#1b1b1f' : '#34363d'; g.fill()
    }
    quad(q, x); const v = g.createLinearGradient(0, q.y0, 0, q.y1); v.addColorStop(0, tone(s.m, GT, ST, L)); v.addColorStop(1, tone(s.m, GB, SB, LB)); g.fillStyle = v; g.fill()
    if (s.m < .6) {
      g.fillStyle = grain; g.fill()
      const w = Math.max(q.wt, 40), c = q.cx + (light * 2 - 1) * w * 1.25 + (i % 3 - 1) * w * .05, k = g.createLinearGradient(c - w * .62, 0, c + w * .62, 0)
      k.addColorStop(0, 'rgba(255,255,255,0)'); k.addColorStop(.5, `rgba(255,255,255,${s.m < -.5 ? .07 : .2})`); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fill()
    }
    g.fillStyle = s.m > .5 ? 'rgba(255,255,255,.55)' : `rgba(255,255,255,${s.m < -.5 ? .13 : .42})`
    g.fillRect(x > 0 ? q.cx + SEAM : q.cx - q.wt, q.y0, Math.max(0, q.wt - SEAM), 1)
  }
  g.globalAlpha = 1
}
const ghost = (s, c, w = 1.2, fill) => { if (s.a <= .01) return; g.globalAlpha = cl(s.a); g.lineJoin = 'miter'; for (const x of [1, -1]) { quad(s, x); if (fill) { g.fillStyle = fill; g.fill() } g.strokeStyle = c; g.lineWidth = w; g.stroke() } g.globalAlpha = 1 }
const glow = (x, y, r, c) => { const k = g.createRadialGradient(x, y, 4, x, y, r); k.addColorStop(0, c); k.addColorStop(1, 'rgba(10,10,12,0)'); g.fillStyle = k; g.fillRect(x - r, y - r, 2 * r, 2 * r) }
const outline = (v, hw, a, c, w) => { if (a <= .01) return; g.globalAlpha = cl(a); g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'miter'; for (const x of [1, -1]) { g.beginPath(); g.moveTo(v[0].cx + x * SEAM, v.top); g.lineTo(v[0].cx + x * hw, v.top); g.lineTo(v[0].cx + x * (v.wa || WAIST), v.top + v.h); g.stroke() } g.globalAlpha = 1 }

/* ---------- state the visitor changes ---------- */
let built = 0, buildAt = 0, drag = null, reps = 7, repT = 7, repLock = 0, pull = 0, pullT = 0, gone = false, used = { v: 0, r: 0, w: 0 }
let P = 0, want = 0, raf = 0, kick = 0, nudge = 0
const grips = { v: $('g-v'), v2: $('g-v2'), r: $('g-r'), w: $('g-w') }
const place = (e, x, y, a) => { e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; e.style.opacity = a; e.style.pointerEvents = a > .6 ? 'auto' : 'none' }
const buzz = n => { try { navigator.vibrate && navigator.vibrate(n) } catch {} }

const draw = now => {
  raf = 0; let live = false
  const s0 = P; P = still ? want : P + (want - P) * .2; if (Math.abs(want - P) < .0006) P = want; else live = true
  if (still) { const k = beatOf(P); P = [0, S[1] + LEN[1] * .8, S[2] + LEN[2] * .8, S[3] + LEN[3] * .42, S[4] + LEN[4] * .96][k] }
  const k = beatOf(P), q = i => (P - S[i]) / LEN[i]
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H)
  grain = grain || g.createPattern(brush, 'repeat')
  light = mix(light, cl(.22 + (P * .37 % 1) * .7 + tilt, 0, 1), still ? 1 : .12)
  if (Math.abs(ratio - ratioT) > .0004) { ratio = drag || still ? ratioT : mix(ratio, ratioT, .25); live = true } else ratio = ratioT
  repT = drag === 'r' ? repT : Math.round(repT); if (Math.abs(reps - repT) > .003) { reps = still ? repT : mix(reps, repT, .34); live = true } else reps = repT
  if (Math.abs(pull - pullT) > .002) { pull = still ? pullT : mix(pull, pullT, .24); live = true } else pull = pullT
  const Vk = r => ({ hw: hwOf(ratio, r.w) })
  for (const e of Object.values(grips)) place(e, -200, -200, 0)

  /* zoom 0>1: the top layer of the body becomes one set */
  const z1 = sm(q(1), -.1, .24), z2 = sm(q(2), -.12, .2), z3 = sm(q(3), -.12, .16), z4 = sm(q(4), -.12, .12)
  const cxGlow = R[k].cx, cyGlow = R[k].y + R[k].h * .45
  glow(cxGlow, cyGlow, Math.max(R[k].w, R[k].h) * .8, 'rgba(150,160,185,.10)')

  if (z1 < 1) { /* ===== the choice ===== */
    const hw = Vk(R[0]).hw, v = layers(N, R[0], hw, 2.5), b = block(R[1]), t = z1, top = v[N - 1]
    const el = still ? 9 : (now - buildAt) / 1000; let all = true
    const ink = 1 - sm(t, 0, .25)
    const nd = nudge ? Math.sin(cl((now - nudge) / 900) * Math.PI * 2) * 9 * (1 - cl((now - nudge) / 900)) : 0; if (nudge && now - nudge < 900) live = true
    if (ink > 0) { /* a caliper: the bar over the shoulders, the mark under the waist */
      const c = v[0].cx, x = hw + nd, y = v.top - 37, b = v.top + v.h; g.globalAlpha = ink; g.fillStyle = '#fff'
      for (const s of [1, -1]) g.fillRect(c + s * x - (s > 0 ? 2 : 0), y, 2, 33)
      const f = wide ? 19 : 16; g.font = `800 ${f}px Heebo,sans-serif`; g.textAlign = 'center'; g.direction = HE ? 'rtl' : 'ltr'; let lb = used.v ? T.sh : T.pl, tw = g.measureText(lb).width / 2 + 12; if (tw > x - 26) { lb = T.sh; tw = g.measureText(lb).width / 2 + 12 }
      if (x - 24 > tw) { g.fillRect(c - x + 22, y - 1, x - 22 - tw, 2); g.fillRect(c + tw, y - 1, x - 22 - tw, 2) }
      g.fillText(lb, c, y + f * .36); g.fillStyle = '#C9C9D0'
      g.fillText(T.wa, c, b + 13 + f); g.globalAlpha = 1 }
    if (drag === 'v' || built < N) outline(v, hw, ink, drag === 'v' ? '#E8FF3C' : 'rgba(232,255,60,.85)', 2)
    const T1 = tw(top, b, t), sx = T1.wt / top.wt, sy = (T1.y1 - T1.y0) / (top.y1 - top.y0)
    v.forEach((l, i) => {
      const age = drag === 'v' ? (i < 3 ? 1 : 0) : i < built ? 1 : cl((el - .05 - (i - built) * .075) / .34); if (age < 1) { all = false; if (age > 0) live = true }
      const f = still ? (age > 0 ? 1 : 0) : back(age), m = i === N - 1 ? 1 : 0
      if (t > 0 && i === N - 1) return
      const y = o => T1.y0 + (o - top.y0) * sy
      const o = t > 0 ? { cx: T1.cx, y0: y(l.y0), y1: y(l.y1), wt: l.wt * sx, wb: l.wb * sx, m, a: 1 - sm(t, .3, .9) } : { ...l, m, a: cl(age * 4) }
      const fall = t > 0 ? 0 : (1 - f) * -(l.y0 - v.top + 90) * (i / N + .35)
      o.y0 += fall; o.y1 += fall; slab(o, i, 7 * mix(1, 1.4, t))
    })
    if (t > 0) slab({ ...T1, m: mix(1, 0, sm(t, .2, .8)), a: 1 }, N, 7)
    if (all && drag !== 'v' && built < N) { built = N; live = true; if (used.v) buzz(18) } /* one more frame: the outline goes */
    if (!all) live = true
    if (t < .02) { place(grips.v, v[0].cx + hw + nd, v.top - 37, 1); place(grips.v2, v[0].cx - hw - nd, v.top - 37, 1) }
  } else if (z2 < 1) { /* ===== one set ===== */
    const b = block(R[1]), split = sm(q(1), .22, .4), t = z2, wk = layers(WEEK, R[2], Vk(R[2]).hw, 5), tip = wk[0]
    if (t > .6) wk.forEach((l, i) => i && ghost({ ...l, a: sm(t, .6, .95) }, i === 1 ? 'rgba(232,255,60,.8)' : 'rgba(255,255,255,.2)', i === 1 ? 1.6 : 1.1, i === 1 ? 'rgba(232,255,60,.07)' : 0))
    const auto = used.r ? 0 : sm(q(1), .6, .74), rp = Math.max(reps, 7 + auto), G = Math.max(8, rp), B = tw(b, tip, t)
    const gap = 3 * split * (1 - sm(t, 0, .5)), dk = -split * (1 - sm(t, .1, .7))
    for (let i = 0; i < Math.ceil(G - .002); i++) {
      const c = cut(B, G, i, gap), has = cl(rp - i), nw = i >= 7
      if (has < .999 && split > .4 && t < .3) ghost({ ...c, a: split * (1 - t * 3) }, 'rgba(232,255,60,.85)', 1.6, 'rgba(232,255,60,.09)')
      if (has > .001) { const o = has < 1 ? { ...c, y0: c.y1 - (c.y1 - c.y0) * has } : c; slab({ ...o, m: nw ? mix(mix(-1, 1, sm(has, .3, 1)), 0, sm(t, .3, .9)) : dk, a: nw ? 1 : 1 }, 3, gap > 2 ? 0 : 7) }
    }
    const ta = split * (1 - sm(t, 0, .22))
    if (ta > .01) { const n = Math.round(rp), y = b.y1 - (b.y1 - b.y0) * .2, z = Math.min(wide ? 210 * Z : 176, (b.y1 - b.y0) * .5); g.globalAlpha = ta; g.fillStyle = '#fff'; g.textAlign = 'center'; g.direction = 'ltr'; g.font = `900 ${z}px Heebo,sans-serif`; g.fillText(n, b.cx, y)
      g.font = `800 ${wide ? 22 : 19}px Heebo,sans-serif`; const w = z * (n > 9 ? .6 : .32) + 16; g.direction = HE ? 'rtl' : 'ltr'; g.textAlign = HE ? 'right' : 'left'; g.fillText(T.reps, b.cx + (HE ? -w : w), y); g.globalAlpha = 1 }
    if (t < .05 && split > .3) { const y = b.y1 - (b.y1 - b.y0) * rp / G; const c8 = (b.y1 - b.y0) / 8, low = c8 < 48; pin.classList.toggle('low', low); grips.r.style.setProperty('--c', c8 / 2 + 'px'); place(grips.r, b.cx + b.wt * (low ? .76 : .62), y, cl((split - .3) * 3)) }
    pin.classList.toggle('beat8', rp >= 7.6); grips.r.setAttribute('aria-valuenow', Math.round(rp))
  } else if (z3 < 1) { /* ===== a week ===== */
    const v = layers(WEEK, R[2], Vk(R[2]).hw, 5), t = z3, tip = layers(N, R[3], Vk(R[3]).hw, 2.5)[0], tb = { ...tip, m: 0, a: 1 }
    const a0 = [0, .2, .36, .52], done = sm(q(2), .66, .72)
    let c = 1
    v.forEach((l, i) => {
      const f = i ? cl((q(2) - a0[i]) / .13) : 1, to = cut(tb, WEEK, i, 0), full = f >= 1
      if (f > .6) c = i + 1
      if (!full) ghost({ ...l, a: 1 }, i === c ? 'rgba(232,255,60,.8)' : 'rgba(255,255,255,.2)', i === c ? 1.6 : 1.1, i === c ? 'rgba(232,255,60,.07)' : 0)
      if (f <= 0) return
      const y = (1 - back(f)) * -170, o = tw({ ...l, y0: l.y0 + y, y1: l.y1 + y, a: cl(f * 4), m: i === 3 ? sm(f, .75, 1) : 0 }, to, t)
      slab(o, i, mix(8, 2, t))
    })
    say('wk', T.wk(c)); pin.classList.toggle('full', done > .5)
  } else { /* ===== weeks, and the body that was chosen ===== */
    const p3 = q(3), p4 = q(4), one = sm(p4, .5, .66), lit = i => sm(p4, .58 + i * .016, .68 + i * .016), r = tw2(R[3], R[4], z4), h0 = Vk(r).hw, big = Math.min(r.w / 2 / h0, r.h / Math.min(r.h, r.w * .74)), v = layers(N, r, h0, 2.5 * (1 - one), mix(1, big, sm(p4, .3, .62))), hw = v.hw
    const auto = used.w ? 0 : sm(p3, .56, .72), off = Math.max(pull, gone ? 1 : 0, auto), sh = still ? (off > .9 ? 1 : 0) : gone ? drop(now) : sm(auto, .8, 1) * (used.w ? 0 : 1)
    if (gone && sh < 1) live = true
    const up = (i) => i < 7 ? cl((p3 - .1 - i * .035) / .1) : cl((p4 + .06 - (i - 7) * .062) / .13)
    const fin = sm(p4, .56, .8)
    outline(v, hw, sm(p3, .02, .14) * .9, `rgba(232,255,60,${mix(.34, 1, fin)})`, mix(1.4, 2.4, fin))
    let c = 0
    v.forEach((l, i) => {
      const f = i ? up(i) : 1; if (f <= 0) return
      const fall = (1 - back(f)) * -150, dp = 7 * (1 - one * (i ? 1 : 0))
      if (i < 7) { /* week OUT leaves, the ones above it come down, and one more is laid on top */
        if (i === OUT) { const x = off * (r.w * .5 + hw) + (off > 0 ? 0 : 0) + (f >= 1 && !off ? 0 : 0), e = { ...l, dx: x, a: 1 - sm(off, .55, 1), m: lit(i) }; e.y0 += fall; e.y1 += fall; slab(e, i, dp); c++; return }
        if (i > OUT) { const o = tw({ ...l, m: lit(i), a: 1 }, { ...v[i - 1], m: lit(i - 1), a: 1 }, back(sh)); o.y0 += fall; o.y1 += fall; slab(o, i, dp); c++; return }
      }
      c++
      slab({ ...l, y0: l.y0 + fall, y1: l.y1 + fall, m: Math.max(i === N - 1 ? sm(f, .75, 1) : 0, lit(i)), a: cl(f * 4) }, i, dp, one)
    })
    if (sh > 0) { const f = cl((sh - .35) / .65), l = v[6]; if (f > 0) { const y = (1 - back(f)) * -150; slab({ ...l, y0: l.y0 + y, y1: l.y1 + y, m: Math.max(1 - sm(p4, -.1, 0), lit(6)), a: cl(f * 4) }, 6, 7 * (1 - one)) } }
    if (z4 < .3 && p3 > .36 && (gone || off < .02 + pull)) { const l = v[OUT]; place(grips.w, l.cx + (HE ? -1 : 1) * 0 + l.wt + (gone ? 0 : pull) * (r.w * .5 + hw) + 6, (l.y0 + l.y1) / 2 + 2, gone && !grips.w.matches(':focus-visible') ? 0 : sm(p3, .36, .42) * (1 - z4 * 3)) }
    pin.classList.toggle('out', off > .55)
    if (fin > .3) glow(r.cx, v.top + v.h * .3, r.w * .7, `rgba(232,255,60,${.13 * fin})`)
  }

  if (k !== 1) pin.classList.remove('beat8')
  panels.forEach((p, i) => { const a = i ? sm(q(i), .02, .12) * (i < 4 ? 1 - sm(q(i), .88, .97) : 1) : 1 - sm(q(0), .7, .9); const o = still ? (i === k ? 1 : 0) : a
    p.style.opacity = o; p.style.transform = still ? '' : `translateY(${((i && q(i) < .5 ? 1 - a : 0) * 22).toFixed(1)}px)`; p.classList.toggle('on', o > .5) })
  if (live || drag) go()
}
let words = {}
const say = (id, t) => { if (words[id] !== t) { words[id] = t; const e = $(id); if (e) e.textContent = t } }
const tw2 = (a, b, t) => ({ cx: mix(a.cx, b.cx, t), w: mix(a.w, b.w, t), y: mix(a.y, b.y, t), h: mix(a.h, b.h, t) })
const drop = now => cl((now - kick) / 620)
const beatOf = s => { let k = 0; while (k < 4 && s >= S[k + 1] - .02) k++; return k }
const go = () => { if (!raf) raf = requestAnimationFrame(draw) }
let tilt = 0, ratioT = ratio
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tilt = (e.clientX / W - .5) * .3; if (story.getBoundingClientRect().bottom > 0) go() } }, { passive: true })
const onScroll = () => { want = cl(-story.getBoundingClientRect().top / (H || 1), 0, S[5]); if (want < S[3] - .4 && gone && !drag) { gone = false; pull = pullT = 0; used.w = 0; pin.classList.remove('used-w') } doc.classList.toggle('past', want >= S[5]); if (P !== want || story.getBoundingClientRect().bottom > 0) go() }

/* ---------- hands ---------- */
const all = (q, t) => document.querySelectorAll(q).forEach(e => e.textContent = t)
const readout = () => { const p = Math.round((ratioT - 1) * 100), i = TH.filter(h => ratioT >= h - .001).length; all('[data-pct]', p + '%'); all('[data-rk]', T.ranks[i]); grips.v.setAttribute('aria-valuenow', p); grips.v.setAttribute('aria-valuetext', T.say(p, T.ranks[i])); if (used.v) { doc.dataset.rank = i; dispatchEvent(new Event('ibra-rank')) } say('pick', T.pick(p)); return i }
const setRatio = (r, end) => { used.v = 1; const was = TH.filter(h => ratioT >= h - .001).length; ratioT = cl(r, RMIN, RMAX); if (readout() !== was) buzz(12); if (end) { built = 3; buildAt = performance.now() } go() }
const hand = (e, on, tap) => {
  /* a tap does one step, so nobody has to drag */
  e.addEventListener('click', a => { if (!a.detail) tap() })
  e.addEventListener('pointerdown', a => { if (a.button || drag) return; a.preventDefault(); e.focus({ preventScroll: true }); e.setPointerCapture(a.pointerId); e.classList.add('held'); let far = 0; const m = on(a), mv = b => { if (b.pointerId !== a.pointerId) return; const x = b.clientX - a.clientX, y = b.clientY - a.clientY; if (Math.hypot(x, y) > 4) far = 1; if (far) m.move(x, y); go() }
    const up = b => { if (b.pointerId !== a.pointerId) return; e.classList.remove('held'); e.removeEventListener('pointermove', mv); e.removeEventListener('pointerup', up); e.removeEventListener('pointercancel', up); drag = null; m.end(far); if (!far && b.type === 'pointerup') tap(); go() }
    e.addEventListener('pointermove', mv); e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); go() })
}
for (const [e, s] of [[grips.v, 1], [grips.v2, -1]]) hand(e, () => { drag = 'v'; const r0 = ratioT, k = (RMAX - RMIN) / (hwOf(RMAX, R[0].w) - hwOf(RMIN, R[0].w)); return { move: dx => { pin.classList.add('used-v'); setRatio(r0 + dx * s * k) }, end: f => { if (f) { built = 3; buildAt = performance.now() } else built = N } } }, () => { pin.classList.add('used-v'); setRatio(ratioT > RMAX - .02 ? 1.38 : ratioT + .035, 1) })
const back2 = () => { gone = false; pull = pullT = 0; used.w = 0; pin.classList.remove('used-w'); go() }
const out = () => { if (gone) return; used.w = 1; pullT = 1; gone = true; kick = performance.now() + 160; pin.classList.add('used-w'); buzz(24); go() }
hand(grips.r, () => { drag = 'r'; used.r = 1; pin.classList.add('used-r'); const b = block(R[1]), r0 = repT, u = (b.y1 - b.y0) / 8; return { move: (x, y) => { const v = cl(r0 - y / u, 7, 10); if (Math.round(v) !== Math.round(repT)) buzz(10); repT = v }, end: () => { repT = Math.round(repT); if (repT < 8) used.r = 0 } } }, () => { used.r = 1; pin.classList.add('used-r'); repT = repT > 9 ? 7 : Math.round(repT) + 1; go() })
hand(grips.w, () => { drag = 'w'; used.w = 1; const w = R[3].w * .5 + hwOf(ratio, R[3].w); return { move: x => { pin.classList.add('used-w'); pullT = pull = cl(x / w, 0, 1) }, end: () => { if (pullT > .22) out(); else { pullT = 0; used.w = 0 } } } }, () => gone ? back2() : out())
grips.w.addEventListener('keyup', a => { if (a.key === ' ') a.preventDefault() }) /* some browsers click on the way up */
const key = (e, f) => e.addEventListener('keydown', a => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[a.key]; if (d) { a.preventDefault(); f(d) } })
key(grips.v, d => { pin.classList.add('used-v'); setRatio(Math.round((ratioT + d * .01) * 100) / 100, 1) })
key(grips.r, d => { used.r = 1; pin.classList.add('used-r'); repT = cl(Math.round(repT) + Math.sign(d), 7, 10); if (repT < 8) used.r = 0; go() })
grips.w.addEventListener('keydown', a => { if (['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(a.key)) { a.preventDefault(); gone ? back2() : out() } })
/* keyboard: focusing a handle brings its scene */
const at = { 'g-r': S[1] + LEN[1] * .5, 'g-w': S[3] + LEN[3] * .46, 'g-v': 0 }
for (const [id, y] of Object.entries(at)) $(id).addEventListener('focus', () => { if (!$(id).matches(':focus-visible')) return; scrollTo({ top: story.offsetTop + y * H, behavior: still ? 'auto' : 'smooth' }) })

const quiet = v => { still = v || mq.matches; doc.classList.toggle('still', still); document.querySelectorAll('[data-still]').forEach(b => b.setAttribute('aria-pressed', still)); measure(); onScroll() }
document.querySelectorAll('[data-still]').forEach(b => b.addEventListener('click', () => { quiet(!still); try { localStorage.still = still ? '1' : '0' } catch {} }))
mq.addEventListener && mq.addEventListener('change', () => quiet(mq.matches))

/* the story has just become tall: an address with an anchor lands again, unless the visitor is already on his way */
const land = () => { const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0], e = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (e && !moved && (!nav || nav.type === 'navigate')) e.scrollIntoView({ block: 'start', behavior: 'auto' }) }
let moved = false; for (const t of ['wheel', 'touchmove', 'keydown']) addEventListener(t, () => { moved = true }, { passive: true, once: true })
const start = () => { doc.classList.add('js'); built = 0; buildAt = performance.now() + 250; quiet(still); readout(); land(); if (!still) setTimeout(() => { if (!used.v && want < .1) { nudge = performance.now(); go() } }, 2300) }
/* a new size keeps the same moment of the story */
new ResizeObserver(() => { if (!doc.classList.contains('js') || (pin.clientWidth === W && Math.abs(pin.clientHeight - H) < 2)) return; const at = want, was = H; measure(); if (was !== H && at > 0 && at < S[5]) scrollTo(0, story.offsetTop + at * H); onScroll() }).observe(pin)
addEventListener('scroll', onScroll, { passive: true })
document.fonts && document.fonts.load ? Promise.race([document.fonts.load('900 40px Heebo'), new Promise(r => setTimeout(r, 1200))]).then(start, start) : start()
document.fonts && document.fonts.ready.then(() => { if (doc.classList.contains('js')) { measure(); onScroll() } })
})()
