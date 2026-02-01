"use client"

import React, { useEffect, useState } from 'react'
import './MaintenancePage.css'

const FlipDigit = ({ value, label }) => {
  const [prev, setPrev] = useState(value)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (value !== prev) {
      setAnimate(true)
      setTimeout(() => setAnimate(false), 300)
      setPrev(value)
    }
  }, [value, prev])

  return (
    <div className="countdown-item">
      <div className="flip-container">
        <div className={`flip-digit ${animate ? 'animate' : ''}`} data-value={String(value).padStart(2, '0')}>
          {String(value).padStart(2, '0')}
        </div>
      </div>
      <div className="countdown-label">{label}</div>
    </div>
  )
}

const MaintenancePageContent = ({ targetTime, onExpire }) => {
  const [timeLeft, setTimeLeft] = useState({ 
    days: 0, 
    hours: 0, 
    minutes: 0, 
    seconds: 0 
  })
  const [expired, setExpired] = useState(false)
  const [isValidDate, setIsValidDate] = useState(false)

  useEffect(() => {
    // Validasi tanggal
    const targetDate = new Date(targetTime)
    const isValid = !isNaN(targetDate.getTime())
    setIsValidDate(isValid)
    
    if (!isValid) {
      console.error("Tanggal target tidak valid:", targetTime)
      return
    }

    const calculateTimeLeft = () => {
      const now = new Date()
      const diff = targetDate - now
      
      if (diff <= 0) {
        setExpired(true)
        if (onExpire) onExpire()
        return { days: 0, hours: 0, minutes: 0, seconds: 0 }
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      
      return { days, hours, minutes, seconds }
    }

    // Set initial time
    setTimeLeft(calculateTimeLeft())

    const interval = setInterval(() => {
      const newTimeLeft = calculateTimeLeft()
      setTimeLeft(newTimeLeft)
      
      if (newTimeLeft.days === 0 && newTimeLeft.hours === 0 && 
          newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
        clearInterval(interval)
        setExpired(true)
        if (onExpire) onExpire()
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [targetTime, onExpire])

  if (!isValidDate) {
    return (
      <div className="countdown-wrapper">
        <div className="countdown-item">
          <div className="flip-digit">--</div>
          <div className="countdown-label">Hari</div>
        </div>
        <span className="countdown-separator">:</span>
        <div className="countdown-item">
          <div className="flip-digit">--</div>
          <div className="countdown-label">Jam</div>
        </div>
        <span className="countdown-separator">:</span>
        <div className="countdown-item">
          <div className="flip-digit">--</div>
          <div className="countdown-label">Menit</div>
        </div>
        <span className="countdown-separator">:</span>
        <div className="countdown-item">
          <div className="flip-digit">--</div>
          <div className="countdown-label">Detik</div>
        </div>
      </div>
    )
  }

  if (expired) {
    return null // Akan digantikan oleh WelcomeMessage di Countdown.jsx
  }

  return (
    <div className="countdown-wrapper">
      <FlipDigit value={timeLeft.days} label="" />
      <span className="countdown-separator">:</span>
      <FlipDigit value={timeLeft.hours} label="" />
      <span className="countdown-separator">:</span>
      <FlipDigit value={timeLeft.minutes} label="" />
      <span className="countdown-separator">:</span>
      <FlipDigit value={timeLeft.seconds} label="" />
    </div>
  )
}

export default MaintenancePageContent
