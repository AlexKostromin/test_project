import type { Client, ClientStatus } from '../types'
import { STATUS_ORDER } from '../types'

/**
 * Подсчитывает клиентов по статусам
 */
export function countByStatus(
  clients: Client[]
): Record<ClientStatus | 'total', number> {
  const counts: Record<ClientStatus | 'total', number> = {
    total: clients.length,
    new: 0,
    in_progress: 0,
    closed: 0,
  }

  for (const client of clients) {
    counts[client.status]++
  }

  return counts
}

/**
 * Нормализует телефон к формату +7XXXXXXXXXX
 * Принимает: 8XXX, +7XXX, +7 (XXX) XXX-XX-XX
 */
export function normalizePhone(input: string): string {
  // Удаляем всё кроме цифр и плюса
  const cleaned = input.replace(/[^\d+]/g, '')

  // Если начинается с 8, заменяем на +7
  if (cleaned.startsWith('8')) {
    return '+7' + cleaned.slice(1)
  }

  // Если начинается с 7 без +, добавляем +
  if (cleaned.startsWith('7') && !cleaned.startsWith('+7')) {
    return '+' + cleaned
  }

  // Если начинается с +7, оставляем как есть
  if (cleaned.startsWith('+7')) {
    return cleaned
  }

  // Иначе добавляем +7 в начало
  return '+7' + cleaned
}

/**
 * Валидирует входные данные клиента
 */
export function validateClientInput(data: {
  name: string
  phone: string
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {}

  const trimmedName = data.name.trim()
  if (!trimmedName) {
    errors.name = 'Имя обязательно'
  } else if (trimmedName.length < 2) {
    errors.name = 'Имя должно содержать минимум 2 символа'
  } else if (trimmedName.length > 100) {
    errors.name = 'Имя не должно превышать 100 символов'
  }

  const normalized = normalizePhone(data.phone)
  // Формат +7XXXXXXXXXX (11 цифр включая +7)
  if (!/^\+7\d{10}$/.test(normalized)) {
    errors.phone = 'Некорректный формат телефона (ожидается +7XXXXXXXXXX)'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Возвращает следующий статус для клиента (переход по порядку)
 * new → in_progress → closed → null
 */
export function nextStatus(current: ClientStatus): ClientStatus | null {
  const currentIndex = STATUS_ORDER.indexOf(current)
  if (currentIndex === -1 || currentIndex === STATUS_ORDER.length - 1) {
    return null
  }
  return STATUS_ORDER[currentIndex + 1]
}
