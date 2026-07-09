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
