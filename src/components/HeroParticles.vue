<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvas = ref(null)
let cleanup = () => {}

onMounted(() => {
  const surface = canvas.value
  const context = surface.getContext('2d')
  if (!context) return

  const hero = document.getElementById('start')
  const contact = document.getElementById('contact')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const simplified = window.matchMedia('(max-width: 899px), (pointer: coarse)')
  let width = 0
  let height = 0
  let particles = []
  let frame = null
  let lastTime = null
  let pointer = null
  let heroBounds = null
  let contactBounds = null

  function intensityAt(y) {
    if (heroBounds && y >= heroBounds.top && y <= heroBounds.bottom) return 0.45
    if (contactBounds && y >= contactBounds.top && y <= contactBounds.bottom) return 0.32
    return 0.18
  }

  function updateSections() {
    heroBounds = hero?.getBoundingClientRect()
    contactBounds = contact?.getBoundingClientRect()
    // The running loop draws the new intensities; static modes need only one redraw.
    if (frame === null && !document.hidden) {
      frame = window.requestAnimationFrame(() => {
        frame = null
        draw()
      })
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height)
    context.fillStyle = '#78d5c5'
    context.strokeStyle = '#78d5c5'
    context.lineWidth = 0.5

    for (let i = 0; i < particles.length; i++) {
      const particle = particles[i]
      context.globalAlpha = intensityAt(particle.y)
      context.beginPath()
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
      context.fill()

      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j]
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y)
        if (distance >= 150) continue
        context.globalAlpha = (intensityAt(particle.y) + intensityAt(other.y)) / 2 * 0.4 * (1 - distance / 150)
        context.beginPath()
        context.moveTo(particle.x, particle.y)
        context.lineTo(other.x, other.y)
        context.stroke()
      }
    }
    context.globalAlpha = 1
  }

  function stop() {
    if (frame !== null) window.cancelAnimationFrame(frame)
    frame = null
    lastTime = null
    pointer = null
  }

  function animate(time) {
    frame = null
    if (document.hidden || reducedMotion.matches || simplified.matches) return

    if (lastTime === null) lastTime = time
    const elapsed = time - lastTime
    if (elapsed >= 1000 / 30) {
      const seconds = Math.min(elapsed, 100) / 1000
      lastTime = time
      for (const particle of particles) {
        particle.x += particle.vx * seconds
        particle.y += particle.vy * seconds

        if (pointer) {
          const dx = particle.x - pointer.x
          const dy = particle.y - pointer.y
          const distance = Math.hypot(dx, dy)
          if (distance > 0 && distance < 130) {
            const influence = (1 - distance / 130) * 10 * seconds
            particle.x += dx / distance * influence
            particle.y += dy / distance * influence
          }
        }

        if (particle.x < 0 || particle.x > width) particle.vx *= -1
        if (particle.y < 0 || particle.y > height) particle.vy *= -1
        particle.x = Math.max(0, Math.min(width, particle.x))
        particle.y = Math.max(0, Math.min(height, particle.y))
      }
      draw()
    }
    frame = window.requestAnimationFrame(animate)
  }

  function updateAnimation() {
    stop()
    if (!document.hidden) draw()
    if (!document.hidden && !reducedMotion.matches && !simplified.matches && width && height) {
      frame = window.requestAnimationFrame(animate)
    }
  }

  function resize() {
    const bounds = surface.getBoundingClientRect()
    width = bounds.width
    height = bounds.height
    const density = Math.min(window.devicePixelRatio || 1, 2)
    surface.width = Math.round(width * density)
    surface.height = Math.round(height * density)
    context.setTransform(density, 0, 0, density, 0, 0)
    const count = simplified.matches ? 10 : Math.min(32, Math.max(12, Math.round(width * height / 28000)))
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      radius: 0.8 + Math.random() * 0.6,
    }))
    heroBounds = hero?.getBoundingClientRect()
    contactBounds = contact?.getBoundingClientRect()
    updateAnimation()
  }

  function movePointer(event) {
    if (reducedMotion.matches || simplified.matches || event.pointerType === 'touch') return
    const bounds = surface.getBoundingClientRect()
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
  }

  function clearPointer() {
    pointer = null
  }

  const observer = new ResizeObserver(updateSections)
  observer.observe(document.body)
  document.addEventListener('pointermove', movePointer, { passive: true })
  document.addEventListener('pointerleave', clearPointer)
  window.addEventListener('scroll', updateSections, { passive: true })
  document.addEventListener('visibilitychange', updateAnimation)
  reducedMotion.addEventListener('change', updateAnimation)
  simplified.addEventListener('change', resize)
  window.addEventListener('resize', resize)
  resize()

  cleanup = () => {
    stop()
    observer.disconnect()
    document.removeEventListener('pointermove', movePointer)
    document.removeEventListener('pointerleave', clearPointer)
    window.removeEventListener('scroll', updateSections)
    document.removeEventListener('visibilitychange', updateAnimation)
    reducedMotion.removeEventListener('change', updateAnimation)
    simplified.removeEventListener('change', resize)
    window.removeEventListener('resize', resize)
  }
})

onBeforeUnmount(() => cleanup())
</script>

<template>
  <canvas ref="canvas" class="hero-particles" aria-hidden="true" />
</template>

<style scoped>
.hero-particles {
  position: fixed;
  inset: 0;
  z-index: -1;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
