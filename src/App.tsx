import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { useTransactions } from './hooks/useTransactions'

function App() {

  const { transactions, addTransaction } = useTransactions()

  return (
    <div>
      <h1>Hackount</h1>
      <p>home accounting</p>
      <TransactionForm onAdd={addTransaction} />
      <TransactionList transactions={transactions} />
    </div>
  )
}

export default App
