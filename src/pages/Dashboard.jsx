import React, { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import SummaryCard from '../components/dashboard/SummaryCard'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import CategoryChart from '../components/dashboard/CategoryChart'
import TransactionForm from '../components/transactions/TransactionForm'

function Dashboard({ isDarkMode }) {
  const [transactions, setTransactions] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [monthlyData, setMonthlyData] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0
  })

  useEffect(() => {
    // Load transactions from localStorage
    const saved = localStorage.getItem('transactions')
    if (saved) {
      const parsedTransactions = JSON.parse(saved)
      setTransactions(parsedTransactions)
      calculateMonthlyData(parsedTransactions)
    }
  }, [])

  const calculateMonthlyData = (transactionList) => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    
    const monthlyTransactions = transactionList.filter(transaction => {
      const transactionDate = new Date(transaction.date)
      return transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear
    })

    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    
    const expense = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    setMonthlyData({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    })
  }

  const handleAddTransaction = (newTransaction) => {
    const transactionWithId = {
      ...newTransaction,
      id: Date.now().toString(),
      date: newTransaction.date || new Date().toISOString().split('T')[0]
    }
    
    const updatedTransactions = [transactionWithId, ...transactions]
    setTransactions(updatedTransactions)
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions))
    calculateMonthlyData(updatedTransactions)
    setShowForm(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            대시보드
          </h1>
          <p className={`mt-2 ${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            이번 달 가계부 현황을 확인하세요
          </p>
        </div>
        
        <button
          onClick={() => setShowForm(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Plus size={20} className="mr-2" />
          거래 추가
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="이번 달 수입"
          amount={monthlyData.totalIncome}
          type="income"
          isDarkMode={isDarkMode}
        />
        <SummaryCard
          title="이번 달 지출"
          amount={monthlyData.totalExpense}
          type="expense"
          isDarkMode={isDarkMode}
        />
        <SummaryCard
          title="잔액"
          amount={monthlyData.balance}
          type="balance"
          isDarkMode={isDarkMode}
        />
      </div>

      {/* Charts and Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CategoryChart transactions={transactions} isDarkMode={isDarkMode} />
        <RecentTransactions transactions={transactions.slice(0, 10)} isDarkMode={isDarkMode} />
      </div>

      {/* Transaction Form Modal */}
      {showForm && (
        <TransactionForm
          onSubmit={handleAddTransaction}
          onClose={() => setShowForm(false)}
          isDarkMode={isDarkMode}
        />
      )}
    </div>
  )
}

export default Dashboard