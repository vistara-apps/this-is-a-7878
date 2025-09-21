import React, { useState } from 'react'
import { X, Mail, Lock, User } from 'lucide-react'
import Button from './ui/Button'
import InputWithLabel from './ui/InputWithLabel'
import { useUser } from '../context/UserContext'

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login, signup } = useUser()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let success = false
      if (isLogin) {
        success = login(email, password)
      } else {
        success = signup(email, password)
      }

      if (success) {
        onClose()
      } else {
        alert('Authentication failed. Please try again.')
      }
    } catch (error) {
      alert('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose}></div>
      
      <div className="relative bg-surface rounded-lg shadow-card w-full max-w-md p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <X className="w-4 h-4 text-text-secondary" />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-heading1 text-text-primary mb-2">
            {isLogin ? 'Welcome Back' : 'Get Started'}
          </h2>
          <p className="text-body text-text-secondary">
            {isLogin 
              ? 'Sign in to continue generating ideas' 
              : 'Create your account to start generating ideas'
            }
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputWithLabel
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            icon={<Mail className="w-4 h-4 text-text-secondary" />}
            required
          />

          <InputWithLabel
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            icon={<Lock className="w-4 h-4 text-text-secondary" />}
            required
          />

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <User className="w-4 h-4 mr-2 animate-spin" />
                {isLogin ? 'Signing In...' : 'Creating Account...'}
              </>
            ) : (
              <>
                <User className="w-4 h-4 mr-2" />
                {isLogin ? 'Sign In' : 'Create Account'}
              </>
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-caption text-text-secondary">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-1 text-accent hover:underline font-medium"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>

        {!isLogin && (
          <div className="mt-4 p-3 bg-accent/10 rounded-md">
            <p className="text-caption text-accent text-center">
              Start with 3 free idea generations, then upgrade to Pro for unlimited access
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AuthModal