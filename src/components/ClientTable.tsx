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
      <div className="table-container">
        <div className="loading">Загрузка клиентов...</div>
      </div>
    )
  }

  if (clients.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <p>Клиентов пока нет</p>
          <p className="empty-hint">Добавьте первого клиента через форму выше</p>
        </div>
      </div>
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
    <div className="table-container">
      <table className="client-table">
        <thead>
          <tr>
            <th>Имя</th>
            <th>Телефон</th>
            <th>Статус</th>
            <th>Дата создания</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => {
            const next = nextStatus(client.status)
            return (
              <tr key={client.id}>
                <td>{client.name}</td>
                <td>{client.phone}</td>
                <td>
                  <div className="status-cell">
                    <StatusBadge status={client.status} />
                    <select
                      value={client.status}
                      onChange={(e) => {
                        void onStatusChange(
                          client.id,
                          e.target.value as ClientStatus
                        )
                      }}
                      className="status-select"
                    >
                      <option value="new">{STATUS_LABELS.new}</option>
                      <option value="in_progress">
                        {STATUS_LABELS.in_progress}
                      </option>
                      <option value="closed">{STATUS_LABELS.closed}</option>
                    </select>
                  </div>
                </td>
                <td>{client.createdAt.toLocaleDateString('ru-RU')}</td>
                <td>
                  <div className="actions">
                    {next && (
                      <button
                        className="btn-next"
                        onClick={() => {
                          handleNextStatus(client)
                        }}
                        title={`Перевести в статус "${STATUS_LABELS[next]}"`}
                      >
                        → {STATUS_LABELS[next]}
                      </button>
                    )}
                    <button
                      className="btn-delete"
                      onClick={() => {
                        handleDelete(client)
                      }}
                      title="Удалить клиента"
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
