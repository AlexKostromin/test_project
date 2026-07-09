import { useState, type FormEvent } from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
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
    <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h2" gutterBottom>
        Добавить клиента
      </Typography>

      {submitError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {submitError}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: 'flex-start' }}
        >
          <TextField
            label="Имя"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
            }}
            disabled={submitting}
            placeholder="Иванов Иван Иванович"
            error={Boolean(errors.name)}
            helperText={errors.name}
            size="small"
            sx={{ flex: { sm: 2 }, width: { xs: '100%', sm: 'auto' } }}
          />

          <TextField
            label="Телефон"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
            }}
            disabled={submitting}
            placeholder="+7 (999) 123-45-67"
            error={Boolean(errors.phone)}
            helperText={errors.phone}
            size="small"
            sx={{ flex: { sm: 2 }, width: { xs: '100%', sm: 'auto' } }}
          />

          <TextField
            select
            label="Статус"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as ClientStatus)
            }}
            disabled={submitting}
            size="small"
            sx={{ flex: { sm: 1 }, width: { xs: '100%', sm: 'auto' }, minWidth: 120 }}
          >
            <MenuItem value="new">{STATUS_LABELS.new}</MenuItem>
            <MenuItem value="in_progress">{STATUS_LABELS.in_progress}</MenuItem>
            <MenuItem value="closed">{STATUS_LABELS.closed}</MenuItem>
          </TextField>

          <Button
            type="submit"
            variant="contained"
            disabled={submitting}
            sx={{
              height: '40px',
              flex: { sm: 1 },
              width: { xs: '100%', sm: 'auto' },
              minWidth: 120,
            }}
          >
            {submitting ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              'Добавить'
            )}
          </Button>
        </Stack>
      </Box>
    </Paper>
  )
}
