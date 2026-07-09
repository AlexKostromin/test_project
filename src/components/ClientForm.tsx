import { useState, type FormEvent } from 'react'
import type { ClientStatus } from '../types'
import { STATUS_LABELS } from '../types'
import { validateClientInput } from '../lib/clients'

interface ClientFormProps {
  onSubmit: (data: {
    name: string
    phone: string
    status: ClientStatus
  }) => Promise<void>
}

export function ClientForm({ onSubmit }: ClientFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<ClientStatus>('new')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const validation = validateClientInput({ name, phone })
    if (!validation.valid) {
      setErrors(validation.errors)
      return
    }

    setErrors({})
    setSubmitting(true)
    setSubmitError(null)

    void (async () => {
      try {
        await onSubmit({ name, phone, status })
        // Очищаем форму после успешного добавления
        setName('')
        setPhone('')
        setStatus('new')
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : 'Не удалось добавить клиента'
        )
      } finally {
        setSubmitting(false)
      }
    })()
  }

  return (
    <form className="client-form" onSubmit={handleSubmit}>
      <h2>Добавить клиента</h2>

      {submitError && <div className="error-banner">{submitError}</div>}

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Имя</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
            }}
            disabled={submitting}
            placeholder="Иванов Иван Иванович"
          />
          {errors.name && <div className="field-error">{errors.name}</div>}
        </div>

        <div className="form-field">
          <label htmlFor="phone">Телефон</label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
            }}
            disabled={submitting}
            placeholder="+7 (999) 123-45-67"
          />
          {errors.phone && <div className="field-error">{errors.phone}</div>}
        </div>

        <div className="form-field">
          <label htmlFor="status">Статус</label>
          <select
            id="status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as ClientStatus)
            }}
            disabled={submitting}
          >
            <option value="new">{STATUS_LABELS.new}</option>
            <option value="in_progress">{STATUS_LABELS.in_progress}</option>
            <option value="closed">{STATUS_LABELS.closed}</option>
          </select>
        </div>

        <div className="form-field">
          <button type="submit" disabled={submitting}>
            {submitting ? 'Добавление...' : 'Добавить'}
          </button>
        </div>
      </div>
    </form>
  )
}
