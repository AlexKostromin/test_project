import { describe, it, expect } from 'vitest'
import { countByStatus, nextStatus } from './status'
import type { Client } from './types'

describe('countByStatus', () => {
  it('should return all zeros for empty array', () => {
    const result = countByStatus([])
    expect(result).toEqual({
      total: 0,
      new: 0,
      in_progress: 0,
      closed: 0,
    })
  })

  it('should count single client correctly', () => {
    const clients: Client[] = [
      {
        id: '1',
        name: 'Test',
        phone: '+79991234567',
        status: 'new',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    const result = countByStatus(clients)
    expect(result).toEqual({
      total: 1,
      new: 1,
      in_progress: 0,
      closed: 0,
    })
  })

  it('should count mixed statuses correctly', () => {
    const clients: Client[] = [
      {
        id: '1',
        name: 'Client 1',
        phone: '+79991234567',
        status: 'new',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Client 2',
        phone: '+79991234568',
        status: 'new',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '3',
        name: 'Client 3',
        phone: '+79991234569',
        status: 'in_progress',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '4',
        name: 'Client 4',
        phone: '+79991234560',
        status: 'closed',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    const result = countByStatus(clients)
    expect(result).toEqual({
      total: 4,
      new: 2,
      in_progress: 1,
      closed: 1,
    })
  })

  it('should count all clients with same status', () => {
    const clients: Client[] = [
      {
        id: '1',
        name: 'Client 1',
        phone: '+79991234567',
        status: 'in_progress',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Client 2',
        phone: '+79991234568',
        status: 'in_progress',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    const result = countByStatus(clients)
    expect(result).toEqual({
      total: 2,
      new: 0,
      in_progress: 2,
      closed: 0,
    })
  })
})

describe('nextStatus', () => {
  it('should transition from new to in_progress', () => {
    expect(nextStatus('new')).toBe('in_progress')
  })

  it('should transition from in_progress to closed', () => {
    expect(nextStatus('in_progress')).toBe('closed')
  })

  it('should return null for closed status (terminal)', () => {
    expect(nextStatus('closed')).toBe(null)
  })

  it('should return null for invalid status', () => {
    // @ts-expect-error testing invalid input
    expect(nextStatus('invalid_status')).toBe(null)
  })
})
