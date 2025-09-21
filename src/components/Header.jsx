import React from 'react'
import { Lightbulb, User, Crown } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Button from './ui/Button'

const Header = ({ onShowAuth, onBackToHero, currentView }) => {
  const { user, subscriptionTier, logout, freeGenerationsLeft } = useUser()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-5 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={onBackToHero}
          >
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <span className="text-heading1 font-bold text-text-primary">IdeaSpark</span>
          </div>

          <div className="flex items-center space-x-4">
            {user && subscriptionTier === 'free' && (
              <div className="text-caption text-text-secondary">
                {freeGenerationsLeft} free generations left
              </div>
            )}
            
            {user ? (
              <div className="flex items-center space-x-3">
                {subscriptionTier === 'pro' && (
                  <div className="flex items-center space-x-1 px-3 py-1 bg-accent/10 rounded-full">
                    <Crown className="w-4 h-4 text-accent" />
                    <span className="text-caption font-medium text-accent">Pro</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-text-secondary" />
                  <span className="text-body text-text-primary">{user.email}</span>
                </div>
                
                <Button variant="outline" size="sm" onClick={logout}>
                  Logout
                </Button>
              </div>
            ) : (
              <Button onClick={onShowAuth}>
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header