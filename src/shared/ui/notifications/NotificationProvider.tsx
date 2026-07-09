import { useState, useCallback, useEffect, type ReactNode } from 'react'
import Snackbar from '@mui/material/Snackbar'
import Alert, { type AlertColor } from '@mui/material/Alert'
import { NotificationContext } from './NotificationContext'

interface Notification {
  id: number
  message: string
  severity: AlertColor
}

interface NotificationProviderProps {
  children: ReactNode
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [currentId, setCurrentId] = useState(0)
  const [open, setOpen] = useState(false)

  const notify = useCallback(
    (message: string, severity: AlertColor = 'info') => {
      const id = currentId
      setCurrentId((prev) => prev + 1)
      setNotifications((prev) => [...prev, { id, message, severity }])
    },
    [currentId]
  )

  const handleClose = useCallback(() => {
    setOpen(false)
  }, [])

  const handleExited = useCallback(() => {
    setNotifications((prev) => prev.slice(1))
  }, [])

  useEffect(() => {
    if (notifications.length > 0 && !open) {
      setOpen(true)
    }
  }, [notifications, open])

  const currentNotification = notifications[0]
  const hasNotification = notifications.length > 0

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        slotProps={{
          transition: {
            onExited: handleExited,
          },
        }}
      >
        {hasNotification ? (
          <Alert
            onClose={handleClose}
            severity={currentNotification.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {currentNotification.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </NotificationContext.Provider>
  )
}
