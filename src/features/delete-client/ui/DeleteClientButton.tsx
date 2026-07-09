import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Client } from '@/entities/client'

interface DeleteClientButtonProps {
  client: Client
  onDelete: (clientId: string) => Promise<void>
}

export function DeleteClientButton({ client, onDelete }: DeleteClientButtonProps) {
  const handleDelete = () => {
    if (window.confirm(`Удалить клиента ${client.name}?`)) {
      void onDelete(client.id)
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
