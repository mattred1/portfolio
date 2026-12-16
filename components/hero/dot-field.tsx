'use client'
import { useEffect, useRef } from 'react'

const SPACING = 22
const BASE_RADIUS = 1.1
const MAX_RADIUS = 2.4
const REACH = 140 // pointer influence radius, px
const PUSH = 6 // max displacement away from pointer, px
const RIPPLE_MS = 1600
const RIPPLE_BAND = 15 // gaussian sigma (~30px wide band)
const MAX_RIPPLES = 3
const BUCKETS = 6

type Ripple = { x: number; y: number; start: number }

const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return

    let w = 0
    let h = 0
    let xs = new Float32Array(0)
    let ys = new Float32Array(0)
    // Resting alpha per dot: 1 behind the name, easing to 0 toward bottom/right.
    let vignette = new Float32Array(0)
    let baseColor = '#d4d4d8'
    let litColor = '#18181b'
    let raf = 0
    let onScreen = true
    let rect = { left: 0, top: 0, right: 0, bottom: 0 }
    // Pointer state: client coords, smoothed local coords, fade intensity.
    const ptr = { cx: 0, cy: 0, sx: 0, sy: 0, intensity: 0, target: 0 }
    let hasPointer = false
    const ripples: Ripple[] = []

    const readColors = () => {
      const style = getComputedStyle(canvas)
      baseColor = style.color
      const accent = style.getPropertyValue('--color-accent').trim()
      const dark = document.documentElement.classList.contains('dark')
      litColor = accent || (dark ? '#f4f4f5' : '#18181b')
    }
    const updateRect = () => {
      const r = canvas.getBoundingClientRect()
      rect = { left: r.left, top: r.top, right: r.right, bottom: r.bottom }
    }

    const dot = (
      p: Path2D | CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
    ) => {
      p.moveTo(x + r, y)
      p.arc(x, y, r, 0, Math.PI * 2)
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      const px = ptr.sx
      const py = ptr.sy
      const front = Math.hypot(w, h)
      const live = ripples
        .map((r) => ({ ...r, age: (now - r.start) / RIPPLE_MS }))
        .filter((r) => r.age < 1)
        .map((r) => ({
          x: r.x,
          y: r.y,
          front: r.age * front,
          fade: (1 - r.age) ** 2,
        }))

      // Resting dots batch into a few alpha buckets, one path each.
      const buckets = Array.from({ length: BUCKETS }, () => new Path2D())
      const used = new Array<boolean>(BUCKETS).fill(false)
      const lifted: number[] = []
      for (let i = 0; i < xs.length; i++) {
        const x = xs[i]
        const y = ys[i]
        let e = 0 // 0..1 "lit" amount
        let dx = 0
        let dy = 0
        if (ptr.intensity > 0.01) {
          const ox = x - px
          const oy = y - py
          const d = Math.hypot(ox, oy)
          if (d < REACH) {
            // Quadratic falloff: strongest at the pointer, eases to 0 at REACH.
            const t = (1 - d / REACH) ** 2 * ptr.intensity
            e = t
            if (d > 0.01) {
              dx += (ox / d) * PUSH * t
              dy += (oy / d) * PUSH * t
            }
          }
        }
        for (const r of live) {
          const ox = x - r.x
          const oy = y - r.y
          const d = Math.hypot(ox, oy)
          const off = d - r.front
          const g = Math.exp(-(off * off) / (2 * RIPPLE_BAND ** 2)) * r.fade
          if (g > 0.01 && d > 0.01) {
            e = Math.min(1, e + g)
            dx += (ox / d) * PUSH * 0.7 * g
            dy += (oy / d) * PUSH * 0.7 * g
          }
        }
        if (e > 0.01) {
          lifted.push(i, e, dx, dy)
        } else if (vignette[i] >= 0.02) {
          const b = Math.min(BUCKETS - 1, Math.floor(vignette[i] * BUCKETS))
          used[b] = true
          dot(buckets[b], x, y, BASE_RADIUS)
        }
      }
      ctx.fillStyle = baseColor
      for (let b = 0; b < BUCKETS; b++) {
        if (!used[b]) continue
        ctx.globalAlpha = (b + 0.5) / BUCKETS
        ctx.fill(buckets[b])
      }

      // Lit dots: base at its resting alpha (or e), lit color on top at e.
      for (let k = 0; k < lifted.length; k += 4) {
        const i = lifted[k]
        const e = lifted[k + 1]
        const x = xs[i] + lifted[k + 2]
        const y = ys[i] + lifted[k + 3]
        const r = BASE_RADIUS + (MAX_RADIUS - BASE_RADIUS) * e
        ctx.beginPath()
        dot(ctx, x, y, r)
        ctx.globalAlpha = Math.max(vignette[i], e)
        ctx.fillStyle = baseColor
        ctx.fill()
        ctx.globalAlpha = e
        ctx.fillStyle = litColor
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    // Loop gating: the rAF loop only runs while something is still changing.
    const frame = (now: number) => {
      raf = 0
      const tx = ptr.cx - rect.left
      const ty = ptr.cy - rect.top
      ptr.sx += (tx - ptr.sx) * 0.15
      ptr.sy += (ty - ptr.sy) * 0.15
      ptr.intensity += (ptr.target - ptr.intensity) * 0.12
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].start > RIPPLE_MS) ripples.splice(i, 1)
      }
      const moving =
        ptr.intensity > 0.01 &&
        (Math.abs(tx - ptr.sx) > 0.1 || Math.abs(ty - ptr.sy) > 0.1)
      const fading = Math.abs(ptr.target - ptr.intensity) > 0.01
      if (!fading) ptr.intensity = ptr.target
      draw(now)
      if (onScreen && (moving || fading || ripples.length > 0)) kick()
    }
    const kick = () => {
      if (!raf && onScreen && !document.hidden)
        raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      updateRect()
      const cols = Math.ceil(w / SPACING)
      const rows = Math.ceil(h / SPACING)
      xs = new Float32Array(cols * rows)
      ys = new Float32Array(cols * rows)
      vignette = new Float32Array(cols * rows)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c
          xs[i] = SPACING / 2 + c * SPACING
          ys[i] = SPACING / 2 + r * SPACING
          // Elliptical falloff centred near the name.
          const nx = (xs[i] - w * 0.3) / (w * 0.8)
          const ny = (ys[i] - h * 0.45) / h
          vignette[i] = 1 - smoothstep(0.25, 1, Math.hypot(nx, ny))
        }
      }
      draw(performance.now())
      canvas.dataset.ready = ''
    }

    const spawn = (x: number, y: number) => {
      if (ripples.length >= MAX_RIPPLES) ripples.shift()
      ripples.push({ x, y, start: performance.now() })
      kick()
    }

    // Decide whether the last known pointer position is near the canvas.
    const updateTarget = () => {
      const near =
        ptr.cx > rect.left - REACH &&
        ptr.cx < rect.right + REACH &&
        ptr.cy > rect.top - REACH &&
        ptr.cy < rect.bottom + REACH
      const target = near ? 1 : 0
      if (target === 0 && ptr.target === 0 && ptr.intensity <= 0.01) return
      if (near && ptr.target === 0 && ptr.intensity < 0.01) {
        // Entering from outside: start at the pointer instead of sweeping in.
        ptr.sx = ptr.cx - rect.left
        ptr.sy = ptr.cy - rect.top
      }
      ptr.target = target
      kick()
    }
    const onMove = (e: PointerEvent) => {
      if (!onScreen) return
      ptr.cx = e.clientX
      ptr.cy = e.clientY
      hasPointer = true
      updateTarget()
    }
    const onScroll = () => {
      updateRect()
      if (onScreen && hasPointer) updateTarget()
    }
    const onLeave = () => {
      ptr.target = 0
      kick()
    }
    const onDown = (e: PointerEvent) => {
      if (!onScreen) return
      spawn(e.clientX - rect.left, e.clientY - rect.top)
    }
    const onVisibility = () => (document.hidden ? stop() : kick())

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) {
        updateRect()
        draw(performance.now())
        kick()
      } else {
        stop()
      }
    })
    const ro = new ResizeObserver(resize)
    const mo = new MutationObserver(() => {
      readColors()
      draw(performance.now())
    })

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let teardownMotion = () => {}
    // Interactive features only exist while reduced motion is not requested.
    const applyMotionPreference = () => {
      teardownMotion()
      if (motionQuery.matches) {
        teardownMotion = () => {}
        draw(performance.now())
        return
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      host.addEventListener('pointerdown', onDown, { passive: true })
      document.addEventListener('visibilitychange', onVisibility)
      spawn(56, 116) // load moment: ripple from behind the name
      teardownMotion = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('scroll', onScroll)
        document.documentElement.removeEventListener('pointerleave', onLeave)
        host.removeEventListener('pointerdown', onDown)
        document.removeEventListener('visibilitychange', onVisibility)
        stop()
        ripples.length = 0
        ptr.target = ptr.intensity = 0
        draw(performance.now())
      }
    }

    readColors()
    resize()
    io.observe(canvas)
    ro.observe(canvas)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    applyMotionPreference()
    motionQuery.addEventListener('change', applyMotionPreference)

    return () => {
      motionQuery.removeEventListener('change', applyMotionPreference)
      teardownMotion()
      io.disconnect()
      ro.disconnect()
      mo.disconnect()
      stop()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute -top-20 -left-4 -z-10 h-[calc(100%+5rem)] w-[calc(100%+2rem)] text-zinc-300 opacity-0 transition-opacity duration-700 data-[ready]:opacity-100 motion-reduce:transition-none dark:text-zinc-600"
    />
  )
}
