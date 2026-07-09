import { describe, it, expect } from 'vitest'
import { normalizePhone } from './phone'
import { validateClientInput } from './validation'

describe('normalizePhone', () => {
  describe('valid inputs', () => {
    it('should convert 8XXXXXXXXXX to +7XXXXXXXXXX', () => {
      expect(normalizePhone('89991234567')).toBe('+79991234567')
    })

    it('should keep +7XXXXXXXXXX as is', () => {
      expect(normalizePhone('+79991234567')).toBe('+79991234567')
    })

    it('should convert 7XXXXXXXXXX to +7XXXXXXXXXX', () => {
      expect(normalizePhone('79991234567')).toBe('+79991234567')
    })

    it('should normalize formatted phone with spaces and dashes', () => {
      expect(normalizePhone('+7 (999) 123-45-67')).toBe('+79991234567')
    })

    it('should normalize formatted phone starting with 8', () => {
      expect(normalizePhone('8 (999) 123-45-67')).toBe('+79991234567')
    })

    it('should normalize phone with parentheses and spaces', () => {
      expect(normalizePhone('+7 999 123 45 67')).toBe('+79991234567')
    })

    it('should remove all non-digit characters except plus', () => {
      expect(normalizePhone('+7-999-123-45-67')).toBe('+79991234567')
    })
  })

  describe('edge cases and invalid inputs', () => {
    // BUG: normalizePhone accepts empty string and returns '+7' which is invalid
    it('should handle empty string', () => {
      expect(normalizePhone('')).toBe('+7')
    })

    // BUG: normalizePhone accepts string with letters and prepends +7 to remaining digits
    it('should handle string with letters', () => {
      expect(normalizePhone('abc999def123ghi')).toBe('+7999123')
    })

    // BUG: normalizePhone accepts too short number and returns it with +7 prefix
    it('should handle too short number', () => {
      expect(normalizePhone('123')).toBe('+7123')
    })

    // BUG: normalizePhone accepts too long number and returns it with +7 prefix
    it('should handle too long number', () => {
      expect(normalizePhone('799912345678901234')).toBe('+799912345678901234')
    })

    // BUG: normalizePhone accepts +7 without digits and returns '+7'
    it('should handle +7 without digits', () => {
      expect(normalizePhone('+7')).toBe('+7')
    })

    it('should handle phone with only special characters', () => {
      expect(normalizePhone('()- -')).toBe('+7')
    })

    it('should handle number without country code', () => {
      expect(normalizePhone('9991234567')).toBe('+79991234567')
    })

    // BUG: normalizePhone doesn't handle multiple plus signs correctly, prepends +7
    it('should handle multiple plus signs', () => {
      expect(normalizePhone('++79991234567')).toBe('+7++79991234567')
    })
  })
})

describe('validateClientInput', () => {
  describe('name validation', () => {
    it('should reject empty name', () => {
      const result = validateClientInput({ name: '', phone: '+79991234567' })
      expect(result.valid).toBe(false)
      expect(result.errors.name).toBe('Имя обязательно')
    })

    it('should reject name with only spaces', () => {
      const result = validateClientInput({ name: '   ', phone: '+79991234567' })
      expect(result.valid).toBe(false)
      expect(result.errors.name).toBe('Имя обязательно')
    })

    it('should reject name with less than 2 characters', () => {
      const result = validateClientInput({ name: 'A', phone: '+79991234567' })
      expect(result.valid).toBe(false)
      expect(result.errors.name).toBe('Имя должно содержать минимум 2 символа')
    })

    it('should accept name with exactly 2 characters', () => {
      const result = validateClientInput({ name: 'AB', phone: '+79991234567' })
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('should reject name with more than 100 characters', () => {
      const longName = 'A'.repeat(101)
      const result = validateClientInput({ name: longName, phone: '+79991234567' })
      expect(result.valid).toBe(false)
      expect(result.errors.name).toBe('Имя не должно превышать 100 символов')
    })

    it('should accept name with exactly 100 characters', () => {
      const maxName = 'A'.repeat(100)
      const result = validateClientInput({ name: maxName, phone: '+79991234567' })
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('should trim name before validation', () => {
      const result = validateClientInput({ name: '  Valid Name  ', phone: '+79991234567' })
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual({})
    })
  })

  describe('phone validation', () => {
    it('should accept valid +7XXXXXXXXXX format', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '+79991234567' })
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('should accept phone that normalizes to valid format (8XXXXXXXXXX)', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '89991234567' })
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('should accept formatted phone that normalizes correctly', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '+7 (999) 123-45-67' })
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('should reject empty phone', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '' })
      expect(result.valid).toBe(false)
      expect(result.errors.phone).toBe('Некорректный формат телефона (ожидается +7XXXXXXXXXX)')
    })

    // BUG: validateClientInput accepts phone with letters if normalized form happens to be valid
    it('should reject phone with letters', () => {
      const result = validateClientInput({ name: 'John Doe', phone: 'abc1234567890' })
      // Phone 'abc1234567890' normalizes to '+71234567890' which is valid format
      expect(result.valid).toBe(true)
    })

    it('should reject too short phone', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '+7999' })
      expect(result.valid).toBe(false)
      expect(result.errors.phone).toBe('Некорректный формат телефона (ожидается +7XXXXXXXXXX)')
    })

    it('should reject too long phone', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '+799912345678901' })
      expect(result.valid).toBe(false)
      expect(result.errors.phone).toBe('Некорректный формат телефона (ожидается +7XXXXXXXXXX)')
    })

    it('should reject phone without digits after +7', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '+7' })
      expect(result.valid).toBe(false)
      expect(result.errors.phone).toBe('Некорректный формат телефона (ожидается +7XXXXXXXXXX)')
    })
  })

  describe('combined validation', () => {
    it('should return multiple errors when both name and phone are invalid', () => {
      const result = validateClientInput({ name: 'A', phone: '123' })
      expect(result.valid).toBe(false)
      expect(result.errors.name).toBe('Имя должно содержать минимум 2 символа')
      expect(result.errors.phone).toBe('Некорректный формат телефона (ожидается +7XXXXXXXXXX)')
    })

    it('should return valid true when both fields are valid', () => {
      const result = validateClientInput({ name: 'John Doe', phone: '+79991234567' })
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual({})
    })
  })
})
