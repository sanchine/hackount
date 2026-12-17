import { TransactionList } from './components/TransactionList'
import type { Transaction } from './types/transaction'

function App() {

  const demo: Transaction[] = [
    {id: '1', type: 'income', amount: 150000, category: 'Зарплата', date: '2026-12-01'},
    {id: '2', type: 'expense', amount: 45000, category: 'Продукты', date: '2026-12-03', note: 'Чижик'},
  ]

  return (
    <div>
      <h1>Hackount</h1>
      <p>home accounting</p>
      <TransactionList transactions={demo} />
    </div>
  )
}

export default App
