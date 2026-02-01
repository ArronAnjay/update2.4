"use client"

import { useState } from "react"
import Countdown from "./Countdown"
import ThemeToggle from "./ThemeToggle"
import "./MaintenancePage.css"

const MaintenancePage = () => {
  const [theme, setTheme] = useState("dark")

  // Tanggal target countdown (contoh)
  const targetDate = new Date("2025-01-28T09:00:00")
  
  const formatDate = (date) => {
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className={`maintenance-fullscreen ${theme}`}>
      <div className="theme-toggle-wrapper">
        <ThemeToggle theme={theme} toggleTheme={() => setTheme(theme === "light" ? "dark" : "light")} />
      </div>

      <div className="content">
        <h1 className="glow-text">🚧 Maintenance Mode!</h1>
        
        <p className="subtext">
          Kami sedang melakukan pemeliharaan untuk pengalaman yang lebih baik. 
          Website akan kembali online dalam:
        </p>

        {/* Countdown dengan Hari, Jam, Menit, Detik */}
        <Countdown />
        
        {/* Info tanggal target */}
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(0, 153, 204, 0.1)',
          borderRadius: '8px',
          border: '1px solid rgba(0, 153, 204, 0.2)'
        }}>
          <p style={{ 
            color: '#88a0b5', 
            fontSize: '0.9rem',
            marginBottom: '0.5rem'
          }}>
            Estimasi Selesai:
          </p>
          <p style={{ 
            color: '#0099cc', 
            fontSize: '1.1rem',
            fontWeight: 'bold',
            fontFamily: 'Courier New, monospace'
          }}>
            {formatDate(targetDate)}
          </p>
        </div>

        <div className="action-buttons" style={{ marginTop: '2rem' }}>
        
        </div>
      </div>
    </div>
  )
}

export default MaintenancePage
