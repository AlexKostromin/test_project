import type { Client, ClientStatus } from './types'
import { STATUS_ORDER } from './types'

/**
 * Подсчитывает клиентов по статусам
 */
export function countByStatus(
  clients: Client[]
): Record<ClientStatus | 'total', number> {
  const counts: Record<ClientStatus | 'total', number> = {
    total: clients.length,
    new: 0,
    in_progress: 0,
    closed: 0,
  }

  for (const client of clients) {
    counts[client.status]++
  }

  return counts
}

/**
 * Возвращает следующий статус для клиента (переход по порядку)
 * new → in_progress → closed → null
 */
export function nextStatus(current: ClientStatus): ClientStatus | null {
  const currentIndex = STATUS_ORDER.indexOf(current)
  if (currentIndex === -1 || currentIndex === STATUS_ORDER.length - 1) {
    return null
  }
  return STATUS_ORDER[currentIndex + 1]
}
