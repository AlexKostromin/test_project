# Мини-CRM для юриста

Прототип CRM-системы для управления клиентами юридической практики, реализованный на React 18 + TypeScript + Firebase Firestore.

## Стек технологий

- **React 18** с TypeScript
- **Vite** (сборка и dev-сервер)
- **Firebase Firestore** (модульный SDK v10+) для хранения данных
- **Docker** для изолированного запуска
- **Firebase Emulator Suite** для локальной разработки без реального Firebase-проекта
- **ESLint** (flat config) + `typescript-eslint` для линтинга
- Чистый CSS (без UI-фреймворков)

## Функциональность

- Просмотр списка клиентов в табличном виде
- Добавление нового клиента (имя, телефон, статус)
- Изменение статуса клиента через выпадающий список или кнопку «Следующий статус»
- Счётчики клиентов по статусам (Всего / Новые / В работе / Закрыты)
- Фильтрация клиентов по статусу (клик по карточке счётчика)
- Удаление клиента с подтверждением
- Realtime-синхронизация (изменения видны сразу, без перезагрузки)
- Валидация на уровне Firestore Rules и в клиентском коде
- Нормализация телефона к формату `+7XXXXXXXXXX`
- Адаптивная вёрстка (таблица скроллится на узких экранах)

## Быстрый старт (Docker)

**Одна команда запускает всё:**

```bash
docker compose up
```

Приложение будет доступно на http://localhost:3000

Эмулятор Firestore поднимется на порту 8080, UI эмулятора — http://localhost:4000

Данные персистятся между перезапусками в Docker volume `firestore-data`.

## Запуск локально (без Docker)

### Требования

- Node.js 20+
- Java Runtime Environment (для Firebase Emulator)
- Firebase CLI: `npm install -g firebase-tools`

### Шаги

1. Установить зависимости:

```bash
npm install
```

2. Создать файл `.env` (скопировать из `.env.example`):

```bash
cp .env.example .env
```

Убедиться, что `USE_FIREBASE_EMULATOR=true`.

3. Запустить эмулятор Firestore в отдельном терминале:

```bash
firebase emulators:start --only firestore --project demo-lawyer-crm
```

4. Запустить dev-сервер Vite:

```bash
npm run dev
```

Приложение откроется на http://localhost:5173

## Подключение реального Firebase-проекта

Если нужно работать с реальным Firestore (не эмулятором):

1. Создать Firebase-проект в [Firebase Console](https://console.firebase.google.com/)
2. Включить Firestore Database (режим Native)
3. Зарегистрировать веб-приложение в настройках проекта
4. Скопировать конфиг Firebase
5. Заполнить `.env`:

```env
USE_FIREBASE_EMULATOR=false
FIREBASE_API_KEY=AIza...
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:web:abc123
```

6. Задеплоить Firestore Rules:

```bash
firebase deploy --only firestore:rules
```

7. **ВАЖНО:** Перед продакшеном обновить `firestore.rules` — добавить проверку аутентификации:

```javascript
allow read, write: if request.auth != null && /* остальные правила */;
```

Сейчас правила разрешают анонимный доступ — это безопасно только для прототипа с эмулятором.

## Структура проекта

```
lawyer-crm/
├── Dockerfile                      # Multi-stage сборка: Node → Nginx
├── Dockerfile.emulator             # Firebase Emulator Suite с JRE
├── docker-compose.yml              # Оркестрация web + emulator
├── docker-entrypoint.sh            # Генерация env.js из переменных окружения
├── nginx.conf                      # SPA fallback для Nginx
├── firebase.json                   # Конфигурация эмулятора
├── .firebaserc                     # Привязка к проекту demo-lawyer-crm
├── firestore.rules                 # Security Rules с валидацией схемы
├── package.json
├── tsconfig.json  tsconfig.node.json  vite.config.ts  eslint.config.js
├── index.html
└── src/
    ├── main.tsx                    # Точка входа React
    ├── App.tsx                     # Корневой компонент
    ├── styles.css                  # Все стили в одном файле
    ├── vite-env.d.ts               # Типы для Vite и window.__APP_CONFIG__
    ├── config.ts                   # Чтение конфига (runtime → fallback на Vite env)
    ├── firebase.ts                 # Инициализация Firebase + эмулятор
    ├── types.ts                    # Client, ClientStatus, STATUS_LABELS, STATUS_ORDER
    ├── lib/
    │   └── clients.ts              # Чистые функции: валидация, нормализация, подсчёт
    ├── hooks/
    │   └── useClients.ts           # onSnapshot + CRUD операции
    └── components/
        ├── ClientForm.tsx          # Форма добавления клиента
        ├── ClientTable.tsx         # Таблица с клиентами
        ├── StatusBadge.tsx         # Цветной бейдж статуса
        └── StatusCounters.tsx      # Карточки счётчиков + фильтрация
```

### Архитектурные решения

- **Счётчики выводятся из массива клиентов** (`useMemo` в `StatusCounters`), а не хранятся отдельным документом в Firestore — избегаем рассинхрона между счётчиками и данными.
- **Один realtime-подписчик** `onSnapshot` на коллекцию `clients` (с сортировкой `orderBy('createdAt', 'desc')`) питает и таблицу, и счётчики.
- **Конфиг Firebase читается в рантайме** из `window.__APP_CONFIG__` (генерится `docker-entrypoint.sh` из env-переменных), с fallback на `import.meta.env.VITE_*` для локальной разработки. Причина: один Docker-образ можно переносить между окружениями без пересборки.
- **Бизнес-логика изолирована** в `src/lib/clients.ts` (чистые функции без зависимостей от React/Firebase) — легко покрыть unit-тестами.
- **Русские подписи статусов** (`STATUS_LABELS`) — только в UI-слое, в БД хранятся стабильные английские коды (`'new' | 'in_progress' | 'closed'`).

## Модель данных

Коллекция `clients`, каждый документ:

| Поле        | Тип                                      | Описание                                   |
| ----------- | ---------------------------------------- | ------------------------------------------ |
| `name`      | `string`                                 | Имя клиента (2-100 символов, обязательно)  |
| `phone`     | `string`                                 | Телефон в формате `+7XXXXXXXXXX`           |
| `status`    | `'new' \| 'in_progress' \| 'closed'`     | Статус дела                                |
| `createdAt` | `timestamp`                              | Дата создания записи                       |
| `updatedAt` | `timestamp`                              | Дата последнего изменения                  |

Валидация на уровне Firestore Rules (см. `firestore.rules`):
- `name` — строка 2-100 символов
- `phone` — соответствует регулярке `^\+7\d{10}$`
- `status` — один из трёх допустимых значений
- Все поля обязательны

## Команды разработки

```bash
npm install          # Установка зависимостей
npm run dev          # Dev-сервер Vite (http://localhost:5173)
npm run build        # Сборка для продакшена (tsc + vite build)
npm run preview      # Предпросмотр production-сборки
npm run lint         # ESLint проверка
```

## Docker команды

```bash
docker compose build              # Пересобрать образы
docker compose up                 # Запустить (Ctrl+C для остановки)
docker compose up -d              # Запустить в фоне
docker compose down               # Остановить и удалить контейнеры
docker compose down -v            # + удалить volumes (данные эмулятора)
docker compose logs web           # Логи веб-сервера
docker compose logs firestore-emulator  # Логи эмулятора
```

## Что осознанно НЕ реализовано

Следующие возможности выходят за рамки прототипа и требуют дополнительного времени:

### Аутентификация
- Нет Firebase Authentication
- Firestore Rules разрешают анонимный доступ (только для прототипа!)
- Перед продакшеном нужно добавить `if request.auth != null` в rules

### Пагинация
- Все клиенты загружаются сразу
- На больших объёмах (>1000 записей) нужна server-side пагинация через `startAfter()`

### Серверная фильтрация
- Фильтрация по статусу работает client-side (подходит до ~10k записей)
- Для масштаба нужны Firestore queries с `where('status', '==', ...)`

### Поиск
- Нет полнотекстового поиска по имени/телефону
- Требует интеграции с Algolia или хранения нормализованных данных для поиска

### Тесты
- Нет unit-тестов для `src/lib/clients.ts`
- Нет интеграционных тестов с Firebase Emulator
- Нет E2E-тестов (Playwright/Cypress)

### Дополнительные поля
- Нет email, адреса, комментариев, прикреплённых файлов
- Нет истории изменений статуса

### Уведомления
- Нет email/SMS уведомлений при смене статуса

### Экспорт
- Нет выгрузки в Excel/CSV

### CI/CD
- Нет автоматического деплоя в Firebase Hosting

## Лицензия

Прототип для демонстрационных целей. Использование на свой риск.
