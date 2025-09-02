import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import AudioTranscriber from './components/AudioTranscriber'
import Login from './components/Login'
import Payment from './components/Payment'

function App() {
  const [user, setUser] = useState(null)
  const [showPayment, setShowPayment] = useState(false)

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
    setShowPayment(false)
  }

  const handleShowPayment = () => {
    setShowPayment(true)
  }

  const handleBackFromPayment = () => {
    setShowPayment(false)
  }

  // Se não estiver logado, mostrar tela de login
  if (!user) {
    return (
      <div className="App">
        <Login 
          onLogin={handleLogin}
          onSwitchToRegister={() => alert('Funcionalidade de registro será implementada em breve!')}
        />
      </div>
    )
  }

  // Se estiver logado mas quiser ver pagamento
  if (showPayment) {
    return (
      <div className="App">
        <Payment onBack={handleBackFromPayment} />
      </div>
    )
  }

  // Tela principal da aplicação
  return (
    <div className="App">
      <Header user={user} onLogout={handleLogout} onShowPayment={handleShowPayment} />
      <AudioTranscriber />
    </div>
  )
}

export default App
