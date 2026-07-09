import { useMemo } from 'react'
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

  return (
    <div className="counters">
      <button
        className={`counter-card ${selectedStatus === 'all' ? 'active' : ''}`}
        onClick={() => {
          onStatusSelect('all')
        }}
      >
        <div className="counter-label">Всего клиентов</div>
        <div className="counter-value">{counts.total}</div>
      </button>

      <button
        className={`counter-card ${selectedStatus === 'new' ? 'active' : ''}`}
        onClick={() => {
          onStatusSelect('new')
        }}
      >
        <div className="counter-label">{STATUS_LABELS.new}</div>
        <div className="counter-value counter-new">{counts.new}</div>
      </button>

      <button
        className={`counter-card ${selectedStatus === 'in_progress' ? 'active' : ''}`}
        onClick={() => {
          onStatusSelect('in_progress')
        }}
      >
        <div className="counter-label">{STATUS_LABELS.in_progress}</div>
        <div className="counter-value counter-in-progress">
          {counts.in_progress}
        </div>
      </button>

      <button
        className={`counter-card ${selectedStatus === 'closed' ? 'active' : ''}`}
        onClick={() => {
          onStatusSelect('closed')
        }}
      >
        <div className="counter-label">{STATUS_LABELS.closed}</div>
        <div className="counter-value counter-closed">{counts.closed}</div>
      </button>
    </div>
  )
}
