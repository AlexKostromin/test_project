#!/bin/sh
set -e

# Генерация env.js из переменных окружения
cat > /usr/share/nginx/html/env.js <<EOF
window.__APP_CONFIG__ = {
  firebaseApiKey: "${FIREBASE_API_KEY:-}",
  firebaseAuthDomain: "${FIREBASE_AUTH_DOMAIN:-}",
  firebaseProjectId: "${FIREBASE_PROJECT_ID:-demo-lawyer-crm}",
  firebaseStorageBucket: "${FIREBASE_STORAGE_BUCKET:-}",
  firebaseMessagingSenderId: "${FIREBASE_MESSAGING_SENDER_ID:-}",
  firebaseAppId: "${FIREBASE_APP_ID:-}",
  useFirebaseEmulator: "${USE_FIREBASE_EMULATOR:-false}",
  firestoreEmulatorHost: "${FIRESTORE_EMULATOR_HOST:-localhost}",
  firestoreEmulatorPort: "${FIRESTORE_EMULATOR_PORT:-8080}"
};
EOF

echo "Generated /usr/share/nginx/html/env.js:"
cat /usr/share/nginx/html/env.js

# Запуск nginx
exec nginx -g "daemon off;"
