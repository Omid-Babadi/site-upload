'use client'

import React, { useRef, useEffect, useState } from 'react'

// === Your custom SVG paths ===
const CUSTOM_LOGO_PATHS = [
  `M880 2565 c0 -214 -3 -401 -6 -415 -6 -23 -3 -22 35 15 l41 39 0 338 0 338 393 0 c239 0 417 -4 453 -11 362 -66 598 -418 518 -771 -18 -77 -68 -198 -82 -198 -5 0 -23 21 -39 48 -31 48 -212 314 -218 321 -2 2 -25 -14 -50 -34 -25 -21 -47 -36 -49 -34 -1 2 -33 54 -70 114 -60 97 -215 343 -223 354 -2 3 -20 -15 -41 -40 -20 -24 -99 -114 -174 -200 -116 -133 -143 -159 -180 -171 -38 -12 -50 -25 -102 -102 l-59 -88 -43 7 c-37 5 -44 3 -55 -16 -6 -12 -86 -135 -178 -273 -91 -138 -170 -257 -174 -264 -7 -11 100 -13 605 -10 680 5 665 3 814 74 187 88 321 246 385 454 28 89 33 269 10 360 -51 207 -198 389 -386 480 -136 66 -156 69 -667 72 l-458 3 0 -390z m777 -87 c99 -156 117 -188 104 -188 -6 0 -11 -5 -11 -11 0 -9 199 -379 204 -379 0 0 0 56 -2 125 -2 69 0 125 5 125 14 -1 224 -322 219 -335 -5 -14 -135 -125 -145 -125 -4 0 -51 52 -105 115 l-99 114 -46 -74 c-25 -40 -51 -81 -56 -90 -9 -14 -25 2 -104 98 l-94 116 -166 -158 c-249 -237 -226 -221 -310 -221 -39 0 -71 2 -71 5 0 4 37 61 83 128 108 157 108 158 60 117 -314 -266 -291 -250 -349 -250 -30 0 -54 2 -54 5 0 2 54 86 120 186 66 100 120 186 120 191 0 5 4 7 9 4 7 -5 -24 -97 -79 -233 -5 -13 -8 -23 -6 -23 2 0 72 103 156 229 123 187 158 232 183 240 16 6 32 9 34 7 3 -2 -4 -25 -16 -50 -32 -74 -9 -53 39 36 25 46 81 124 127 175 44 50 96 110 114 132 33 42 56 54 44 24 -4 -10 -21 -93 -39 -185 l-33 -166 134 -96 c73 -52 133 -93 133 -91 0 2 -25 61 -55 131 -30 70 -52 130 -49 133 3 3 10 -3 16 -13 6 -10 25 -35 42 -55 18 -20 42 -49 54 -65 28 -36 28 -34 -5 74 -24 80 -28 88 -42 76 -9 -8 -27 -12 -42 -9 -40 7 -55 -19 -42 -70 7 -23 15 -51 19 -61 7 -19 7 -19 -25 0 -18 10 -46 30 -62 44 l-29 25 30 164 30 165 -26 27 c-25 26 -26 49 -1 49 7 0 44 -51 84 -112z`,
  `M1335 2159 c-20 -39 -54 -100 -76 -134 -21 -34 -39 -65 -39 -69 0 -4 30 19 68 50 37 31 68 57 69 58 4 3 23 160 19 163 -2 2 -20 -28 -41 -68z`,
  `M2000 1948 c0 -42 4 -49 44 -82 24 -20 47 -36 49 -36 5 0 -76 147 -87 158 -3 3 -6 -15 -6 -40z`
]

export default function Component() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mousePositionRef = useRef({ x: 0, y: 0 })
  const isTouchingRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      setIsMobile(window.innerWidth < 768)
    }

    updateCanvasSize()

    let particles: any[] = []
    let textImageData: ImageData | null = null

    function createTextImage() {
      if (!ctx || !canvas) return 1

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'white'
      ctx.save()

      const logoHeight = isMobile ? 80 : 160
      const logoWidth = logoHeight * (300 / 447)

      ctx.translate(
        canvas.width / 2 - logoWidth / 2,
        canvas.height / 2 - logoHeight / 2
      )

      const scale = logoHeight / 447
      ctx.scale(scale, scale)

      CUSTOM_LOGO_PATHS.forEach((d) => {
        const p = new Path2D(d)
        ctx.fill(p)
      })

      ctx.restore()

      textImageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      return scale
    }

    function createParticle(scale: number) {
      if (!ctx || !canvas || !textImageData) return null

      const data = textImageData.data

      for (let i = 0; i < 100; i++) {
        const x = Math.floor(Math.random() * canvas.width)
        const y = Math.floor(Math.random() * canvas.height)

        if (data[(y * canvas.width + x) * 4 + 3] > 128) {
          return {
            x,
            y,
            baseX: x,
            baseY: y,
            size: Math.random() * 1.2 + 0.3,
            color: '
            ',
            scatteredColor: '#00DCFF',
            life: Math.random() * 100 + 50
          }
        }
      }

      return null
    }

    function createInitialParticles(scale: number) {
      const baseCount = 7000
      const count = Math.floor(
        baseCount *
          Math.sqrt(
            (canvas.width * canvas.height) / (1920 * 1080)
          )
      )

      for (let i = 0; i < count; i++) {
        const p = createParticle(scale)
        if (p) particles.push(p)
      }
    }

    let animationFrameId: number

    function animate(scale: number) {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const { x: mouseX, y: mouseY } = mousePositionRef.current
      const maxDistance = 240

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const dx = mouseX - p.x
        const dy = mouseY - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < maxDistance && (isTouchingRef.current || !('ontouchstart' in window))) {
          const force = (maxDistance - dist) / maxDistance
          const angle = Math.atan2(dy, dx)
          p.x = p.baseX - Math.cos(angle) * force * 60
          p.y = p.baseY - Math.sin(angle) * force * 60
          ctx.fillStyle = p.scatteredColor
        } else {
          p.x += (p.baseX - p.x) * 0.1
          p.y += (p.baseY - p.y) * 0.1
          ctx.fillStyle = 'white'
        }

        ctx.fillRect(p.x, p.y, p.size, p.size)

        p.life--
        if (p.life <= 0) {
          const np = createParticle(scale)
          if (np) particles[i] = np
        }
      }

      animationFrameId = requestAnimationFrame(() => animate(scale))
    }

    const scale = createTextImage()
    createInitialParticles(scale)
    animate(scale)

    const handleResize = () => {
      updateCanvasSize()
      const newScale = createTextImage()
      particles = []
      createInitialParticles(newScale)
    }

    const handleMove = (x: number, y: number) => {
      mousePositionRef.current = { x, y }
    }

    canvas.addEventListener('mousemove', (e) => handleMove(e.clientX, e.clientY))
    canvas.addEventListener('touchmove', (e: any) => {
      if (e.touches.length)
        handleMove(e.touches[0].clientX, e.touches[0].clientY)
    })

    canvas.addEventListener('touchstart', () => (isTouchingRef.current = true))
    canvas.addEventListener('touchend', () => (isTouchingRef.current = false))
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isMobile])

  return (
    <div className="relative w-full h-dvh overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute top-0 left-0 touch-none"
      />
    </div>
  )
}
