import { createTheme } from '@mui/material/styles'

// Пергаментная тема для юридической платформы
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2A2E37', // графит (чернильно-графитовый акцент)
      light: '#3E434F',
      dark: '#1A1D24',
      contrastText: '#fff',
    },
    secondary: {
      main: '#D4A054', // золотой акцент
      light: '#E0B370',
      dark: '#B88A45',
      contrastText: '#0E1116',
    },
    background: {
      default: '#EEE8DA', // тёплый кремовый пергамент
      paper: '#F7F2E6', // светлый пергамент для карточек
    },
    text: {
      primary: '#0E1116', // чернила
      secondary: '#5A6475', // приглушённый
    },
    divider: '#D9D2BF', // мягкий бордер
  },
  shape: {
    borderRadius: 12, // мягкое скругление
  },
  typography: {
    fontSize: 15,
    fontFamily: 'Roboto, -apple-system, BlinkMacSystemFont, sans-serif',
    body1: {
      lineHeight: 1.6,
    },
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
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shadows: [
    'none',
    '0 1px 2px rgba(0,0,0,0.06)',
    '0 2px 4px rgba(0,0,0,0.08)',
    '0 3px 6px rgba(0,0,0,0.09)',
    '0 4px 8px rgba(0,0,0,0.1)',
    '0 6px 12px rgba(0,0,0,0.11)',
    '0 8px 16px rgba(0,0,0,0.12)',
    '0 10px 20px rgba(0,0,0,0.13)',
    '0 1px 2px rgba(0,0,0,0.06)',
    '0 2px 4px rgba(0,0,0,0.08)',
    '0 3px 6px rgba(0,0,0,0.09)',
    '0 4px 8px rgba(0,0,0,0.1)',
    '0 6px 12px rgba(0,0,0,0.11)',
    '0 8px 16px rgba(0,0,0,0.12)',
    '0 10px 20px rgba(0,0,0,0.13)',
    '0 1px 2px rgba(0,0,0,0.06)',
    '0 2px 4px rgba(0,0,0,0.08)',
    '0 3px 6px rgba(0,0,0,0.09)',
    '0 4px 8px rgba(0,0,0,0.1)',
    '0 6px 12px rgba(0,0,0,0.11)',
    '0 8px 16px rgba(0,0,0,0.12)',
    '0 10px 20px rgba(0,0,0,0.13)',
    '0 1px 2px rgba(0,0,0,0.06)',
    '0 2px 4px rgba(0,0,0,0.08)',
    '0 3px 6px rgba(0,0,0,0.09)',
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#EEE8DA',
        },
      },
    },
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
          boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
        },
      },
    },
  },
})
