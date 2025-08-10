import React, { useState } from 'react'
import colorPalettes from "../colorPalette.js"
import ThemeSelector from '../Components/ThemeSelector.jsx'
import { useNavigate } from 'react-router-dom'

export default function Events() {
  const [theme, setTheme] = useState(colorPalettes.simple)

  const changeTheme = (newTheme) => {
    setTheme(colorPalettes[newTheme])
  }

  const navigate = useNavigate()
  
  return (
    <div className="w-full h-screen flex items-center justify-center flex-row space-x-6" style={{ backgroundColor: theme.background }}>
      <div className="w-full max-w-md rounded-xl shadow-md border p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-[2px]" style={{ backgroundColor: theme.card, borderColor: theme.border }}>
        <div className="mb-4">
          <h1 className="text-xl font-semibold tracking-tight" style={{ color: theme.text }}>
            🧠 <span style={{ color: theme.primary }}>APEX Examination</span>
          </h1>
          <p className="text-sm mt-1" style={{ color: theme.secondaryText }}>
            Advanced Certification in Penetration Testing
          </p>
        </div>
        <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: theme.border }}>
          <span className="text-sm" style={{ color: theme.secondaryText }}>
            👥 Players: <strong style={{ color: theme.text }}>2,343</strong>
          </span>
          <button onClick={() => navigate('/challenges/Apex Certification')}
             className="inline-flex items-center gap-2 cursor-pointer px-5 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2" style={{ backgroundColor: theme.primary, color: '#fff', borderColor: theme.primaryHover }} onMouseOver={(e) => (e.currentTarget.style.backgroundColor = theme.primaryHover)} onMouseOut={(e) => (e.currentTarget.style.backgroundColor = theme.primary)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Select
          </button>
        </div>
      </div>

      <div className="w-full max-w-md rounded-xl shadow-md border p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-[2px]" style={{ backgroundColor: theme.card, borderColor: theme.border }}>
        <div className="mb-4">
          <h1 className="text-xl font-semibold tracking-tight" style={{ color: theme.text }}>
            🕵️‍♂️ <span style={{ color: theme.primary }}>Hack and Learn</span>
          </h1>
          <p className="text-sm mt-1" style={{ color: theme.secondaryText }}>
            Play CTF Challenges and learn
          </p>
        </div>
        <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: theme.border }}>
          <span className="text-sm" style={{ color: theme.secondaryText }}>
            👥 Players: <strong style={{ color: theme.text }}>1,528</strong>
          </span>
          <button
            onClick={() => navigate('/challenges/Hack and Learn')}
            className="inline-flex items-center gap-2 px-5 py-2 text-sm cursor-pointer font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2" style={{ backgroundColor: theme.primary, color: '#fff', borderColor: theme.primaryHover }} onMouseOver={(e) => (e.currentTarget.style.backgroundColor = theme.primaryHover)} onMouseOut={(e) => (e.currentTarget.style.backgroundColor = theme.primary)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Select
          </button>
        </div>
      </div>

      <div className="w-full max-w-md rounded-xl shadow-md border p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-[2px]" style={{ backgroundColor: theme.card, borderColor: theme.border }}>
        <div className="mb-4">
          <h1 className="text-xl font-semibold tracking-tight" style={{ color: theme.text }}>
            📚 <span style={{ color: theme.primary }}>Practical Books</span>
          </h1>
          <p className="text-sm mt-1" style={{ color: theme.secondaryText }}>
            Can't read books? Then Play it!
          </p>
        </div>
        <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: theme.border }}>
          <span className="text-sm" style={{ color: theme.secondaryText }}>
            👥 Players: <strong style={{ color: theme.text }}>1,024</strong>
          </span>
          <button 
            onClick={() => navigate('/challenges/Practical Books')}
           className="inline-flex items-center gap-2 px-5 py-2 cursor-pointer text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2" style={{ backgroundColor: theme.primary, color: '#fff', borderColor: theme.primaryHover }} onMouseOver={(e) => (e.currentTarget.style.backgroundColor = theme.primaryHover)} onMouseOut={(e) => (e.currentTarget.style.backgroundColor = theme.primary)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Select
          </button>
        </div>
      </div>

      <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
        <ThemeSelector currentTheme={theme} onChangeTheme={changeTheme} />
      </div>
    </div>
  )
}
