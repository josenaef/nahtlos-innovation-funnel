export const STAGES = [
  { id: 0, key: 'research', name: 'Research', color: '#F5F5F5' },
  { id: 1, key: 'identification', name: 'Niche Identification', color: '#E8F5E9' },
  { id: 2, key: 'problemMarket', name: 'Problem-Market Fit', color: '#C8E6C9' },
  { id: 3, key: 'techFit', name: 'Technology-Market Fit', color: '#A5D6A7' },
  { id: 4, key: 'competitive', name: 'Competitive Landscape', color: '#81C784' },
  { id: 5, key: 'business', name: 'Speed-to-Market', color: '#66BB6A' },
  { id: 6, key: 'action', name: 'Action Plan', color: '#4CAF50' },
]

export const PROBLEM_MARKET_CRITERIA = [
  { key: 'problemSeverity', label: 'Problem Severity', description: 'How painful is the current situation for the target customer?', weight: 1.2 },
  { key: 'marketSize', label: 'Market Size Estimate', description: 'Tiny / Niche / Medium / Large / Massive', weight: 1.0, options: ['Tiny', 'Niche', 'Medium', 'Large', 'Massive'] },
  { key: 'willingnessToPay', label: 'Willingness to Pay', description: 'Would customers pay for a solution?', weight: 1.1 },
  { key: 'frequencyOfNeed', label: 'Frequency of Need', description: 'How often is this needed?', weight: 0.8, options: ['One-time', 'Occasional', 'Regular', 'Continuous'] },
]

export const TECH_FIT_CRITERIA = [
  { key: 'techRelevance', label: 'Tech Relevance', description: 'How well does our textile electrode tech solve this?', weight: 1.2 },
  { key: 'uniqueAdvantage', label: 'Unique Advantage', description: 'Could others solve this WITHOUT our tech? (5 = only we can)', weight: 1.3 },
  { key: 'technicalFeasibility', label: 'Technical Feasibility', description: 'How much R&D is needed? (5 = ready today)', weight: 1.0 },
  { key: 'regulatoryPathway', label: 'Regulatory Pathway', description: 'How complex is the regulatory path?', weight: 0.8, options: ['Clear', 'Moderate', 'Complex', 'Very Complex'] },
]

export const COMPETITIVE_CRITERIA = [
  { key: 'competitors', label: 'Known Competitors', description: 'List known competitors', type: 'text' },
  { key: 'competitiveIntensity', label: 'Competitive Intensity', description: 'How crowded is this market?', weight: 1.0, options: ['Blue Ocean', 'Few Players', 'Moderate', 'Red Ocean'] },
  { key: 'differentiation', label: 'Our Differentiation', description: 'What makes us stand out?', type: 'text' },
  { key: 'switchingCost', label: 'Switching Cost for Customers', description: 'How hard is it for customers to switch?', weight: 0.8, options: ['Low', 'Medium', 'High'] },
]

export const BUSINESS_CRITERIA = [
  { key: 'timeToMvp', label: 'Time to MVP', weight: 1.0, options: ['< 3 months', '3-6 months', '6-12 months', '> 12 months'] },
  { key: 'requiredInvestment', label: 'Required Investment', weight: 0.9, options: ['Minimal', 'Moderate', 'Significant', 'Heavy'] },
  { key: 'revenueModel', label: 'Revenue Model', weight: 0.7, options: ['One-time sale', 'Subscription', 'Licensing', 'Service'] },
  { key: 'pricePoint', label: 'Estimated Price Point', type: 'text' },
  { key: 'firstYearRevenue', label: 'First Year Revenue Potential', weight: 1.2, options: ['< 50k CHF', '50-200k CHF', '200k-1M CHF', '> 1M CHF'] },
  { key: 'channelToMarket', label: 'Channel to Market', weight: 0.8, options: ['Direct', 'Distributor', 'Platform', 'Partnership'] },
]

export const OPTION_SCORE_MAP = {
  'Tiny': 1, 'Niche': 2, 'Medium': 3, 'Large': 4, 'Massive': 5,
  'One-time': 1, 'Occasional': 2, 'Regular': 4, 'Continuous': 5,
  'Clear': 5, 'Moderate': 3.5, 'Complex': 2, 'Very Complex': 1,
  'Blue Ocean': 5, 'Few Players': 4, 'Red Ocean': 1,
  'Low': 2, 'High': 4,
  '< 3 months': 5, '3-6 months': 4, '6-12 months': 2.5, '> 12 months': 1,
  'Minimal': 5, 'Significant': 2, 'Heavy': 1,
  'One-time sale': 2, 'Subscription': 5, 'Licensing': 4, 'Service': 3,
  '< 50k CHF': 1, '50-200k CHF': 2.5, '200k-1M CHF': 4, '> 1M CHF': 5,
  'Direct': 4, 'Distributor': 3, 'Platform': 3.5, 'Partnership': 3,
}

export const DEFAULT_THRESHOLD = 2.5

export function calculateScore(criteria, values) {
  let totalWeight = 0
  let weightedSum = 0
  for (const c of criteria) {
    if (c.type === 'text' || !c.weight) continue
    const val = values[c.key]
    if (val === undefined || val === null || val === '') continue
    const numVal = typeof val === 'string' ? (OPTION_SCORE_MAP[val] ?? 3) : Number(val)
    if (isNaN(numVal)) continue
    weightedSum += numVal * c.weight
    totalWeight += c.weight
  }
  return totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 10) / 10 : 0
}

export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}
