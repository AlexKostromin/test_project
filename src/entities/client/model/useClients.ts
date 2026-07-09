import { useState, useEffect } from 'react'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@/shared/api/firebase'
import type { Client, ClientStatus } from './types'
import { normalizePhone } from '@/shared/lib/phone'
import { validateClientInput } from '@/shared/lib/validation'

// serverTimestamp() ещё не проставлен сервером в момент локального (pending)
// снапшота — поле приходит null. Показываем текущее время клиента до тех пор,
// пока следующий снапшот не принесёт настоящую серверную метку.
function toDate(value: unknown): Date {
  return value instanceof Timestamp ? value.toDate() : new Date()
}

export function useClients() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const q = query(collection(db, 'clients'), orderBy('createdAt', 'desc'))

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const clientsList = snapshot.docs.map((docSnap) => {
          const data = docSnap.data()
          return {
            id: docSnap.id,
            name: data.name as string,
            phone: data.phone as string,
            status: data.status as ClientStatus,
            createdAt: toDate(data.createdAt),
            updatedAt: toDate(data.updatedAt),
          }
        })
        setClients(clientsList)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    return () => {
      unsubscribe()
    }
  }, [])

  const addClient = async (data: {
    name: string
    phone: string
    status: ClientStatus
  }) => {
    const validation = validateClientInput(data)
    if (!validation.valid) {
      throw new Error(Object.values(validation.errors).join(', '))
    }

    const normalized = {
      name: data.name.trim(),
      phone: normalizePhone(data.phone),
      status: data.status,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }

    await addDoc(collection(db, 'clients'), normalized)
  }

  const updateClientStatus = async (clientId: string, status: ClientStatus) => {
    const clientRef = doc(db, 'clients', clientId)
    await updateDoc(clientRef, {
      status,
      updatedAt: serverTimestamp(),
    })
  }

  const deleteClient = async (clientId: string) => {
    const clientRef = doc(db, 'clients', clientId)
    await deleteDoc(clientRef)
  }

  return {
    clients,
    loading,
    error,
    addClient,
    updateClientStatus,
    deleteClient,
  }
}
