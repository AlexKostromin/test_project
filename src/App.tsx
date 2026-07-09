import { useState, useMemo } from 'react'
import type { ClientStatus } from './types'
import { useClients } from './hooks/useClients'
import { ClientForm } from './components/ClientForm'
import { ClientTable } from './components/ClientTable'
import { StatusCounters } from './components/StatusCounters'

export function App() {
  const { clients, loading, error, addClient, updateClientStatus, deleteClient } =
    useClients()
  const [selectedStatus, setSelectedStatus] = useState<ClientStatus | 'all'>(
    'all'
  )

  const filteredClients = useMemo(() => {
    if (selectedStatus === 'all') {
      return clients
    }
    return clients.filter((c) => c.status === selectedStatus)
  }, [clients, selectedStatus])

  return (
    <div className="app">
      <header className="header">
        <h1>Мини-CRM для юриста</h1>
      </header>

      <main className="main">
        {error && <div className="error-banner">{error}</div>}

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
      </main>
    </div>
  )
}
