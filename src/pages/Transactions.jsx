import React, { useState, useEffect } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import TransactionForm from '../components/transactions/TransactionForm'
import TransactionList from '../components/transactions/TransactionList'
import FilterPanel from '../components/transactions/FilterPanel'

function Transactions({ isDarkMode }) {
  const [transactions, setTransactions] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    dateFrom: '',
    dateTo: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('transactions')
    if (saved) {
      setTransactions(JSON.parse(saved))
    }
  }, [])

  const handleAddTransaction = (newTransaction) => {
    const transactionWithId = {
      ...newTransaction,
      id: Date.now().toString(),
      date: newTransaction.date || new Date().toISOString().split('T')[0]
    }
    
    const updatedTransactions = [transactionWithId, ...transactions]
    setTransactions(updatedTransactions)
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions))
    setShowForm(false)
  }

  const handleEditTransaction = (id, updatedTransaction) => {
    const updatedTransactions = transactions.map(transaction =>
      transaction.id === id ? { ...updatedTransaction, id } : transaction
    )
    setTransactions(updatedTransactions)
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions))
  }

  const handleDeleteTransaction = (id) => {
    const updatedTransactions = transactions.filter(transaction => transaction.id !== id)
    setTransactions(updatedTransactions)
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions))
  }

  // Filter and search transactions
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = filters.type === 'all' || transaction.type === filters.type
    const matchesCategory = filters.category === 'all' || transaction.category === filters.category
    
    const transactionDate = new Date(transaction.date)
    const matchesDateFrom = !filters.dateFrom || transactionDate >= new Date(filters.dateFrom)
    const matchesDateTo = !filters.dateTo || transactionDate <= new Date(filters.dateTo)
    
    return matchesSearch && matchesType && matchesCategory && matchesDateFrom && matchesDateTo
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            거래 내역
          </h1>
          <p className={`mt-2 ${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            모든 수입과 지출을 관리하세요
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

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
            isDarkMode ? 'text-slate-400' : 'text-gray-400'
          }`} />
          <input
            type="text"
            placeholder="거래 내역 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all duration-200 ${
              isDarkMode 
                ? 'bg-slate-800 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
            }`}
          />
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`inline-flex items-center px-4 py-3 rounded-xl border transition-all duration-200 ${
            showFilters 
              ? 'bg-blue-50 border-blue-200 text-blue-600' 
              : isDarkMode
                ? 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700'
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Filter size={20} className="mr-2" />
          필터
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <FilterPanel
          filters={filters}
          onFiltersChange={setFilters}
          transactions={transactions}
          isDarkMode={isDarkMode}
        />
      )}

      {/* Transaction List */}
      <TransactionList
        transactions={filteredTransactions}
        onEdit={handleEditTransaction}
        onDelete={handleDeleteTransaction}
        isDarkMode={isDarkMode}
      />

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

export default Transactions