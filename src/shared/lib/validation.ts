import { normalizePhone } from './phone'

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
