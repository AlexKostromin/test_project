import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import type { Client, ClientStatus } from '../types'
import { STATUS_LABELS } from '../types'
import { StatusBadge } from './StatusBadge'
import { nextStatus } from '../lib/clients'

interface ClientTableProps {
  clients: Client[]
  loading: boolean
  onStatusChange: (clientId: string, status: ClientStatus) => Promise<void>
  onDelete: (clientId: string) => Promise<void>
}

export function ClientTable({
  clients,
  loading,
  onStatusChange,
  onDelete,
}: ClientTableProps) {
  if (loading) {
    return (
      <TableContainer component={Paper} elevation={1}>
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <CircularProgress />
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
            Загрузка клиентов...
          </Typography>
        </Box>
      </TableContainer>
    )
  }

  if (clients.length === 0) {
    return (
      <TableContainer component={Paper} elevation={1}>
        <Box sx={{ p: 6, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Клиентов пока нет
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Добавьте первого клиента через форму выше
          </Typography>
        </Box>
      </TableContainer>
    )
  }

  const handleDelete = (client: Client) => {
    if (window.confirm(`Удалить клиента ${client.name}?`)) {
      void onDelete(client.id)
    }
  }

  const handleNextStatus = (client: Client) => {
    const next = nextStatus(client.status)
    if (next) {
      void onStatusChange(client.id, next)
    }
  }

  return (
    <TableContainer component={Paper} elevation={1}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'grey.50' }}>
            <TableCell sx={{ fontWeight: 600 }}>Имя</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Телефон</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Статус</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Дата создания</TableCell>
            <TableCell sx={{ fontWeight: 600 }} align="right">
              Действия
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {clients.map((client) => {
            const next = nextStatus(client.status)
            return (
              <TableRow
                key={client.id}
                sx={{ '&:hover': { backgroundColor: 'grey.50' } }}
              >
                <TableCell>{client.name}</TableCell>
                <TableCell>{client.phone}</TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <StatusBadge status={client.status} />
                    <TextField
                      select
                      value={client.status}
                      onChange={(e) => {
                        void onStatusChange(
                          client.id,
                          e.target.value as ClientStatus
                        )
                      }}
                      size="small"
                      sx={{ minWidth: 120 }}
                    >
                      <MenuItem value="new">{STATUS_LABELS.new}</MenuItem>
                      <MenuItem value="in_progress">
                        {STATUS_LABELS.in_progress}
                      </MenuItem>
                      <MenuItem value="closed">{STATUS_LABELS.closed}</MenuItem>
                    </TextField>
                  </Box>
                </TableCell>
                <TableCell>{client.createdAt.toLocaleDateString('ru-RU')}</TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                    {next && (
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<ArrowForwardIcon />}
                        onClick={() => {
                          handleNextStatus(client)
                        }}
                        title={`Перевести в статус "${STATUS_LABELS[next]}"`}
                      >
                        {STATUS_LABELS[next]}
                      </Button>
                    )}
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        handleDelete(client)
                      }}
                      title="Удалить клиента"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
