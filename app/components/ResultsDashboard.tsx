'use client'

import { MapPin, TrendingUp, AlertTriangle, DollarSign, Shield, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

interface ResultsProps {
  results: any
}

export default function ResultsDashboard({ results }: ResultsProps) {
  const [expandedJurisdiction, setExpandedJurisdiction] = useState<number | null>(0)
  const [expandedArbitrage, setExpandedArbitrage] = useState<number | null>(null)

  return (
    <div className="space-y-8">
      {/* Summary Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="gradient-text">Your Personalized Analysis</span>
        </h1>
        <p className="text-xl text-gray-300">
          Based on ${parseInt(results.profile.income).toLocaleString()} annual income
        </p>
      </div>

      {/* Estimated Savings */}
      <div className="glass-card p-8 rounded-xl text-center">
        <DollarSign className="w-12 h-12 text-secondary mx-auto mb-4" />
        <h2 className="text-3xl font-bold mb-2">
          Potential Annual Savings
        </h2>
        <p className="text-5xl font-bold gradient-text mb-2">
          ${Math.round(results.estimatedSavings).toLocaleString()}
        </p>
        <p className="text-gray-400">
          Up to {Math.round((results.estimatedSavings / parseInt(results.profile.income)) * 100)}% of your income
        </p>
      </div>

      {/* Jurisdiction Recommendations */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-bold">Recommended Jurisdictions</h2>
        </div>

        <div className="space-y-4">
          {results.jurisdictions.map((jurisdiction: any, idx: number) => (
            <div key={idx} className="glass-card rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedJurisdiction(expandedJurisdiction === idx ? null : idx)}
                className="w-full p-6 text-left hover:bg-dark-light transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-2xl font-bold">{jurisdiction.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        jurisdiction.riskLevel === 'Very Low' || jurisdiction.riskLevel === 'Low'
                          ? 'bg-green-500/20 text-green-400'
                          : jurisdiction.riskLevel === 'Medium'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {jurisdiction.riskLevel} Risk
                      </span>
                    </div>
                    <p className="text-gray-300 mb-2">Tax Rate: <span className="text-secondary font-semibold">{jurisdiction.taxRate}</span></p>
                    <p className="text-xl text-accent font-semibold">
                      Est. Annual Savings: ${Math.round(jurisdiction.savingsPerYear).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    {expandedJurisdiction === idx ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </div>
              </button>

              {expandedJurisdiction === idx && (
                <div className="px-6 pb-6 space-y-4 border-t border-gray-700">
                  <div className="pt-4">
                    <h4 className="font-semibold mb-2 text-secondary">Key Benefits</h4>
                    <ul className="space-y-1">
                      {jurisdiction.benefits.map((benefit: string, i: number) => (
                        <li key={i} className="text-gray-300 flex items-start gap-2">
                          <span className="text-secondary mt-1">•</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-accent">Setup Requirements</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-400">Estimated Cost</p>
                        <p className="text-lg font-semibold">{jurisdiction.setup.cost}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Timeline</p>
                        <p className="text-lg font-semibold">{jurisdiction.setup.time}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-red-400">Risk Factors</h4>
                    <ul className="space-y-1">
                      {jurisdiction.riskFactors.map((risk: string, i: number) => (
                        <li key={i} className="text-gray-300 flex items-start gap-2">
                          <span className="text-red-400 mt-1">⚠</span>
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Arbitrage Opportunities */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-8 h-8 text-secondary" />
          <h2 className="text-3xl font-bold">Arbitrage Opportunities</h2>
        </div>

        <div className="space-y-4">
          {results.arbitrageOps.map((op: any, idx: number) => (
            <div key={idx} className="glass-card rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedArbitrage(expandedArbitrage === idx ? null : idx)}
                className="w-full p-6 text-left hover:bg-dark-light transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{op.strategy}</h3>
                    <p className="text-gray-300 mb-3">{op.description}</p>
                    <div className="flex flex-wrap gap-4">
                      <div>
                        <span className="text-sm text-gray-400">Potential Return: </span>
                        <span className="text-secondary font-semibold">{op.potentialReturn}</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-400">Capital Required: </span>
                        <span className="font-semibold">{op.capital}</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-400">Risk: </span>
                        <span className={`font-semibold ${
                          op.risk.includes('Low') ? 'text-green-400' :
                          op.risk.includes('Medium') ? 'text-yellow-400' : 'text-red-400'
                        }`}>{op.risk}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    {expandedArbitrage === idx ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </div>
              </button>

              {expandedArbitrage === idx && (
                <div className="px-6 pb-6 space-y-4 border-t border-gray-700">
                  <div className="pt-4">
                    <h4 className="font-semibold mb-3 text-secondary">Implementation Steps</h4>
                    <ol className="space-y-2">
                      {op.implementation.map((step: string, i: number) => (
                        <li key={i} className="text-gray-300 flex items-start gap-3">
                          <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                            {i + 1}
                          </span>
                          <span className="pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-red-400 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      Critical Warnings
                    </h4>
                    <ul className="space-y-1">
                      {op.warnings.map((warning: string, i: number) => (
                        <li key={i} className="text-gray-300 flex items-start gap-2">
                          <span className="text-red-400 mt-1">•</span>
                          {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Critical Warnings */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-8 h-8 text-red-400" />
          <h2 className="text-3xl font-bold">Critical Risk Warnings</h2>
        </div>

        <div className="space-y-4">
          {results.warnings.map((warning: any, idx: number) => (
            <div key={idx} className={`glass-card p-6 rounded-xl border-l-4 ${
              warning.severity === 'Critical' ? 'border-red-500' :
              warning.severity === 'High' ? 'border-orange-500' : 'border-yellow-500'
            }`}>
              <div className="flex items-start gap-4">
                <AlertTriangle className={`w-6 h-6 flex-shrink-0 mt-1 ${
                  warning.severity === 'Critical' ? 'text-red-400' :
                  warning.severity === 'High' ? 'text-orange-400' : 'text-yellow-400'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{warning.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      warning.severity === 'Critical' ? 'bg-red-500/20 text-red-400' :
                      warning.severity === 'High' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {warning.severity}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-3">{warning.description}</p>
                  <div className="bg-dark/50 p-3 rounded-lg">
                    <p className="text-sm text-gray-400 mb-1">Recommended Mitigation:</p>
                    <p className="text-secondary">{warning.mitigation}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="glass-card p-6 rounded-xl border border-gray-700">
        <h3 className="font-semibold mb-3 text-yellow-400">Important Legal Disclaimer</h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          This analysis is for educational purposes only and does not constitute legal, tax, or financial advice.
          Regulatory environments change rapidly, and individual circumstances vary significantly. Always consult
          with qualified professionals (tax attorneys, CPAs, compliance experts) licensed in relevant jurisdictions
          before implementing any strategies. Loophole Nomad is not responsible for any financial losses or legal
          consequences resulting from actions taken based on this information. Tax optimization must be done ethically
          and in full compliance with all applicable laws.
        </p>
      </div>

      {/* CTA */}
      <div className="glass-card p-8 rounded-xl text-center">
        <h3 className="text-2xl font-bold mb-3">Ready to Take Action?</h3>
        <p className="text-gray-300 mb-6">
          Upgrade to Pro for detailed implementation guides, professional referrals, and ongoing monitoring
        </p>
        <button className="px-8 py-3 bg-primary hover:bg-blue-600 rounded-lg font-semibold transition-colors">
          Upgrade to Pro - $199/month
        </button>
      </div>
    </div>
  )
}
