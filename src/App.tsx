import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [displayCount, setDisplayCount] = useState(0)

  // Animiere den Counter beim Laden
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayCount(prev => {
        if (prev < 1000) {
          return prev + 1
        }
        clearInterval(interval)
        return prev
      })
    }, 1)
    return () => clearInterval(interval)
  }, [])

  // Generiere 1000 "Ich liebe dich" Einträge
  const loveMessages = Array.from({ length: 1000 }, (_, i) => i + 1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-rose-500 to-red-500 text-white py-12 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-[fadeIn_0.8s_ease-in-out]">
            💖 Ich liebe dich 💖
          </h1>
          <p className="text-lg opacity-90">
            {displayCount} von 1000 Herzen
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 auto-rows-max">
          {loveMessages.map((num) => (
            <div
              key={num}
              className="group animate-[scaleIn_0.5s_ease-out]"
              style={{
                animationDelay: `${(num - 1) * 2}ms`,
              }}
            >
              {/* Card */}
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 h-full flex items-center justify-center relative overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    💖
                  </div>
                  <p className="text-lg font-semibold text-rose-700 group-hover:text-red-600 transition-colors duration-300">
                    Ich liebe dich
                  </p>
                  <p className="text-sm text-gray-500 mt-2 group-hover:text-gray-600">
                    #{num}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-transparent to-rose-100 text-center py-12 mt-16 border-t border-rose-200">
        <p className="text-gray-600 text-sm">
          Made with ❤️ using React, Vite & Tailwind CSS
        </p>
        <p className="text-gray-500 text-xs mt-2">
          {displayCount === 1000 && "💝 Alle 1000 Herzen sind geladen! 💝"}
        </p>
      </footer>
    </div>
  )
}

export default App
