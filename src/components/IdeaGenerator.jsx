import React, { useState } from 'react'
import { Sparkles, Loader2, ArrowRight } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import TextareaWithCharCount from './ui/TextareaWithCharCount'
import { useUser } from '../context/UserContext'
import { generateIdeas } from '../services/ideaService'

const IdeaGenerator = ({ onIdeaSelect }) => {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedIdeas, setGeneratedIdeas] = useState([])
  const { user, canGenerateIdeas, addGeneratedIdea, freeGenerationsLeft, subscriptionTier } = useUser()

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    if (!user) {
      alert('Please sign in to generate ideas')
      return
    }

    if (!canGenerateIdeas()) {
      alert('You\'ve reached your free generation limit. Upgrade to Pro for unlimited generations!')
      return
    }

    setIsGenerating(true)
    
    try {
      const ideas = await generateIdeas(prompt)
      setGeneratedIdeas(ideas)
      
      // Save to user's history
      ideas.forEach(idea => {
        addGeneratedIdea({
          rawIdeaPrompt: prompt,
          formattedIdea: idea.title,
          problemStatement: idea.problem,
          targetUser: idea.targetUser,
          ...idea
        })
      })
    } catch (error) {
      console.error('Error generating ideas:', error)
      alert('Failed to generate ideas. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleIdeaClick = (idea) => {
    onIdeaSelect(idea)
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <div className="text-center mb-12">
        <h1 className="text-heading1 mb-4 text-text-primary">Generate Your Next Startup Idea</h1>
        <p className="text-body text-text-secondary max-w-2xl mx-auto">
          Describe your interests, skills, or problem areas you're passionate about. Our AI will generate 
          specific, niche startup ideas tailored to underserved markets.
        </p>
        
        {user && subscriptionTier === 'free' && (
          <div className="mt-4 p-3 bg-accent/10 rounded-lg inline-block">
            <p className="text-caption text-accent font-medium">
              {freeGenerationsLeft} free generations remaining
            </p>
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="p-8 mb-8">
          <div className="space-y-6">
            <div>
              <label className="block text-body font-medium text-text-primary mb-2">
                What interests you or what problems do you want to solve?
              </label>
              <TextareaWithCharCount
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., I'm passionate about sustainability and have experience in supply chain management. I want to help small businesses reduce waste..."
                maxLength={500}
                rows={4}
                className="w-full"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleGenerate} 
                disabled={!prompt.trim() || isGenerating}
                className="flex-1 sm:flex-none"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Ideas...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Ideas
                  </>
                )}
              </Button>

              {generatedIdeas.length > 0 && (
                <Button 
                  variant="outline" 
                  onClick={() => setGeneratedIdeas([])}
                  className="flex-1 sm:flex-none"
                >
                  Clear Results
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Generated Ideas */}
        {generatedIdeas.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-heading1 text-text-primary">Generated Ideas</h2>
            
            <div className="grid gap-6">
              {generatedIdeas.map((idea, index) => (
                <Card 
                  key={index}
                  className="p-6 hover:shadow-lg transition-all cursor-pointer border hover:border-accent"
                  onClick={() => handleIdeaClick(idea)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-text-primary flex-1 mr-4">
                      {idea.title}
                    </h3>
                    <ArrowRight className="w-5 h-5 text-accent flex-shrink-0" />
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <span className="text-caption font-medium text-text-secondary">Problem:</span>
                      <p className="text-body text-text-primary mt-1">{idea.problem}</p>
                    </div>
                    
                    <div>
                      <span className="text-caption font-medium text-text-secondary">Target User:</span>
                      <p className="text-body text-text-primary mt-1">{idea.targetUser}</p>
                    </div>
                    
                    <div>
                      <span className="text-caption font-medium text-text-secondary">Solution:</span>
                      <p className="text-body text-text-primary mt-1">{idea.solution}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-caption text-accent font-medium">
                      Click to explore this idea further →
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Sample Ideas for Non-logged Users */}
        {!user && generatedIdeas.length === 0 && (
          <div className="space-y-6">
            <div className="text-center p-8 bg-accent/5 rounded-lg border border-accent/20">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Sign in to generate personalized ideas
              </h3>
              <p className="text-body text-text-secondary">
                Get AI-powered startup ideas tailored to your interests and expertise
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default IdeaGenerator