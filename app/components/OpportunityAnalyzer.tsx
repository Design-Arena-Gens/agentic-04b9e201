'use client'

import { useState } from 'react'
import { User, DollarSign, MapPin, Briefcase, ChevronRight } from 'lucide-react'

interface AnalyzerProps {
  onComplete: (results: any) => void
}

export default function OpportunityAnalyzer({ onComplete }: AnalyzerProps) {
  const [formData, setFormData] = useState({
    income: '',
    incomeType: 'employment',
    currentLocation: '',
    citizenship: '',
    businessType: '',
    assets: '',
    goals: [] as string[],
  })

  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsAnalyzing(true)

    // Simulate AI analysis
    setTimeout(() => {
      const results = generateAnalysis(formData)
      setIsAnalyzing(false)
      onComplete(results)
    }, 2000)
  }

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }))
  }

  if (isAnalyzing) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold mb-2">Analyzing Your Profile</h2>
          <p className="text-gray-400">Scanning 50+ jurisdictions and calculating arbitrage opportunities...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text">Opportunity Analyzer</span>
        </h1>
        <p className="text-xl text-gray-300">
          Tell us about yourself to discover personalized regulatory arbitrage opportunities
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Income Section */}
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <DollarSign className="w-6 h-6 text-primary" />
            <h3 className="text-2xl font-semibold">Income Details</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Annual Income (USD)</label>
              <input
                type="number"
                required
                value={formData.income}
                onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                placeholder="150000"
                className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Income Type</label>
              <select
                value={formData.incomeType}
                onChange={(e) => setFormData({ ...formData, incomeType: e.target.value })}
                className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="employment">Employment</option>
                <option value="business">Business Owner</option>
                <option value="freelance">Freelance/Consulting</option>
                <option value="investment">Investment Income</option>
                <option value="crypto">Crypto Trading</option>
                <option value="content">Content Creation</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Total Assets (Optional)</label>
              <input
                type="number"
                value={formData.assets}
                onChange={(e) => setFormData({ ...formData, assets: e.target.value })}
                placeholder="500000"
                className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Location Section */}
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-6 h-6 text-secondary" />
            <h3 className="text-2xl font-semibold">Location & Status</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Current Location</label>
              <input
                type="text"
                required
                value={formData.currentLocation}
                onChange={(e) => setFormData({ ...formData, currentLocation: e.target.value })}
                placeholder="Bangkok, Thailand"
                className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Citizenship</label>
              <input
                type="text"
                required
                value={formData.citizenship}
                onChange={(e) => setFormData({ ...formData, citizenship: e.target.value })}
                placeholder="United States"
                className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Business Type */}
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-6 h-6 text-accent" />
            <h3 className="text-2xl font-semibold">Business Details</h3>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Business Type (if applicable)</label>
            <input
              type="text"
              value={formData.businessType}
              onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
              placeholder="SaaS, E-commerce, Consulting, etc."
              className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Goals */}
        <div className="glass-card p-6 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-6 h-6 text-purple-400" />
            <h3 className="text-2xl font-semibold">Your Goals</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {[
              'Tax Optimization',
              'Asset Protection',
              'Banking Privacy',
              'Investment Yields',
              'Digital Nomad Visa',
              'Crypto-Friendly Jurisdiction',
              'Business Setup',
              'Second Citizenship',
            ].map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => toggleGoal(goal)}
                className={`px-4 py-3 rounded-lg text-left transition-colors ${
                  formData.goals.includes(goal)
                    ? 'bg-primary text-white'
                    : 'bg-dark-light hover:bg-dark border border-gray-700'
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-primary hover:bg-blue-600 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors"
        >
          Analyze Opportunities
          <ChevronRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  )
}

function generateAnalysis(formData: any) {
  const income = parseInt(formData.income) || 0
  const hasAssets = formData.assets && parseInt(formData.assets) > 0

  // Generate jurisdiction recommendations
  const jurisdictions = []

  if (income > 100000) {
    jurisdictions.push({
      name: 'UAE (Dubai)',
      taxRate: '0%',
      benefits: ['0% personal income tax', '0% corporate tax (mainland)', 'Digital nomad friendly', 'Strong banking'],
      setup: { cost: '$15,000', time: '2-3 months' },
      savingsPerYear: income * 0.25,
      riskLevel: 'Low',
      riskFactors: ['Requires physical presence', 'Reputation management'],
    })
  }

  jurisdictions.push({
    name: 'Portugal (NHR)',
    taxRate: '0-20%',
    benefits: ['Tax exemption on foreign income (10 years)', 'EU access', 'High quality of life', 'Crypto-friendly'],
    setup: { cost: '$5,000', time: '6-12 months' },
    savingsPerYear: income * 0.15,
    riskLevel: 'Low',
    riskFactors: ['Program ending in 2024', 'Minimum stay requirements'],
  })

  if (formData.incomeType === 'crypto' || formData.goals.includes('Crypto-Friendly Jurisdiction')) {
    jurisdictions.push({
      name: 'Puerto Rico (Act 60)',
      taxRate: '4%',
      benefits: ['4% corporate tax', '0% capital gains', 'US banking access', 'No foreign income tax'],
      setup: { cost: '$10,000', time: '3-6 months' },
      savingsPerYear: income * 0.30,
      riskLevel: 'Medium',
      riskFactors: ['Must be bona fide resident', '183+ days/year', 'Infrastructure challenges'],
    })
  }

  jurisdictions.push({
    name: 'Singapore',
    taxRate: '0-22%',
    benefits: ['Progressive tax system', 'World-class banking', 'Political stability', 'Business hub'],
    setup: { cost: '$20,000', time: '3-6 months' },
    savingsPerYear: income * 0.10,
    riskLevel: 'Very Low',
    riskFactors: ['High cost of living', 'Strict regulations'],
  })

  // Generate arbitrage opportunities
  const arbitrageOps = []

  if (hasAssets) {
    arbitrageOps.push({
      strategy: 'Offshore Loan to DeFi Yield',
      description: 'Borrow at 2-3% from offshore private bank, deploy to stablecoin yields at 8-12%',
      potentialReturn: '5-10% net spread',
      capital: '$100,000+',
      risk: 'Medium-High',
      implementation: [
        'Establish offshore entity (UAE/Singapore)',
        'Open private banking relationship',
        'Secure credit line against assets',
        'Deploy to regulated DeFi protocols (Aave, Compound)',
        'Hedge smart contract risk with insurance',
      ],
      warnings: ['Smart contract risk', 'Liquidation risk', 'Regulatory changes', 'DeFi protocol stability'],
    })
  }

  arbitrageOps.push({
    strategy: 'Interest Rate Compounding',
    description: 'Leverage geographic tax differences to compound returns without tax drag',
    potentialReturn: '30%+ over traditional taxed investment',
    capital: '$50,000+',
    risk: 'Low-Medium',
    implementation: [
      'Move to 0% tax jurisdiction',
      'Reinvest full returns without tax withholding',
      'Use tax treaties for favorable treatment',
      'Compound for 5+ years',
    ],
    warnings: ['Exit taxes in home country', 'Substance requirements', 'CRS reporting'],
  })

  if (formData.businessType) {
    arbitrageOps.push({
      strategy: 'IP Holding Structure',
      description: 'Route intellectual property through low-tax jurisdiction',
      potentialReturn: '20-40% tax reduction',
      capital: 'Existing business',
      risk: 'Medium',
      implementation: [
        'Create IP holding company in Ireland/Netherlands',
        'License IP to operating entities',
        'Route royalties through favorable treaties',
        'Maintain substance requirements',
      ],
      warnings: ['Transfer pricing scrutiny', 'BEPS regulations', 'Substance over form doctrine'],
    })
  }

  // Risk warnings
  const warnings = [
    {
      title: 'CRS/FATCA Reporting',
      severity: 'High',
      description: 'Most jurisdictions participate in automatic exchange of information. Plan accordingly.',
      mitigation: 'Ensure full compliance and reporting. Use structure for optimization, not evasion.',
    },
    {
      title: 'Economic Substance Requirements',
      severity: 'High',
      description: 'Many jurisdictions now require genuine business presence and activity.',
      mitigation: 'Maintain real office, employees, and business operations. Document everything.',
    },
  ]

  if (formData.citizenship === 'United States') {
    warnings.push({
      title: 'US Exit Tax',
      severity: 'Critical',
      description: 'US citizens face exit tax on unrealized gains above $2M if renouncing citizenship.',
      mitigation: 'Consult specialized tax attorney before any expatriation planning.',
    })
  }

  return {
    profile: formData,
    jurisdictions,
    arbitrageOps,
    warnings,
    estimatedSavings: Math.max(...jurisdictions.map(j => j.savingsPerYear)),
  }
}
