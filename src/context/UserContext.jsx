import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [subscriptionTier, setSubscriptionTier] = useState('free')
  const [generationsUsed, setGenerationsUsed] = useState(0)
  const [generatedIdeas, setGeneratedIdeas] = useState([])

  // Load user data from localStorage on mount
  useEffect(() => {
    const userData = localStorage.getItem('ideaspark_user')
    const ideasData = localStorage.getItem('ideaspark_ideas')
    const generationsData = localStorage.getItem('ideaspark_generations')
    
    if (userData) {
      const parsed = JSON.parse(userData)
      setUser(parsed)
      setSubscriptionTier(parsed.subscriptionTier || 'free')
    }
    
    if (ideasData) {
      setGeneratedIdeas(JSON.parse(ideasData))
    }
    
    if (generationsData) {
      setGenerationsUsed(parseInt(generationsData))
    }
  }, [])

  const login = (email, password) => {
    // Simulate login
    const userData = {
      userId: Date.now().toString(),
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    setSubscriptionTier('free')
    localStorage.setItem('ideaspark_user', JSON.stringify(userData))
    return true
  }

  const signup = (email, password) => {
    // Simulate signup
    const userData = {
      userId: Date.now().toString(),
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString()
    }
    
    setUser(userData)
    setSubscriptionTier('free')
    localStorage.setItem('ideaspark_user', JSON.stringify(userData))
    return true
  }

  const logout = () => {
    setUser(null)
    setSubscriptionTier('free')
    setGenerationsUsed(0)
    setGeneratedIdeas([])
    localStorage.removeItem('ideaspark_user')
    localStorage.removeItem('ideaspark_ideas')
    localStorage.removeItem('ideaspark_generations')
  }

  const addGeneratedIdea = (idea) => {
    const newIdea = {
      ...idea,
      ideaId: Date.now().toString(),
      userId: user?.userId,
      createdAt: new Date().toISOString()
    }
    
    const updatedIdeas = [newIdea, ...generatedIdeas]
    setGeneratedIdeas(updatedIdeas)
    localStorage.setItem('ideaspark_ideas', JSON.stringify(updatedIdeas))
    
    const newGenerationCount = generationsUsed + 1
    setGenerationsUsed(newGenerationCount)
    localStorage.setItem('ideaspark_generations', newGenerationCount.toString())
  }

  const upgradeToP ro = () => {
    const updatedUser = { ...user, subscriptionTier: 'pro' }
    setUser(updatedUser)
    setSubscriptionTier('pro')
    localStorage.setItem('ideaspark_user', JSON.stringify(updatedUser))
  }

  const canGenerateIdeas = () => {
    if (subscriptionTier === 'pro') return true
    return generationsUsed < 3 // Free tier limit
  }

  const value = {
    user,
    subscriptionTier,
    generationsUsed,
    generatedIdeas,
    login,
    signup,
    logout,
    addGeneratedIdea,
    upgradeToPro,
    canGenerateIdeas,
    freeGenerationsLeft: Math.max(0, 3 - generationsUsed)
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}