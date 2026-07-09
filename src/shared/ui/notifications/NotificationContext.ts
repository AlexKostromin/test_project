import { createContext } from 'react'
import type { AlertColor } from '@mui/material/Alert'

export interface NotificationContextValue {
  notify: (message: string, severity?: AlertColor) => void
}

export const NotificationContext = createContext<NotificationContextValue | null>(null)
