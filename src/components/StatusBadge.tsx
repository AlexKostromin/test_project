import type { ClientStatus } from '../types'
import { STATUS_LABELS } from '../types'

interface StatusBadgeProps {
  status: ClientStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status]}</span>
}
