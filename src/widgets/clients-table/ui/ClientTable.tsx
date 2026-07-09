import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import type { Client, ClientStatus } from '@/entities/client'
import { StatusBadge } from '@/entities/client'
import { StatusChanger } from '@/features/change-client-status'
import { DeleteClientButton } from '@/features/delete-client'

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

  return (
    <TableContainer component={Paper} elevation={1}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'background.default' }}>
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
          {clients.map((client) => (
            <TableRow
              key={client.id}
              sx={{ '&:hover': { backgroundColor: 'action.hover' } }}
            >
              <TableCell>{client.name}</TableCell>
              <TableCell>{client.phone}</TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <StatusBadge status={client.status} />
                  <StatusChanger client={client} onStatusChange={onStatusChange} />
                </Box>
              </TableCell>
              <TableCell>{client.createdAt.toLocaleDateString('ru-RU')}</TableCell>
              <TableCell align="right">
                <DeleteClientButton client={client} onDelete={onDelete} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
