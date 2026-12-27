import { useEffect, useMemo, type DependencyList } from 'react'

type Disposable = { dispose: () => void }

/** useMemo qui libère automatiquement les ressources GPU (géométries, textures). */
export function useDisposable<T>(factory: () => T, deps: DependencyList): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const value = useMemo(factory, deps)
  useEffect(
    () => () => {
      // parcourt tableaux et objets simples jusqu'aux ressources à libérer
      const free = (v: unknown, depth: number) => {
        if (!v || typeof v !== 'object') return
        if (typeof (v as Disposable).dispose === 'function') (v as Disposable).dispose()
        else if (depth < 3 && (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype)) Object.values(v).forEach((x) => free(x, depth + 1))
      }
      free(value, 0)
    },
    [value],
  )
  return value
}
