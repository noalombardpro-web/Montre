import { useEffect, type RefObject } from 'react'
import { useAtelier } from '../store/useAtelier'

/** Suspend le rendu 3D quand aucune section transparente ([data-stage]) n'est à l'écran. */
export function useCovered(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const els = root.current?.querySelectorAll('[data-stage]')
    if (!els?.length) return
    const seen = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      useAtelier.getState().set({ covered: seen.size === 0 })
    })
    els.forEach((e) => io.observe(e))
    return () => {
      io.disconnect()
      useAtelier.getState().set({ covered: false })
    }
  }, [root])
}
