import { useState } from "react";
import type { Transaction, TransactionType } from "../types/transaction";

interface TransactionFormProps {
  onAdd: (t: Omit<Transaction, 'id'>) => void
}

export function TransactionForm({ onAdd }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [note, setNote] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const parsed = Number(amount)
    if (!Number.isFinite(parsed) || parsed <= 0) return

    onAdd({
      type,
      amount: Math.round(parsed * 100),
      category: category.trim(),
      date,
      note: note.trim() || undefined
    })

    setAmount('')
    setCategory('')
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <select value={type} onChange={e => setType(e.target.value as TransactionType)}>
        <option value='expense'>Расход</option>
        <option value='income'>Доход</option>
      </select>

      <input
        type='number'
        placeholder='Сумма'
        value={amount}
        onChange={e => setAmount(e.target.value)}
        step='0.01'
        min='0'
      />

      <input
        type='text'
        placeholder='Категория'
        value={category}
        onChange={e => setCategory(e.target.value)}
      />

      <input type='date' value={date} onChange={e => setDate(e.target.value)} />

      <input
        type='text'
        placeholder='Заметка (опционально)'
        value={note}
        onChange={e => setNote(e.target.value)}
      />

      <button type='submit'>Добавить</button>

    </form>
  )
}
