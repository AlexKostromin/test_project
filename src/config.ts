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
  }
}

export const config = getConfig()
