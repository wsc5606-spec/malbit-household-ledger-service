import React from 'react'
import { Menu, Moon, Sun } from 'lucide-react'

function Header({ onMenuClick, isDarkMode, onToggleDarkMode }) {
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-16 px-4 sm:px-6 transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-slate-800/95 backdrop-blur-md border-b border-slate-700' 
        : 'bg-white/95 backdrop-blur-md border-b border-gray-200'
    }`}>
      <div className="flex items-center justify-between h-full max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isDarkMode 
                ? 'text-slate-300 hover:bg-slate-700' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Menu size={24} />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BK</span>
            </div>
            <h1 className={`text-xl font-bold ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              BookKeeper
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleDarkMode}
            className={`p-2 rounded-lg transition-all duration-300 ${
              isDarkMode 
                ? 'text-slate-300 hover:bg-slate-700 hover:text-yellow-400' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
            }`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header