import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, CreditCard, BarChart3, Settings, X } from 'lucide-react'

function Sidebar({ isOpen, onClose, isDarkMode }) {
  const location = useLocation()

  const menuItems = [
    { path: '/', icon: Home, label: '대시보드' },
    { path: '/transactions', icon: CreditCard, label: '거래 내역' },
    { path: '/analytics', icon: BarChart3, label: '분석' },
    { path: '/settings', icon: Settings, label: '설정' }
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-64 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 ${
        isDarkMode ? 'bg-slate-800' : 'bg-white'
      } border-r ${
        isDarkMode ? 'border-slate-700' : 'border-gray-200'
      }`}>
        <div className="flex flex-col h-full">
          {/* Mobile Close Button */}
          <div className="flex justify-end p-4 lg:hidden">
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode 
                  ? 'text-slate-400 hover:bg-slate-700' 
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 pb-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={onClose}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                        isActive
                          ? isDarkMode
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                            : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                          : isDarkMode
                            ? 'text-slate-300 hover:bg-slate-700 hover:text-white'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  )
}

export default Sidebar