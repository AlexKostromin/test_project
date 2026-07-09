interface FirebaseConfig {
  apiKey: string
  authDomain: string
  projectId: string
  storageBucket: string
  messagingSenderId: string
  appId: string
}

interface AppConfig {
  firebase: FirebaseConfig
  useEmulator: boolean
  emulatorHost: string
  emulatorPort: number
}

function getConfig(): AppConfig {
  // Приоритет: window.__APP_CONFIG__ (Docker runtime) → import.meta.env (local dev)
  const runtimeConfig = window.__APP_CONFIG__

  if (runtimeConfig) {
    return {
      firebase: {
        apiKey: runtimeConfig.firebaseApiKey,
        authDomain: runtimeConfig.firebaseAuthDomain,
        projectId: runtimeConfig.firebaseProjectId,
        storageBucket: runtimeConfig.firebaseStorageBucket,
        messagingSenderId: runtimeConfig.firebaseMessagingSenderId,
        appId: runtimeConfig.firebaseAppId,
      },
      useEmulator: runtimeConfig.useFirebaseEmulator === 'true',
      emulatorHost: runtimeConfig.firestoreEmulatorHost || 'localhost',
      emulatorPort: parseInt(runtimeConfig.firestoreEmulatorPort, 10) || 8080,
    }
  }

  // Fallback на Vite env для локальной разработки
  return {
    firebase: {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? '',
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'demo-lawyer-crm',
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? '',
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '',
      appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '',
    },
    useEmulator: import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true',
    emulatorHost: import.meta.env.VITE_FIRESTORE_EMULATOR_HOST ?? 'localhost',
    emulatorPort: parseInt(import.meta.env.VITE_FIRESTORE_EMULATOR_PORT ?? '8080', 10),
  }
}

export const config = getConfig()

/**
 * Валидирует конфигурацию Firebase.
 * Возвращает текст ошибки, если конфигурация невалидна, иначе null.
 */
export function validateConfig(cfg: AppConfig): string | null {
  if (cfg.useEmulator) {
    return null
  }

  const missing: string[] = []
  if (!cfg.firebase.apiKey) missing.push('FIREBASE_API_KEY')
  if (!cfg.firebase.projectId) missing.push('FIREBASE_PROJECT_ID')
  if (!cfg.firebase.appId) missing.push('FIREBASE_APP_ID')

  if (missing.length > 0) {
    return `Firebase не сконфигурирован. Не заполнены обязательные переменные: ${missing.join(', ')}. Заполните .env по образцу .env.example, см. README.md`
  }

  return null
}
