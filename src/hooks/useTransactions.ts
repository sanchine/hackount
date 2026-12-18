import { useState, useEffect } from "react";
import type { Transaction } from "../types/transaction";

const STORAGE_KEY = 'home-accounting:transactions';

function loadFromStorage(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Transaction[]) : []
  } catch {
    return []
  }
}

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(loadFromStorage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  function addTransaction(t: Omit<Transaction, 'id'>) {
    const newTransaction: Transaction = {
      ...t,
      id: crypto.randomUUID()
    }
    setTransactions(prev => [...prev, newTransaction])
  }

  function removeTransaction(id: string) {
      setTransactions(prev => prev.filter(t => t.id !== id))
  }

  return { transactions, addTransaction, removeTransaction }
}
