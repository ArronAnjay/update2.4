"use client"
import React, { useState, useEffect } from 'react'
import MaintenancePageContent from "./MaintenancePageContent"
import './MaintenancePage.css'

export const maintenanceConfig = {
  targetTime: new Date("2026-01-28T09:00:00"),
}

// Komponen Selamat Datang
const WelcomeMessage = ({ onEnter }) => {
  const [confetti, setConfetti] = useState([])
  
  useEffect(() => {
    // Create confetti effect
    const confettiArray = []
    for (let i = 0; i < 50; i++) {
      confettiArray.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1,
        duration: 1 + Math.random() * 2,
        color: ['#4ecdc4', '#44a08d', '#ff6b6b', '#ffd166'][Math.floor(Math.random() * 4)]
      })
    }
    setConfetti(confettiArray)
    
    // Auto redirect after 10 seconds
    const timer = setTimeout(() => {
      onEnter()
    }, 10000)
    
    return () => clearTimeout(timer)
  }, [onEnter])
  
  return (
    <div className="welcome-container">
      {/* Confetti */}
      {confetti.map(item => (
        <div 
          key={item.id}
          className="confetti"
          style={{
            left: `${item.left}%`,
            background: item.color,
            animation: `confettiFall ${item.duration}s ease-out ${item.delay}s forwards`
          }}
        />
      ))}
      
      <h1 className="welcome-title">Welcome To XPPLG </h1>
      <img src = "./logo.gif"></img>
      <div className="progress-bar" style={{animationDelay: '0.5s'}} />
      
      <p className="welcome-subtitle">
        Maintenance telah selesai. Website sudah siap digunakan!, Selamat menikmati
      </p>
      
      <div className="welcome-actions">
       
       
      </div>
      
      <p style={{marginTop: '2rem', color: '#88a0b5', fontSize: '0.9rem'}}>
        Redirect otomatis dalam 10 detik...
      </p>
    </div>
  )
}

// Komponen Utama Countdown
export default function Countdown() {
  const [isExpired, setIsExpired] = useState(false)
  
  const handleExpire = () => {
    console.log("Countdown selesai!")
    setIsExpired(true)
  }
  
  const handleEnterWebsite = () => {
    window.location.href = '/' // Ganti dengan URL tujuan
  }
  
  if (isExpired) {
    return <WelcomeMessage onEnter={handleEnterWebsite} />
  }
  
  return (
    <div>
      <MaintenancePageContent 
        targetTime={maintenanceConfig.targetTime} 
        onExpire={handleExpire}
      />
      
    </div>
  )
}
