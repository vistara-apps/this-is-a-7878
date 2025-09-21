import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import IdeaGenerator from './components/IdeaGenerator'
import IdeaAnalysis from './components/IdeaAnalysis'
import AuthModal from './components/AuthModal'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('hero')
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [selectedIdea, setSelectedIdea] = useState(null)

  const handleStartGenerating = () => {
    setCurrentView('generator')
  }

  const handleIdeaSelect = (idea) => {
    setSelectedIdea(idea)
    setCurrentView('analysis')
  }

  const handleBackToGenerator = () => {
    setCurrentView('generator')
    setSelectedIdea(null)
  }

  const handleBackToHero = () => {
    setCurrentView('hero')
    setSelectedIdea(null)
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-bg">
        <Header 
          onShowAuth={() => setShowAuthModal(true)}
          onBackToHero={handleBackToHero}
          currentView={currentView}
        />
        
        <main className="pt-16">
          {currentView === 'hero' && (
            <Hero onStartGenerating={handleStartGenerating} />
          )}
          
          {currentView === 'generator' && (
            <IdeaGenerator onIdeaSelect={handleIdeaSelect} />
          )}
          
          {currentView === 'analysis' && selectedIdea && (
            <IdeaAnalysis 
              idea={selectedIdea} 
              onBack={handleBackToGenerator}
            />
          )}
        </main>

        {showAuthModal && (
          <AuthModal onClose={() => setShowAuthModal(false)} />
        )}
      </div>
    </UserProvider>
  )
}

export default App