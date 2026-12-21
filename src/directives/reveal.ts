import type { Directive } from 'vue'

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const supported = 'IntersectionObserver' in window && !reduceMotion

const observer = supported
  ? new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )
  : null

/** Anima o elemento quando ele entra na tela. Uso: <div v-reveal> */
export const vReveal: Directive<HTMLElement> = {
  mounted(el) {
    el.classList.add('reveal')
    if (observer) observer.observe(el)
    else el.classList.add('is-visible')
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: typeof vReveal
  }
}
