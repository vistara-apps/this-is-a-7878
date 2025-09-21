import React, { useState, useEffect } from 'react'
import { ArrowLeft, Target, Zap, DollarSign, CheckCircle, Loader2 } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import { useUser } from '../context/UserContext'
import { analyzeIdea } from '../services/ideaService'

const IdeaAnalysis = ({ idea, onBack }) => {
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const { subscriptionTier } = useUser()

  useEffect(() => {
    const loadAnalysis = async () => {
      setIsLoading(true)
      try {
        const result = await analyzeIdea(idea)
        setAnalysis(result)
      } catch (error) {
        console.error('Error analyzing idea:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadAnalysis()
  }, [idea])

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-accent animate-spin mx-auto mb-4" />
            <p className="text-body text-text-secondary">Analyzing your idea...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      {/* Header */}
      <div className="mb-8">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Ideas
        </Button>
        
        <h1 className="text-heading1 mb-4 text-text-primary">{idea.title}</h1>
        <p className="text-body text-text-secondary max-w-3xl">
          Comprehensive analysis and validation strategy for your startup idea
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Problem & Solution */}
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <Target className="w-5 h-5 text-accent mr-2" />
              <h2 className="text-lg font-semibold text-text-primary">Problem & Solution</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-text-primary mb-2">Problem Statement</h3>
                <p className="text-body text-text-secondary">{idea.problem}</p>
              </div>
              
              <div>
                <h3 className="font-medium text-text-primary mb-2">Proposed Solution</h3>
                <p className="text-body text-text-secondary">{idea.solution}</p>
              </div>
              
              <div>
                <h3 className="font-medium text-text-primary mb-2">Target User</h3>
                <p className="text-body text-text-secondary">{idea.targetUser}</p>
              </div>
            </div>
          </Card>

          {/* Problem Urgency Analysis */}
          {analysis && (
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <Zap className="w-5 h-5 text-accent mr-2" />
                <h2 className="text-lg font-semibold text-text-primary">Problem Urgency & Market Analysis</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Urgency Level</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full" 
                        style={{ width: `${analysis.urgencyScore}%` }}
                      ></div>
                    </div>
                    <span className="text-caption font-medium text-accent">{analysis.urgencyScore}/100</span>
                  </div>
                  <p className="text-body text-text-secondary mt-2">{analysis.urgencyAnalysis}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Who Feels the Pain Most?</h3>
                  <p className="text-body text-text-secondary">{analysis.primaryPainPoint}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Willingness to Pay</h3>
                  <p className="text-body text-text-secondary">{analysis.willingnessToPay}</p>
                </div>
              </div>
            </Card>
          )}

          {/* MVP Plan */}
          {analysis && (
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <CheckCircle className="w-5 h-5 text-accent mr-2" />
                <h2 className="text-lg font-semibold text-text-primary">1-Day MVP Plan</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Core Features</h3>
                  <ul className="space-y-2">
                    {analysis.mvpFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-body text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium text-text-primary mb-2">Implementation Strategy</h3>
                  <p className="text-body text-text-secondary">{analysis.implementationStrategy}</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Validation Experiments */}
          {analysis && (
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <Target className="w-5 h-5 text-accent mr-2" />
                <h3 className="font-semibold text-text-primary">Validation Experiments</h3>
              </div>
              
              <div className="space-y-3">
                {analysis.validationExperiments.map((experiment, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-md">
                    <h4 className="font-medium text-text-primary mb-1">{experiment.name}</h4>
                    <p className="text-caption text-text-secondary">{experiment.description}</p>
                    <p className="text-caption text-accent mt-1">Timeline: {experiment.timeline}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Monetization Strategy */}
          {analysis && subscriptionTier === 'pro' && (
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <DollarSign className="w-5 h-5 text-accent mr-2" />
                <h3 className="font-semibold text-text-primary">Pre-Payment Strategy</h3>
              </div>
              
              <div className="space-y-3">
                {analysis.monetizationStrategies.map((strategy, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-md">
                    <h4 className="font-medium text-text-primary mb-1">{strategy.method}</h4>
                    <p className="text-caption text-text-secondary">{strategy.description}</p>
                    <p className="text-caption text-accent mt-1">{strategy.timeline}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Upgrade Prompt for Free Users */}
          {subscriptionTier === 'free' && (
            <Card className="p-6 border-2 border-accent">
              <div className="text-center">
                <DollarSign className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold text-text-primary mb-2">Unlock Pro Features</h3>
                <p className="text-caption text-text-secondary mb-4">
                  Get advanced monetization strategies and pre-payment tactics
                </p>
                <Button className="w-full">
                  Upgrade to Pro - $10/month
                </Button>
              </div>
            </Card>
          )}

          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="font-semibold text-text-primary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                Save Idea
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Share Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Export PDF
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default IdeaAnalysis