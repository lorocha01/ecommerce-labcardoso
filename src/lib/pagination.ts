/**
 * Números a mostrar na paginação, com `null` no lugar das reticências.
 * Sempre inclui a primeira, a última, a atual e as vizinhas. `max` é o total de espaços (ímpar, mínimo 7).
 */
export function pageSlots(page: number, pages: number, max: number): (number | null)[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)
  if (pages <= max) return range(1, pages)
  if (page <= max - 3) return [...range(1, max - 2), null, pages]
  if (page >= pages - max + 4) return [1, null, ...range(pages - max + 3, pages)]
  const side = (max - 5) / 2
  return [1, null, ...range(page - side, page + side), null, pages]
}
