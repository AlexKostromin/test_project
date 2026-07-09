import { z } from 'zod'
import { normalizePhone } from '@/shared/lib/phone'

export const clientFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(100, 'Имя не должно превышать 100 символов'),
  phone: z
    .string()
    .min(1, 'Укажите телефон')
    .refine(
      (value) => {
        const normalized = normalizePhone(value)
        return /^\+7\d{10}$/.test(normalized)
      },
      { message: 'Некорректный телефон' }
    ),
  status: z.enum(['new', 'in_progress', 'closed']),
})

export type ClientFormValues = z.infer<typeof clientFormSchema>
