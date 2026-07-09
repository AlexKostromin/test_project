import Chip from '@mui/material/Chip'
import type { ClientStatus } from '../model/types'
import { STATUS_LABELS } from '../model/types'

interface StatusBadgeProps {
  status: ClientStatus
}

const STATUS_STYLES: Record<ClientStatus, { bgcolor: string; color: string }> =
  {
    new: { bgcolor: '#3B4FE0', color: '#FFFFFF' },
    in_progress: { bgcolor: '#D4A054', color: '#FFFFFF' },
    closed: { bgcolor: '#5B9279', color: '#FFFFFF' },
  }

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Chip
      label={STATUS_LABELS[status]}
      size="small"
      sx={{
        fontWeight: 500,
        minWidth: 80,
        bgcolor: STATUS_STYLES[status].bgcolor,
        color: STATUS_STYLES[status].color,
      }}
    />
  )
}
