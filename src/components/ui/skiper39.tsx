import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'

interface CrowdCanvasProps {
  src: string
  rows?: number
  cols?: number
}

type Peep = {
  image: HTMLImageElement
  rect: [number, number, number, number]
  width: number
  height: number
  x: number
  y: number
  anchorY: number
  scaleX: number
  walk: gsap.core.Timeline | null
  render: (context: CanvasRenderingContext2D) => void
}

const CrowdCanvas = ({ src, rows = 15, cols = 7 }: CrowdCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const image = document.createElement('img')
    const stage = { width: 0, height: 0 }
    const allPeeps: Peep[] = []
    const availablePeeps: Peep[] = []
    const crowd: Peep[] = []
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    let disposed = false

    const randomRange = (min: number, max: number) => min + Math.random() * (max - min)

    const resetPeep = (peep: Peep) => {
      const direction = Math.random() > 0.5 ? 1 : -1
      const offsetY = 90 - 210 * gsap.parseEase('power2.in')(Math.random())
      const startY = stage.height - peep.height + offsetY
      const startX = direction === 1 ? -peep.width : stage.width + peep.width
      const endX = direction === 1 ? stage.width : -peep.width
      peep.scaleX = direction
      peep.x = startX
      peep.y = startY
      peep.anchorY = startY
      return { startY, endX }
    }

    const removePeep = (peep: Peep) => {
      const index = crowd.indexOf(peep)
      if (index >= 0) crowd.splice(index, 1)
      availablePeeps.push(peep)
    }

    const addPeep = (): Peep | undefined => {
      if (!availablePeeps.length || disposed) return
      const index = Math.floor(Math.random() * availablePeeps.length)
      const peep = availablePeeps.splice(index, 1)[0]
      const { startY, endX } = resetPeep(peep)
      const duration = randomRange(8, 16)
      const timeline = gsap.timeline({
        onComplete: () => {
          removePeep(peep)
          addPeep()
        },
      })
      timeline.to(peep, { duration, x: endX, ease: 'none' }, 0)
      timeline.to(peep, {
        duration: 0.25,
        repeat: Math.ceil(duration / 0.25),
        yoyo: true,
        y: startY - 9,
        ease: 'sine.inOut',
      }, 0)
      peep.walk = timeline
      crowd.push(peep)
      crowd.sort((a, b) => a.anchorY - b.anchorY)
      return peep
    }

    const createPeeps = () => {
      const rectWidth = image.naturalWidth / rows
      const rectHeight = image.naturalHeight / cols
      for (let index = 0; index < rows * cols; index += 1) {
        const rect: Peep['rect'] = [
          (index % rows) * rectWidth,
          Math.floor(index / rows) * rectHeight,
          rectWidth,
          rectHeight,
        ]
        const peep: Peep = {
          image,
          rect,
          width: rectWidth,
          height: rectHeight,
          x: 0,
          y: 0,
          anchorY: 0,
          scaleX: 1,
          walk: null,
          render: (ctx) => {
            ctx.save()
            ctx.translate(peep.x, peep.y)
            ctx.scale(peep.scaleX, 1)
            ctx.drawImage(
              peep.image,
              peep.rect[0], peep.rect[1], peep.rect[2], peep.rect[3],
              0, 0, peep.width, peep.height,
            )
            ctx.restore()
          },
        }
        allPeeps.push(peep)
      }
    }

    const resize = () => {
      stage.width = canvas.clientWidth
      stage.height = canvas.clientHeight
      canvas.width = stage.width * pixelRatio
      canvas.height = stage.height * pixelRatio
      crowd.forEach((peep) => peep.walk?.kill())
      crowd.length = 0
      availablePeeps.length = 0
      availablePeeps.push(...allPeeps)
      while (availablePeeps.length) addPeep()?.walk?.progress(Math.random())
    }

    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.save()
      context.scale(pixelRatio, pixelRatio)
      crowd.forEach((peep) => peep.render(context))
      context.restore()
    }

    image.onload = () => {
      if (disposed) return
      createPeeps()
      resize()
      gsap.ticker.add(render)
    }
    image.src = src
    window.addEventListener('resize', resize)

    return () => {
      disposed = true
      window.removeEventListener('resize', resize)
      gsap.ticker.remove(render)
      crowd.forEach((peep) => peep.walk?.kill())
    }
  }, [cols, rows, src])

  return <canvas ref={canvasRef} className="crowd-canvas" />
}

const Skiper39 = () => (
  <div className="skiper39">
    <CrowdCanvas src="/images/peeps/all-peeps.png" rows={15} cols={7} />
  </div>
)

export { CrowdCanvas, Skiper39 }

/**
 * Skiper 39 Canvas_Landing_004 — React + Canvas
 * Inspired by https://codepen.io/zadvorsky/pen/xxwbBQV
 * Illustration by https://www.openpeeps.com/
 * Component by Skiper UI, https://skiper-ui.com/v1/skiper39
 */
