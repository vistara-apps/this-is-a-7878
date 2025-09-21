import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || 'demo-key-for-local-testing',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

// Mock data for demo purposes when API is not available
const mockIdeas = [
  {
    title: "AI-Powered Meal Planning for Busy Parents",
    problem: "Working parents struggle to plan healthy, varied meals while managing time constraints and picky eaters",
    solution: "An app that generates weekly meal plans based on family preferences, dietary restrictions, and prep time available",
    targetUser: "Working parents with children aged 3-12 who value nutrition but lack time for meal planning",
    category: "HealthTech"
  },
  {
    title: "Local Skills Exchange Platform",
    problem: "People have valuable skills but limited opportunities to monetize them locally while others need these services",
    solution: "A neighborhood-based platform connecting people offering skills (tutoring, repairs, crafts) with local demand",
    targetUser: "Suburban and urban residents looking for flexible income or affordable local services",
    category: "Community"
  },
  {
    title: "Smart Plant Care Assistant",
    problem: "Plant enthusiasts struggle to keep plants healthy due to inconsistent care and lack of plant-specific knowledge",
    solution: "IoT sensors paired with an app that monitors soil, light, and humidity, providing personalized care reminders",
    targetUser: "Urban millennials and Gen Z who want to grow plants but lack gardening experience",
    category: "IoT/Lifestyle"
  }
]

const mockAnalysis = {
  urgencyScore: 75,
  urgencyAnalysis: "This problem affects daily life and creates stress for busy parents who want to provide healthy meals for their families.",
  primaryPainPoint: "Working parents, especially mothers aged 28-45, who feel guilty about not providing nutritious variety but are overwhelmed by planning.",
  willingnessToPay: "Users would likely pay $10-15/month for a solution that saves 2+ hours weekly and reduces meal-related stress.",
  mvpFeatures: [
    "Basic meal plan generator with 3 dietary options",
    "Shopping list creation",
    "Simple family preference settings",
    "7-day meal preview"
  ],
  implementationStrategy: "Build a web app with a simple form-based meal planner. Use existing recipe APIs and create basic algorithms for matching preferences to meal suggestions.",
  validationExperiments: [
    {
      name: "Landing Page Test",
      description: "Create a landing page describing the service and measure signups",
      timeline: "3 days"
    },
    {
      name: "Manual Service Test",
      description: "Manually create meal plans for 10 parents and gather feedback",
      timeline: "1 week"
    },
    {
      name: "Pre-order Campaign",
      description: "Offer early access at discounted rate to validate payment intent",
      timeline: "2 weeks"
    }
  ],
  monetizationStrategies: [
    {
      method: "Pre-order Beta Access",
      description: "Offer 3-month beta access for $20 (normally $45) to validate demand",
      timeline: "Launch immediately"
    },
    {
      method: "Founding Member Program",
      description: "$100 lifetime access for first 50 customers who provide feedback",
      timeline: "Week 2-4"
    }
  ]
}

export const generateIdeas = async (prompt) => {
  try {
    // For demo purposes, return mock data
    // In production, you would use the OpenAI API
    
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: `You are an expert startup advisor. Generate 3 specific, niche startup ideas based on the user's input. Each idea should target underserved markets and be feasible as a bootstrapped business.

Format your response as a JSON array with this structure:
[
  {
    "title": "Specific, descriptive title",
    "problem": "Clear problem statement",
    "solution": "Proposed solution approach",
    "targetUser": "Specific target user segment",
    "category": "Business category"
  }
]

Focus on:
- Specific, underserved niches
- Problems people actually pay to solve
- Solutions that can be built with limited resources
- Clear target user segments`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1000
    })

    const content = response.choices[0].message.content
    const ideas = JSON.parse(content)
    return ideas
  } catch (error) {
    console.warn('API not available, using mock data:', error)
    // Return mock data for demo
    return mockIdeas
  }
}

export const analyzeIdea = async (idea) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: `You are a startup validation expert. Analyze the given startup idea and provide detailed insights.

Format your response as JSON with this structure:
{
  "urgencyScore": number (1-100),
  "urgencyAnalysis": "Analysis of how urgent this problem is",
  "primaryPainPoint": "Who feels this pain most acutely",
  "willingnessToPay": "Analysis of payment likelihood and amounts",
  "mvpFeatures": ["feature1", "feature2", ...],
  "implementationStrategy": "How to build the MVP quickly",
  "validationExperiments": [
    {
      "name": "experiment name",
      "description": "what to do",
      "timeline": "how long"
    }
  ],
  "monetizationStrategies": [
    {
      "method": "strategy name", 
      "description": "how it works",
      "timeline": "when to implement"
    }
  ]
}`
        },
        {
          role: "user",
          content: `Analyze this startup idea:
Title: ${idea.title}
Problem: ${idea.problem}
Solution: ${idea.solution}
Target User: ${idea.targetUser}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    })

    const content = response.choices[0].message.content
    const analysis = JSON.parse(content)
    return analysis
  } catch (error) {
    console.warn('API not available, using mock analysis:', error)
    // Return mock analysis for demo
    return mockAnalysis
  }
}