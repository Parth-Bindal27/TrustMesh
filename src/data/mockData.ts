export const meeraProfile = {
  name: "Meera Sharma",
  role: "Micro-entrepreneur",
  creditHistory: "Limited",
  businessContinuity: "6 years",
  avatarInitials: "MS"
};

export const trustVector = {
  overallScore: 78,
  status: "BUILDING",
  safeCurrentExposure: 7000,
  maxPotentialExposure: 20000,
  reason: "Behavioural trust is strong, but persistence and liquidity resilience are still developing.",
  dimensions: [
    { name: "Capacity", score: 76, reason: "Consistent UPI inflows observed over 14 months.", trend: "up" },
    { name: "Willingness", score: 84, reason: "Strong payment discipline on utility bills and supplier payments.", trend: "up" },
    { name: "Stability", score: 68, reason: "Business continuity established, but location changes noted 3 years ago.", trend: "stable" },
    { name: "Resilience", score: 71, reason: "Moderate savings behavior and emergency buffer present.", trend: "up" },
    { name: "Persistence", score: 52, reason: "Positive behaviour is recent. Longer observation is required before increasing exposure.", trend: "stable" },
    { name: "Confidence", score: 91, reason: "High volume of multi-source verifiable data.", trend: "up" }
  ]
};

export const evidenceNodes = [
  { id: '1', title: 'Cash-flow Rhythm', confidence: 92, time: '14 months', dimension: 'CAPACITY' },
  { id: '2', title: 'Payment Discipline', confidence: 86, time: '11 months', dimension: 'WILLINGNESS' },
  { id: '3', title: 'Business Continuity', confidence: 94, time: '6 years', dimension: 'STABILITY' },
  { id: '4', title: 'Supplier Activity', confidence: 88, time: '24 months', dimension: 'CAPACITY' },
  { id: '5', title: 'Savings Behaviour', confidence: 72, time: '8 months', dimension: 'RESILIENCE' },
  { id: '6', title: 'Independent Verification', confidence: 96, time: '6 years', dimension: 'CONFIDENCE' }
];

export const antiGamingData = [
  { days: 0, trust: 30, exposure: 0 },
  { days: 30, trust: 62, exposure: 3000 },
  { days: 60, trust: 70, exposure: 5000 },
  { days: 90, trust: 76, exposure: 7000 },
  { days: 180, trust: 84, exposure: 12000 },
];

export const escalatorLevels = [
  {
    level: 1,
    amount: 5000,
    status: 'ACTIVE',
    title: 'START',
    requirements: ['Initial evidence', 'Basic identity', 'Stable cash-flow signal']
  },
  {
    level: 2,
    amount: 10000,
    status: 'LOCKED',
    title: 'PROVE',
    requirements: ['30–60 days consistency', 'Payment discipline', 'Liquidity buffer']
  },
  {
    level: 3,
    amount: 20000,
    status: 'LOCKED',
    title: 'GRADUATE',
    requirements: ['Sustained responsible behaviour', 'Stress resilience', 'Repayment evidence']
  }
];

export const timelineEvents = [
  { month: "JAN", title: "Initial evidence", active: true },
  { month: "FEB", title: "Payment discipline established", active: true },
  { month: "MAR", title: "Cash-flow consistency", active: true },
  { month: "APR", title: "Business continuity confirmed", active: true },
  { month: "MAY", title: "Stress event survived", active: false },
  { month: "JUN", title: "Trust increased", active: false },
  { month: "JUL", title: "Exposure graduated", active: false }
];
