import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Client } from '@/entities/client'
import { useNotify } from '@/shared/ui/notifications'

interface DeleteClientButtonProps {
  client: Client
  onDelete: (clientId: string) => Promise<void>
}

export function DeleteClientButton({ client, onDelete }: DeleteClientButtonProps) {
  const notify = useNotify()

  const handleDelete = () => {
    if (window.confirm(`Удалить клиента ${client.name}?`)) {
      void (async () => {
        try {
          await onDelete(client.id)
          notify(`Клиент «${client.name}» удалён`, 'info')
        } catch (err) {
          notify(
            `Не удалось удалить клиента: ${err instanceof Error ? err.message : 'Неизвестная ошибка'}`,
            'error'
          )
        }
      })()
    }
  }

  return (
    <IconButton
      size="small"
      color="error"
      onClick={handleDelete}
      title="Удалить клиента"
    >
      <DeleteIcon />
    </IconButton>
  )
}
