import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import type { ClientStatus } from '@/entities/client'
import { STATUS_LABELS } from '@/entities/client'
import { clientFormSchema, type ClientFormValues } from '../model/schema'
import { useNotify } from '@/shared/ui/notifications'

interface ClientFormProps {
  onSubmit: (data: {
    name: string
    phone: string
    status: ClientStatus
  }) => Promise<void>
}

export function ClientForm({ onSubmit }: ClientFormProps) {
  const notify = useNotify()
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      status: 'new',
    },
  })

  const onFormSubmit = handleSubmit(async (values) => {
    try {
      await onSubmit(values)
      notify(`Клиент «${values.name.trim()}» добавлен`, 'success')
      reset()
    } catch (err) {
      setError('root', {
        message: err instanceof Error ? err.message : 'Не удалось добавить клиента',
      })
    }
  })

  const handleFormSubmit = (e: React.FormEvent) => {
    void onFormSubmit(e)
  }

  return (
    <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h2" gutterBottom>
        Добавить клиента
      </Typography>

      {errors.root && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errors.root.message}
        </Alert>
      )}

      <Box component="form" onSubmit={handleFormSubmit} noValidate>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: 'flex-start' }}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Имя"
                disabled={isSubmitting}
                placeholder="Иванов Иван Иванович"
                error={Boolean(errors.name)}
                helperText={errors.name?.message}
                size="small"
                sx={{ flex: { sm: 2 }, width: { xs: '100%', sm: 'auto' } }}
              />
            )}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Телефон"
                type="tel"
                disabled={isSubmitting}
                placeholder="+7 (999) 123-45-67"
                error={Boolean(errors.phone)}
                helperText={errors.phone?.message}
                size="small"
                sx={{ flex: { sm: 2 }, width: { xs: '100%', sm: 'auto' } }}
              />
            )}
          />

          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="Статус"
                disabled={isSubmitting}
                size="small"
                sx={{ flex: { sm: 1 }, width: { xs: '100%', sm: 'auto' }, minWidth: 120 }}
              >
                <MenuItem value="new">{STATUS_LABELS.new}</MenuItem>
                <MenuItem value="in_progress">{STATUS_LABELS.in_progress}</MenuItem>
                <MenuItem value="closed">{STATUS_LABELS.closed}</MenuItem>
              </TextField>
            )}
          />

          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            sx={{
              height: '40px',
              flex: { sm: 1 },
              width: { xs: '100%', sm: 'auto' },
              minWidth: 120,
            }}
          >
            {isSubmitting ? (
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
