'use client'

import { useState } from 'react'
import { TrendingUp, Shield, Globe, ChevronRight, AlertTriangle, DollarSign, MapPin, Sparkles } from 'lucide-react'
import OpportunityAnalyzer from './components/OpportunityAnalyzer'
import ResultsDashboard from './components/ResultsDashboard'

export default function Home() {
  const [showAnalyzer, setShowAnalyzer] = useState(false)
  const [analysisResults, setAnalysisResults] = useState<any>(null)

  const handleAnalysisComplete = (results: any) => {
    setAnalysisResults(results)
  }

  if (showAnalyzer) {
    return (
      <main className="min-h-screen p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => {
              setShowAnalyzer(false)
              setAnalysisResults(null)
            }}
            className="mb-6 text-secondary hover:text-white transition-colors"
          >
            ← Back to Home
          </button>
          {!analysisResults ? (
            <OpportunityAnalyzer onComplete={handleAnalysisComplete} />
          ) : (
            <ResultsDashboard results={analysisResults} />
          )}
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 md:py-32">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-gray-300">AI-Powered Regulatory Arbitrage Platform</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Loophole Nomad</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
            Discover Ethical Offshore Finance Opportunities for Digital Nomads & Entrepreneurs
          </p>

          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Scan jurisdictions, detect arbitrage opportunities, and navigate global finance with forensic risk analysis
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowAnalyzer(true)}
              className="px-8 py-4 bg-primary hover:bg-blue-600 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors"
            >
              Start Free Analysis
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 glass-card hover:bg-dark-light rounded-lg font-semibold text-lg transition-colors">
              View Pricing
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Core <span className="gradient-text">Capabilities</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Globe className="w-8 h-8 text-primary" />}
            title="Jurisdiction Scanner"
            description="Identify 0% tax havens, LLC structures, and optimal corporate setups across UAE, Wyoming, Singapore, and 50+ jurisdictions"
          />

          <FeatureCard
            icon={<TrendingUp className="w-8 h-8 text-secondary" />}
            title="Arbitrage Detection"
            description="Spot yield differentials: 2% offshore loans → 12% DeFi yields. Calculate interest compounding for 30%+ annual gains"
          />

          <FeatureCard
            icon={<Shield className="w-8 h-8 text-accent" />}
            title="Forensic Risk Analysis"
            description="AML/privacy checks via CFCS/CIPP models. Hindenburg-style exposés for unsafe paths and regulatory landmines"
          />

          <FeatureCard
            icon={<MapPin className="w-8 h-8 text-purple-400" />}
            title="Nomad Optimization"
            description="Personalized strategies based on income, location, and nomad status. Digital nomad visa recommendations"
          />

          <FeatureCard
            icon={<DollarSign className="w-8 h-8 text-green-400" />}
            title="Macro Insights"
            description="QE distortions, CBDC bridges, and macro-economic trends affecting offshore opportunities"
          />

          <FeatureCard
            icon={<AlertTriangle className="w-8 h-8 text-red-400" />}
            title="Safety Warnings"
            description="Real-time alerts on regulatory changes, compliance risks, and jurisdictions under scrutiny"
          />
        </div>
      </section>

      {/* Use Cases */}
      <section className="px-4 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Use <span className="gradient-text">Cases</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <UseCaseCard
            title="Digital Nomad Entrepreneur"
            scenario="Annual income: $150K, Remote work, Currently in Thailand"
            result="→ UAE freezone setup (0% tax), Singapore banking, 25% effective tax savings"
          />

          <UseCaseCard
            title="Crypto Investor"
            scenario="$500K portfolio, Seeking yield optimization"
            result="→ Puerto Rico Act 60, DeFi lending arbitrage, 8-12% additional yield"
          />

          <UseCaseCard
            title="E-commerce Business"
            scenario="$2M revenue, High margins, Selling globally"
            result="→ Ireland + UAE structure, IP routing, 35% tax optimization"
          />

          <UseCaseCard
            title="Content Creator"
            scenario="$300K from sponsors, Traveling constantly"
            result="→ Portugal NHR, Dubai residency, Optimized tax treaty network"
          />
        </div>
      </section>

      {/* Pricing */}
      <section className="px-4 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Simple <span className="gradient-text">Pricing</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <PricingCard
            title="Free"
            price="$0"
            features={[
              'Basic jurisdiction scanner',
              '5 analyses per month',
              'Community forum access',
              'Basic risk assessment'
            ]}
          />

          <PricingCard
            title="Pro"
            price="$199"
            period="/month"
            featured
            features={[
              'Unlimited analyses',
              'Full arbitrage detection',
              'Forensic risk reports',
              'Macro insights dashboard',
              'Priority support',
              'API access (100 calls/day)'
            ]}
          />

          <PricingCard
            title="Enterprise"
            price="Custom"
            features={[
              'Everything in Pro',
              'White-label solution',
              'Unlimited API access',
              'Custom integrations',
              'Dedicated account manager',
              'SLA guarantee'
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto glass-card rounded-2xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Discover Your <span className="gradient-text">Opportunities</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of digital nomads and entrepreneurs optimizing their global finance strategy
          </p>
          <button
            onClick={() => setShowAnalyzer(true)}
            className="px-8 py-4 bg-primary hover:bg-blue-600 rounded-lg font-semibold text-lg inline-flex items-center gap-2 transition-colors"
          >
            Start Free Analysis
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p className="mb-4">© 2025 Loophole Nomad. All rights reserved.</p>
          <p className="text-sm">
            This platform provides educational information only. Consult with qualified tax and legal professionals.
          </p>
        </div>
      </footer>
    </main>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="glass-card p-6 rounded-xl hover:bg-dark-light transition-colors">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  )
}

function UseCaseCard({ title, scenario, result }: { title: string; scenario: string; result: string }) {
  return (
    <div className="glass-card p-8 rounded-xl">
      <h3 className="text-2xl font-semibold mb-4 gradient-text">{title}</h3>
      <p className="text-gray-300 mb-4">{scenario}</p>
      <div className="border-t border-gray-700 pt-4">
        <p className="text-secondary font-semibold">{result}</p>
      </div>
    </div>
  )
}

function PricingCard({
  title,
  price,
  period = '',
  features,
  featured = false
}: {
  title: string
  price: string
  period?: string
  features: string[]
  featured?: boolean
}) {
  return (
    <div className={`glass-card p-8 rounded-xl ${featured ? 'ring-2 ring-primary scale-105' : ''}`}>
      {featured && (
        <div className="bg-primary text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
          Most Popular
        </div>
      )}
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-gray-400">{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2">
            <ChevronRight className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
            <span className="text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
        featured
          ? 'bg-primary hover:bg-blue-600'
          : 'glass-card hover:bg-dark-light'
      }`}>
        Get Started
      </button>
    </div>
  )
}
