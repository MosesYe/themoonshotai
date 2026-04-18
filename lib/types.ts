export interface MoonshotBlueprint {
  missionStatement: string
  theBigBet: {
    title: string
    description: string
    keyBreakthrough: string
  }
  impactScore: number
  impactSummary: string
  peopleImpacted: string
  milestones: Array<{
    year: string
    title: string
    description: string
    icon: string
  }>
  dreamTeam: Array<{
    role: string
    skills: string
    icon: string
  }>
  historicalParallel: {
    name: string
    year: string
    lesson: string
  }
  riskFactor: number
  riskSummary: string
  callToAction: string
}
