import Chip from '@mui/material/Chip'
import type { ClientStatus } from '../types'
import { STATUS_LABELS } from '../types'

interface StatusBadgeProps {
  status: ClientStatus
}

const STATUS_COLORS = {
  new: 'info',
  in_progress: 'warning',
  closed: 'success',
} as const

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Chip
      label={STATUS_LABELS[status]}
      color={STATUS_COLORS[status]}
      size="small"
      sx={{ fontWeight: 500, minWidth: 80 }}
    />
  )
}
