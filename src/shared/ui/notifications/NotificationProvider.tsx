import {
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import Snackbar, { type SnackbarCloseReason } from '@mui/material/Snackbar'
import Alert, { type AlertColor } from '@mui/material/Alert'
import { NotificationContext } from './NotificationContext'

interface Notification {
  key: number
  message: string
  severity: AlertColor
}

interface NotificationProviderProps {
  children: ReactNode
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const [snackPack, setSnackPack] = useState<readonly Notification[]>([])
  const [open, setOpen] = useState(false)
  const [messageInfo, setMessageInfo] = useState<Notification | undefined>(
    undefined
  )
  const keyCounter = useRef(0)

  const notify = useCallback(
    (message: string, severity: AlertColor = 'info') => {
      keyCounter.current += 1
      setSnackPack((prev) => [
        ...prev,
        { message, severity, key: keyCounter.current },
      ])
    },
    []
  )

  // Официальный MUI-паттерн последовательных снэкбаров: текущее сообщение
  // (messageInfo) отделено от очереди (snackPack). Пока показывается одно —
  // следующее ждёт полного закрытия (onExited), а не переоткрывает тост.
  useEffect(() => {
    if (snackPack.length > 0 && !messageInfo) {
      setMessageInfo({ ...snackPack[0] })
      setSnackPack((prev) => prev.slice(1))
      setOpen(true)
    } else if (snackPack.length > 0 && messageInfo && open) {
      // Пришло новое сообщение, пока висит текущее — закрываем текущее.
      setOpen(false)
    }
  }, [snackPack, messageInfo, open])

  const handleClose = useCallback(
    (_event: Event | SyntheticEvent, reason?: SnackbarCloseReason) => {
      if (reason === 'clickaway') {
        return
      }
      setOpen(false)
    },
    []
  )

  const handleAlertClose = useCallback(() => {
    setOpen(false)
  }, [])

  const handleExited = useCallback(() => {
    setMessageInfo(undefined)
  }, [])

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <Snackbar
        key={messageInfo?.key}
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        disableWindowBlurListener
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        slotProps={{
          transition: {
            onExited: handleExited,
          },
        }}
      >
        {messageInfo ? (
          <Alert
            onClose={handleAlertClose}
            severity={messageInfo.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {messageInfo.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </NotificationContext.Provider>
  )
}
