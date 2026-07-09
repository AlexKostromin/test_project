import { initializeApp } from 'firebase/app'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'
import { config } from './config'

const app = initializeApp(config.firebase)
export const db = getFirestore(app)

// Подключаем эмулятор ОДИН РАЗ, только если флаг включён
if (config.useEmulator) {
  try {
    connectFirestoreEmulator(db, 'localhost', 8080)
  } catch (error) {
    // Игнорируем ошибку повторного подключения (если hot-reload)
    if (
      !(error instanceof Error) ||
      !error.message.includes('already been called')
    ) {
      throw error
    }
  }
}
