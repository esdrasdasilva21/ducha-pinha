
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface RevealOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

export function useReveal(options: RevealOptions = {}) {
  const target = ref<HTMLElement | null>(null)
  const isVisible = ref(false)

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (
      prefersReducedMotion ||
      !('IntersectionObserver' in window)
    ) {
      isVisible.value = true
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]

        if (!entry?.isIntersecting) return

        isVisible.value = true

        if (options.once ?? true) {
          observer?.unobserve(entry.target)
        }
      },
      {
        threshold: options.threshold ?? 0.15,
        rootMargin: options.rootMargin ?? '0px 0px -50px 0px',
      },
    )

    if (target.value) {
      observer.observe(target.value)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return {
    target,
    isVisible,
  }
}
