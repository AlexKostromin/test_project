import { useMemo } from 'react'
import Stack from '@mui/material/Stack'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import type { Client, ClientStatus } from '../types'
import { STATUS_LABELS } from '../types'
import { countByStatus } from '../lib/clients'

interface StatusCountersProps {
  clients: Client[]
  selectedStatus: ClientStatus | 'all'
  onStatusSelect: (status: ClientStatus | 'all') => void
}

export function StatusCounters({
  clients,
  selectedStatus,
  onStatusSelect,
}: StatusCountersProps) {
  const counts = useMemo(() => countByStatus(clients), [clients])

  const counters: Array<{
    label: string
    value: number
    status: ClientStatus | 'all'
    color?: string
  }> = [
    { label: 'Всего клиентов', value: counts.total, status: 'all' },
    {
      label: STATUS_LABELS.new,
      value: counts.new,
      status: 'new',
      color: 'info.main',
    },
    {
      label: STATUS_LABELS.in_progress,
      value: counts.in_progress,
      status: 'in_progress',
      color: 'warning.main',
    },
    {
      label: STATUS_LABELS.closed,
      value: counts.closed,
      status: 'closed',
      color: 'success.main',
    },
  ]

  return (
    <Box sx={{ mb: 3 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          '& > *': {
            flex: { sm: 1 },
          },
        }}
      >
        {counters.map((counter) => (
          <Card
            key={counter.status}
            elevation={selectedStatus === counter.status ? 3 : 1}
            sx={{
              border: 2,
              borderColor:
                selectedStatus === counter.status
                  ? 'primary.main'
                  : 'transparent',
              transition: 'all 0.2s',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: 3,
              },
            }}
          >
            <CardActionArea
              onClick={() => {
                onStatusSelect(counter.status)
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: 3 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                  sx={{ fontSize: '0.875rem' }}
                >
                  {counter.label}
                </Typography>
                <Typography
                  variant="h3"
                  component="div"
                  sx={{
                    fontWeight: 700,
                    fontSize: '2rem',
                    color: counter.color ?? 'text.primary',
                  }}
                >
                  {counter.value}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Stack>
    </Box>
  )
}
