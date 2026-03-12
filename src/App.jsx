import { useState, useEffect } from 'react'
import './App.css'

const INITIAL_CARDS = [
  { id: 1, title: 'User Authentication', description: 'Login & registration system', column: 'todo' },
  { id: 2, title: 'Menu Browser', description: 'Browse restaurant menus', column: 'todo' },
  { id: 3, title: 'Shopping Cart', description: 'Add/remove items to cart', column: 'todo' },
  { id: 4, title: 'Payment Gateway', description: 'Secure payment processing', column: 'todo' },
  { id: 5, title: 'Order Tracking', description: 'Real-time order status', column: 'todo' },
  { id: 6, title: 'Delivery Integration', description: 'Driver assignment & routing', column: 'todo' },
  { id: 7, title: 'Restaurant Dashboard', description: 'Order management for vendors', column: 'todo' },
  { id: 8, title: 'Push Notifications', description: 'Order status updates', column: 'todo' },
]

const DEVELOPERS = [
  { name: 'Sarah Chen', avatar: '👩‍💻' },
  { name: 'Marcus Rodriguez', avatar: '👨‍💻' },
  { name: 'Aisha Patel', avatar: '👩‍💼' },
  { name: 'Jake Thompson', avatar: '👨‍🔧' },
]

const PROGRESS_MESSAGES = [
  'started working on',
  'making good progress on',
  'finishing up',
]

function App() {
  const [cards, setCards] = useState(INITIAL_CARDS)
  const [notifications, setNotifications] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(2000)
  const [step, setStep] = useState(0)

  const addNotification = (message, developer) => {
    const newNotification = {
      id: Date.now(),
      message,
      developer,
      timestamp: new Date().toLocaleTimeString(),
    }
    setNotifications(prev => [newNotification, ...prev].slice(0, 10))
  }

  const moveCard = (cardId, newColumn) => {
    setCards(prev =>
      prev.map(card =>
        card.id === cardId ? { ...card, column: newColumn } : card
      )
    )
  }

  const getRandomDeveloper = () => {
    return DEVELOPERS[Math.floor(Math.random() * DEVELOPERS.length)]
  }

  const simulateStep = () => {
    const todoCards = cards.filter(c => c.column === 'todo')
    const inProgressCards = cards.filter(c => c.column === 'inprogress')
    
    if (inProgressCards.length > 0 && Math.random() > 0.3) {
      // Move a card from in-progress to done
      const card = inProgressCards[Math.floor(Math.random() * inProgressCards.length)]
      const developer = getRandomDeveloper()
      moveCard(card.id, 'done')
      addNotification(`${developer.avatar} ${developer.name} completed "${card.title}"`, developer)
    } else if (todoCards.length > 0) {
      // Move a card from todo to in-progress
      const card = todoCards[0]
      const developer = getRandomDeveloper()
      const messageType = Math.floor(Math.random() * PROGRESS_MESSAGES.length)
      moveCard(card.id, 'inprogress')
      addNotification(`${developer.avatar} ${developer.name} ${PROGRESS_MESSAGES[messageType]} "${card.title}"`, developer)
    }
  }

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      simulateStep()
      setStep(prev => prev + 1)
    }, speed)

    return () => clearInterval(interval)
  }, [isRunning, cards, speed])

  const handleReset = () => {
    setCards(INITIAL_CARDS)
    setNotifications([])
    setIsRunning(false)
    setStep(0)
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const todoCards = cards.filter(c => c.column === 'todo')
  const inProgressCards = cards.filter(c => c.column === 'inprogress')
  const doneCards = cards.filter(c => c.column === 'done')

  const allDone = todoCards.length === 0 && inProgressCards.length === 0

  useEffect(() => {
    if (allDone && isRunning) {
      setIsRunning(false)
      addNotification('🎉 Project Complete! All features delivered!', { name: 'System', avatar: '✅' })
    }
  }, [allDone])

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <img src="/kanban-icon.png" className="logo" alt="Kanban Logo" />
          <h1>Kanban Simulation</h1>
          <p className="subtitle">Takeaway Ordering App Development</p>
        </div>
      </header>

      <div className="controls">
        <button 
          onClick={handleStart} 
          disabled={isRunning || allDone}
          className="btn btn-start"
        >
          ▶ Start
        </button>
        <button 
          onClick={handlePause} 
          disabled={!isRunning}
          className="btn btn-pause"
        >
          ⏸ Pause
        </button>
        <button 
          onClick={handleReset}
          className="btn btn-reset"
        >
          ↻ Reset
        </button>
        <div className="speed-control">
          <label>Speed:</label>
          <input 
            type="range" 
            min="500" 
            max="5000" 
            step="500"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
          <span>{(speed / 1000).toFixed(1)}s</span>
        </div>
      </div>

      <div className="dashboard">
        <div className="board">
          <div className="column column-todo">
            <div className="column-header">
              <h2>📋 To Do</h2>
              <span className="count">{todoCards.length}</span>
            </div>
            <div className="cards">
              {todoCards.map(card => (
                <div key={card.id} className="card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="column column-inprogress">
            <div className="column-header">
              <h2>⚙️ In Progress</h2>
              <span className="count">{inProgressCards.length}</span>
            </div>
            <div className="cards">
              {inProgressCards.map(card => (
                <div key={card.id} className="card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="column column-done">
            <div className="column-header">
              <h2>✅ Done</h2>
              <span className="count">{doneCards.length}</span>
            </div>
            <div className="cards">
              {doneCards.map(card => (
                <div key={card.id} className="card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="notifications-panel">
          <h2>📢 Developer Updates</h2>
          <div className="notifications">
            {notifications.length === 0 ? (
              <p className="empty-state">Press Start to begin the simulation</p>
            ) : (
              notifications.map(notif => (
                <div key={notif.id} className="notification">
                  <span className="timestamp">{notif.timestamp}</span>
                  <p>{notif.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {allDone && (
        <div className="completion-banner">
          🎉 All tasks completed! The Takeaway Ordering App is ready to launch!
        </div>
      )}
    </div>
  )
}

export default App
