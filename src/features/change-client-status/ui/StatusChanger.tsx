import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import type { Client, ClientStatus } from '@/entities/client'
import { STATUS_LABELS, nextStatus } from '@/entities/client'

interface StatusChangerProps {
  client: Client
  onStatusChange: (clientId: string, status: ClientStatus) => Promise<void>
}

export function StatusChanger({ client, onStatusChange }: StatusChangerProps) {
  const next = nextStatus(client.status)

  const handleNextStatus = () => {
    if (next) {
      void onStatusChange(client.id, next)
    }
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <TextField
        select
        value={client.status}
        onChange={(e) => {
          void onStatusChange(client.id, e.target.value as ClientStatus)
        }}
        size="small"
        sx={{ minWidth: 120 }}
      >
        <MenuItem value="new">{STATUS_LABELS.new}</MenuItem>
        <MenuItem value="in_progress">{STATUS_LABELS.in_progress}</MenuItem>
        <MenuItem value="closed">{STATUS_LABELS.closed}</MenuItem>
      </TextField>
      {next && (
        <Button
          size="small"
          variant="contained"
          startIcon={<ArrowForwardIcon />}
          onClick={handleNextStatus}
          title={`Перевести в статус "${STATUS_LABELS[next]}"`}
        >
          {STATUS_LABELS[next]}
        </Button>
      )}
    </Box>
  )
}
