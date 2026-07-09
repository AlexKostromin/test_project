import { createTheme } from '@mui/material/styles'

// Деловая сине-нейтральная тема для юридической платформы
export const theme = createTheme({
  palette: {
    primary: {
      main: '#3f51b5', // насыщенный индиго
      light: '#5c6bc0',
      dark: '#303f9f',
      contrastText: '#fff',
    },
    secondary: {
      main: '#607d8b', // серо-синий (деловой)
      light: '#78909c',
      dark: '#455a64',
      contrastText: '#fff',
    },
    success: {
      main: '#10b981', // аккуратный зелёный для "закрыт"
      light: '#34d399',
      dark: '#059669',
    },
    warning: {
      main: '#f59e0b', // янтарный для "в работе"
      light: '#fbbf24',
      dark: '#d97706',
    },
    info: {
      main: '#3b82f6', // синий для "новый"
      light: '#60a5fa',
      dark: '#2563eb',
    },
    background: {
      default: '#f5f5f5', // нейтральный серый фон
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#616161',
    },
  },
  shape: {
    borderRadius: 8, // умеренное скругление
  },
  typography: {
    fontFamily: 'Roboto, -apple-system, BlinkMacSystemFont, sans-serif',
    h1: {
      fontSize: '1.75rem',
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h2: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    button: {
      textTransform: 'none', // не кричащие кнопки
      fontWeight: 500,
    },
  },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 2px 6px rgba(0,0,0,0.1)',
    '0 4px 12px rgba(0,0,0,0.12)',
    '0 8px 24px rgba(0,0,0,0.14)',
    '0 12px 32px rgba(0,0,0,0.16)',
    '0 16px 48px rgba(0,0,0,0.18)',
    '0 20px 64px rgba(0,0,0,0.2)',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 2px 6px rgba(0,0,0,0.1)',
    '0 4px 12px rgba(0,0,0,0.12)',
    '0 8px 24px rgba(0,0,0,0.14)',
    '0 12px 32px rgba(0,0,0,0.16)',
    '0 16px 48px rgba(0,0,0,0.18)',
    '0 20px 64px rgba(0,0,0,0.2)',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 2px 6px rgba(0,0,0,0.1)',
    '0 4px 12px rgba(0,0,0,0.12)',
    '0 8px 24px rgba(0,0,0,0.14)',
    '0 12px 32px rgba(0,0,0,0.16)',
    '0 16px 48px rgba(0,0,0,0.18)',
    '0 20px 64px rgba(0,0,0,0.2)',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 2px 6px rgba(0,0,0,0.1)',
    '0 4px 12px rgba(0,0,0,0.12)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        },
      },
    },
  },
})
