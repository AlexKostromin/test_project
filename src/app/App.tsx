import { useState, useMemo } from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Container from '@mui/material/Container'
import Alert from '@mui/material/Alert'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import Box from '@mui/material/Box'
import type { ClientStatus } from '@/entities/client'
import { useClients } from '@/entities/client'
import { ClientForm } from '@/features/add-client'
import { ClientTable } from '@/widgets/clients-table'
import { StatusCounters } from '@/widgets/status-counters'

export function App() {
  const { clients, loading, error, addClient, updateClientStatus, deleteClient } =
    useClients()
  const [selectedStatus, setSelectedStatus] = useState<ClientStatus | 'all'>(
    'all'
  )
  const [errorVisible, setErrorVisible] = useState(true)

  const filteredClients = useMemo(() => {
    if (selectedStatus === 'all') {
      return clients
    }
    return clients.filter((c) => c.status === selectedStatus)
  }, [clients, selectedStatus])

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
      <AppBar
        position="static"
        color="default"
        elevation={0}
        sx={{
          backgroundColor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Toolbar>
          <Typography variant="h1" component="h1" color="text.primary">
            Мини-CRM для юриста
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {error && errorVisible && (
          <Alert
            severity="error"
            sx={{ mb: 3 }}
            action={
              <IconButton
                aria-label="закрыть"
                color="inherit"
                size="small"
                onClick={() => {
                  setErrorVisible(false)
                }}
              >
                <CloseIcon fontSize="inherit" />
              </IconButton>
            }
          >
            {error}
          </Alert>
        )}

        <StatusCounters
          clients={clients}
          selectedStatus={selectedStatus}
          onStatusSelect={setSelectedStatus}
        />

        <ClientForm onSubmit={addClient} />

        <ClientTable
          clients={filteredClients}
          loading={loading}
          onStatusChange={updateClientStatus}
          onDelete={deleteClient}
        />
      </Container>
    </Box>
  )
}
