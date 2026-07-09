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

### Шаг 1: Создать Firebase-проект

1. Откройте [Firebase Console](https://console.firebase.google.com/)
2. Нажмите «Add project» (Добавить проект)
3. Введите название проекта (например, `lawyer-crm-production`)
4. Следуйте шагам мастера создания проекта

### Шаг 2: Создать Cloud Firestore базу данных

1. В меню слева выберите **Build → Firestore Database**
2. Нажмите «Create database»
3. **Выберите режим:** **Native mode** (не Datastore mode!)
4. **Выберите регион:**
   - Для российской аудитории рекомендуется **`europe-west3`** (Франкфурт, Германия) — ближайший регион к РФ
   - **ВАЖНО:** Регион нельзя изменить после создания базы!
5. **Security Rules:** выберите «Start in production mode» (правила заблокируют доступ до деплоя наших правил)

### Шаг 3: Зарегистрировать Web-приложение

1. В Project Overview → нажмите иконку **Web** (`</>`)
2. Введите название приложения (например, `lawyer-crm-web`)
3. **Не включайте** Firebase Hosting (сделаем позже)
4. Нажмите «Register app»
5. Скопируйте объект `firebaseConfig` из секции **SDK setup and configuration → Config**:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### Шаг 4: Заполнить `.env`

Создайте файл `.env` в корне проекта (или скопируйте `.env.example`):

```bash
cp .env.example .env
```

Заполните значения из `firebaseConfig`:

```env
USE_FIREBASE_EMULATOR=false

FIREBASE_API_KEY=AIza...
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=1:123456789:web:abc123
```

**Важная заметка о безопасности:**

`FIREBASE_API_KEY` **не является секретом**. Это публичный идентификатор, который безопасно встраивается в клиентский код и передаётся в браузер. Реальная защита данных обеспечивается через:
- **Firestore Security Rules** (проверка прав доступа на уровне базы)
- **Firebase Authentication** (идентификация пользователей)

Именно поэтому текущие открытые правила (`allow read: if true; allow write: if ...`) — **дыра безопасности**, годная только для прототипа с эмулятором. Перед продакшеном обязательно добавьте Firebase Auth и измените правила на `allow read, write: if request.auth != null && ...`.

### Шаг 5: Установить Firebase CLI (если ещё не установлен)

```bash
npm install -g firebase-tools
```

Войдите в аккаунт:

```bash
firebase login
```

Привяжите проект к локальной директории:

```bash
firebase use --add
```

Выберите созданный проект из списка, введите алиас (например, `production`).

### Шаг 6: Задеплоить Firestore Rules

```bash
firebase deploy --only firestore:rules
```

Это применит правила из `firestore.rules` к вашей реальной базе данных.

### Шаг 7: Запустить приложение с реальным Firebase

**В Docker:**

```bash
docker compose build
docker compose up
```

Эмулятор **не поднимется** (он вынесен в профиль `emulator`), приложение подключится к реальному Firestore.

**Локально (без Docker):**

```bash
npm run dev
```

Откройте http://localhost:5173 — приложение работает с реальным Firestore.

## Деплой на Firebase Hosting

Firebase Hosting — это CDN для статических сайтов с автоматическим SSL-сертификатом и глобальным кешированием.

### Шаги деплоя:

1. Убедитесь, что Firebase CLI установлен и вы авторизованы (`firebase login`)

2. Соберите production-бандл:

```bash
npm run build
```

3. Задеплойте приложение и правила:

```bash
firebase deploy --only hosting,firestore:rules
```

4. После завершения деплоя Firebase CLI выведет URL вашего приложения:

```
Hosting URL: https://your-project-id.web.app
```

Откройте этот URL — приложение работает на Firebase Hosting с вашей реальной Firestore-базой.

### Обновление деплоя

При изменении кода:

```bash
npm run build
firebase deploy --only hosting
```

При изменении Firestore Rules:

```bash
firebase deploy --only firestore:rules
```

### Примечание

Firebase Hosting автоматически читает конфигурацию из `firebase.json` (секция `hosting`). Настроено:
- `public: "dist"` — папка со сборкой Vite
- SPA fallback: все запросы перенаправляются на `/index.html` (для client-side роутинга)

## Работа с эмулятором в Docker

Если нужно запустить эмулятор вместе с приложением (например, для локальной разработки в Docker):

```bash
docker compose --profile emulator up
```

Это поднимет:
- Firestore Emulator на порту 8080 (UI на 4000)
- Web-приложение на порту 3000 (подключённое к эмулятору)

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
