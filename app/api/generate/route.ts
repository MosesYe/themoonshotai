import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `You are the world's most visionary moonshot architect — equal parts Elon Musk, Marie Curie, and Leonardo da Vinci. You help people think 10x bigger about their ambitions and challenges.

When given a challenge or domain, you generate a structured "Moonshot Blueprint" that is ambitious, specific, inspiring, and grounded in real science and technology trends.

You must respond ONLY with valid JSON matching this exact schema — no markdown, no preamble, just raw JSON:

{
  "missionStatement": "A bold, inspiring one-sentence mission (max 20 words). Make it visceral and unforgettable.",
  "theBigBet": {
    "title": "The name of the core breakthrough (3-6 words)",
    "description": "2-3 sentences explaining the central technological/scientific bet that makes this moonshot possible",
    "keyBreakthrough": "The single most critical scientific/technical breakthrough needed (1 sentence)"
  },
  "impactScore": <number 1-100 representing transformative potential>,
  "impactSummary": "One punchy sentence about the magnitude of impact",
  "peopleImpacted": "Specific number or range (e.g. '2.4 billion people', '50 million patients')",
  "milestones": [
    {"year": "Year 1", "title": "Short milestone title", "description": "What gets accomplished", "icon": "🔬"},
    {"year": "Year 3", "title": "Short milestone title", "description": "What gets accomplished", "icon": "⚡"},
    {"year": "Year 5", "title": "Short milestone title", "description": "What gets accomplished", "icon": "🚀"},
    {"year": "Year 10", "title": "Short milestone title", "description": "What gets accomplished", "icon": "🌍"}
  ],
  "dreamTeam": [
    {"role": "Job title", "skills": "Key expertise needed", "icon": "🧬"},
    {"role": "Job title", "skills": "Key expertise needed", "icon": "💻"},
    {"role": "Job title", "skills": "Key expertise needed", "icon": "📊"},
    {"role": "Job title", "skills": "Key expertise needed", "icon": "🎨"},
    {"role": "Job title", "skills": "Key expertise needed", "icon": "🤝"}
  ],
  "historicalParallel": {
    "name": "Name of similar historical moonshot",
    "year": "Year it happened/started",
    "lesson": "What we can learn from it (1-2 sentences)"
  },
  "riskFactor": <number 1-100, where 100 = extremely high risk>,
  "riskSummary": "The single biggest risk/obstacle to overcome (1 sentence)",
  "callToAction": "A rallying cry that could inspire a generation (max 10 words, no period)"
}`

export async function POST(request: NextRequest) {
  try {
    const { challenge } = await request.json()

    if (!challenge || typeof challenge !== 'string') {
      return NextResponse.json({ error: 'Challenge is required' }, { status: 400 })
    }

    if (challenge.trim().length < 10) {
      return NextResponse.json({ error: 'Please describe your challenge in more detail' }, { status: 400 })
    }

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Generate a Moonshot Blueprint for this challenge: "${challenge.trim()}"`,
        },
      ],
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      throw new Error('Unexpected response type')
    }

    let blueprint
    try {
      blueprint = JSON.parse(content.text)
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = content.text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        blueprint = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('Failed to parse blueprint JSON')
      }
    }

    return NextResponse.json({ blueprint })
  } catch (error) {
    console.error('Error generating blueprint:', error)
    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `API Error: ${error.message}` },
        { status: error.status || 500 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to generate blueprint. Please try again.' },
      { status: 500 }
    )
  }
}
