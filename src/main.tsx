import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { config, validateConfig } from './config'
import './styles.css'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element not found')
}

// Валидация конфигурации перед инициализацией Firebase
const configError = validateConfig(config)
if (configError) {
  createRoot(rootElement).render(
    <div
      style={{
        padding: '2rem',
        maxWidth: '800px',
        margin: '4rem auto',
        fontFamily: 'sans-serif',
        border: '2px solid #ef4444',
        borderRadius: '8px',
        backgroundColor: '#fee2e2',
      }}
    >
      <h1 style={{ color: '#991b1b', marginBottom: '1rem' }}>
        Ошибка конфигурации Firebase
      </h1>
      <p style={{ color: '#7f1d1d', marginBottom: '1.5rem', lineHeight: 1.6 }}>
        {configError}
      </p>
      <details style={{ color: '#7f1d1d' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>
          Как исправить?
        </summary>
        <ol style={{ marginTop: '1rem', lineHeight: 1.8 }}>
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
        </ol>
      </details>
    </div>
  )
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}
