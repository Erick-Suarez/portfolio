"use client";

import { useEffect } from "react";

export default function SatelliteMotion() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const tracks = Array.from(document.querySelectorAll<SVGGElement>('[data-phase]'), dot => {
      const svg = dot.ownerSVGElement!
      const path = svg.querySelector<SVGEllipseElement>("[data-track]")!
      return { svg, dot, path, length: path.getTotalLength(), phase: Number(dot.dataset.phase) }
    })
    let pending = 0
    function paint() {
      pending = 0
      const positions = tracks.map(({svg}) => {
        if (reduced.matches) return 0
        const {top, height} = svg.getBoundingClientRect()
        return Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight + height))) - .5
      })
      tracks.forEach(({dot, path, length, phase}, i) => {
        const fraction = (1 + phase + positions[i] * .04) % 1
        const {x, y} = path.getPointAtLength(length * fraction)
        dot.setAttribute('transform', 'translate(' + x + ' ' + y + ')')
      })
    }
    function schedule() {
      if (!pending) {
        pending = requestAnimationFrame(paint)
      }
    }
    function configure() {
      window.removeEventListener('scroll', schedule)
      if (!reduced.matches) window.addEventListener('scroll', schedule, {passive:true})
      schedule()
    }
    reduced.addEventListener('change', configure)
    window.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    configure()
    return () => {
      cancelAnimationFrame(pending)
      observer.disconnect()
      reduced.removeEventListener('change', configure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return null
}
