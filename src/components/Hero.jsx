import React from 'react'
import { Sparkles, Zap, Target, Rocket, DollarSign } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import { useUser } from '../context/UserContext'

const Hero = ({ onStartGenerating }) => {
  const { user } = useUser()

  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-accent" />,
      title: "Niche Idea Generator",
      description: "Discover unique business opportunities in underserved markets"
    },
    {
      icon: <Target className="w-6 h-6 text-accent" />,
      title: "Problem Analysis",
      description: "Identify who needs your solution and why they'd pay for it"
    },
    {
      icon: <Zap className="w-6 h-6 text-accent" />,
      title: "1-Day MVP Plan",
      description: "Get actionable plans to build and launch rapidly"
    },
    {
      icon: <Rocket className="w-6 h-6 text-accent" />,
      title: "Validation Experiments",
      description: "Test market viability with minimal resources"
    },
    {
      icon: <DollarSign className="w-6 h-6 text-accent" />,
      title: "Pre-Payment Strategy",
      description: "Secure early revenue and build community"
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-display mb-6 text-text-primary">
              Your co-founder for generating and validating 
              <span className="text-accent"> startup ideas</span>, fast.
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
              Brainstorm, refine, and get initial validation for niche startup ideas within minutes. 
              Turn your problem-solving instincts into profitable businesses.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              size="lg" 
              onClick={onStartGenerating}
              className="text-lg px-8 py-4"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Generating Ideas
            </Button>
            
            {!user && (
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-4"
              >
                Learn More
              </Button>
            )}
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-left hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-text-primary">
                  {feature.title}
                </h3>
                <p className="text-body text-text-secondary">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-surface py-20 px-5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-heading1 mb-4 text-text-primary">Simple, Transparent Pricing</h2>
          <p className="text-body text-text-secondary mb-12">Start free, upgrade when you're ready to scale</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-2 text-text-primary">Free</h3>
              <p className="text-caption text-text-secondary mb-4">Perfect for exploring ideas</p>
              <div className="text-3xl font-bold mb-6 text-text-primary">$0<span className="text-lg font-normal">/month</span></div>
              <ul className="space-y-3 mb-8 text-left">
                <li className="flex items-center text-body text-text-primary">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  3 idea generations
                </li>
                <li className="flex items-center text-body text-text-primary">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Basic problem analysis
                </li>
                <li className="flex items-center text-body text-text-primary">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  MVP suggestions
                </li>
              </ul>
              <Button variant="outline" className="w-full">Current Plan</Button>
            </Card>

            <Card className="p-8 border-2 border-accent relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-accent text-white px-4 py-1 rounded-full text-caption font-medium">
                  Most Popular
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-text-primary">Pro</h3>
              <p className="text-caption text-text-secondary mb-4">For serious builders</p>
              <div className="text-3xl font-bold mb-6 text-text-primary">$10<span className="text-lg font-normal">/month</span></div>
              <ul className="space-y-3 mb-8 text-left">
                <li className="flex items-center text-body text-text-primary">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Unlimited idea generations
                </li>
                <li className="flex items-center text-body text-text-primary">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Advanced validation experiments
                </li>
                <li className="flex items-center text-body text-text-primary">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Pre-payment strategies
                </li>
                <li className="flex items-center text-body text-text-primary">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Priority support
                </li>
              </ul>
              <Button className="w-full">Upgrade to Pro</Button>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Hero