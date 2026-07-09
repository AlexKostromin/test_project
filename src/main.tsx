import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Alert from '@mui/material/Alert'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import { App } from '@/app'
import { config, validateConfig } from '@/shared/config/config'
import { theme } from '@/app/providers/theme'
import { NotificationProvider } from '@/shared/ui/notifications'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element not found')
}

// Валидация конфигурации перед инициализацией Firebase
const configError = validateConfig(config)
if (configError) {
  createRoot(rootElement).render(
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Paper elevation={2} sx={{ p: 4, border: '2px solid', borderColor: 'error.main' }}>
          <Alert severity="error" sx={{ mb: 3 }}>
            <Typography variant="h6" component="h1" gutterBottom>
              Ошибка конфигурации Firebase
            </Typography>
          </Alert>
          <Typography variant="body1" color="error.dark" sx={{ mb: 2 }}>
            {configError}
          </Typography>
          <Box component="details" sx={{ color: 'error.dark' }}>
            <Box component="summary" sx={{ cursor: 'pointer', fontWeight: 600, mb: 2 }}>
              Как исправить?
            </Box>
            <Box component="ol" sx={{ pl: 2, lineHeight: 1.8 }}>
              <li>
                Создайте файл <code>.env</code> в корне проекта по образцу{' '}
                <code>.env.example</code>
              </li>
              <li>
                Заполните Firebase-переменные значениями из консоли Firebase (см.
                README.md раздел "Подключение реального Firebase-проекта")
              </li>
              <li>
                Пересоберите и перезапустите приложение:{' '}
                <code>docker compose down && docker compose build && docker compose up</code>
              </li>
            </Box>
          </Box>
        </Paper>
      </Container>
    </ThemeProvider>
  )
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <NotificationProvider>
          <App />
        </NotificationProvider>
      </ThemeProvider>
    </StrictMode>
  )
}
