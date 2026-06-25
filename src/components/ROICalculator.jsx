import { useState, useEffect, useCallback } from 'react'

const INDUSTRIES = [
  { value: 'professional_services', label: 'Professional Services', multiplier: 1.3 },
  { value: 'healthcare',            label: 'Healthcare',            multiplier: 1.2 },
  { value: 'retail',                label: 'Retail & E-commerce',   multiplier: 1.1 },
  { value: 'manufacturing',         label: 'Manufacturing',         multiplier: 1.25 },
  { value: 'finance',               label: 'Finance & Insurance',   multiplier: 1.4 },
  { value: 'logistics',             label: 'Logistics & Supply',    multiplier: 1.2 },
  { value: 'other',                 label: 'Other',                 multiplier: 1.0 },
]

// Fraction of manual hours AI can recover, adjusted by industry
const BASE_RECOVERY_RATE = 0.42

function formatCurrency(n) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(0)}K`
  return `$${n.toFixed(0)}`
}

function formatHours(n) {
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return Math.round(n).toLocaleString()
}

function SliderInput({ label, value, min, max, step, onChange, format, hint }) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <label className="text-sm font-semibold text-gray-700">{label}</label>
        <span className="text-blue-700 font-bold text-lg">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider"
      />
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>{format(min)}</span>
        {hint && <span className="text-gray-500 italic">{hint}</span>}
        <span>{format(max)}</span>
      </div>
    </div>
  )
}

export default function ROICalculator({ onShare }) {
  const [employees,    setEmployees]    = useState(25)
  const [industry,     setIndustry]     = useState('professional_services')
  const [hoursPerWeek, setHoursPerWeek] = useState(10)
  const [hourlyRate,   setHourlyRate]   = useState(45)
  const [copied,       setCopied]       = useState(false)

  // Load from URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('emp'))  setEmployees(Number(params.get('emp')))
    if (params.get('ind'))  setIndustry(params.get('ind'))
    if (params.get('hrs'))  setHoursPerWeek(Number(params.get('hrs')))
    if (params.get('rate')) setHourlyRate(Number(params.get('rate')))
  }, [])

  // Sync URL params as state changes
  useEffect(() => {
    const params = new URLSearchParams()
    params.set('emp',  employees)
    params.set('ind',  industry)
    params.set('hrs',  hoursPerWeek)
    params.set('rate', hourlyRate)
    window.history.replaceState({}, '', `?${params.toString()}`)
  }, [employees, industry, hoursPerWeek, hourlyRate])

  // Calculate results
  const selectedIndustry = INDUSTRIES.find((i) => i.value === industry)
  const multiplier       = selectedIndustry?.multiplier ?? 1.0

  const weeklyManualHours = employees * hoursPerWeek
  const annualManualHours = weeklyManualHours * 52
  const hoursSaved        = Math.round(annualManualHours * BASE_RECOVERY_RATE * multiplier)
  const costSaved         = hoursSaved * hourlyRate
  const productivityGain  = Math.round(BASE_RECOVERY_RATE * multiplier * 100)

  // Rough ROI calc: assume $15K avg ASI engagement cost
  const engagementCost = Math.min(15000 + employees * 200, 75000)
  const roi            = Math.round(((costSaved - engagementCost) / engagementCost) * 100)

  const handleShare = useCallback(() => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="calculator" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">ROI Calculator</p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">
            How much could AI save <em className="not-italic text-blue-600">your</em> team?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Adjust the sliders to match your business. Results update live — no email required.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="card space-y-8">
            <h3 className="font-bold text-gray-800 text-lg border-b pb-4">Your Business</h3>

            {/* Industry dropdown */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">Industry</label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="input-field"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.value} value={ind.value}>{ind.label}</option>
                ))}
              </select>
            </div>

            <SliderInput
              label="Number of Employees"
              value={employees}
              min={1}
              max={500}
              step={1}
              onChange={setEmployees}
              format={(v) => v.toLocaleString()}
              hint="affected by AI"
            />

            <SliderInput
              label="Manual Task Hours / Employee / Week"
              value={hoursPerWeek}
              min={1}
              max={40}
              step={1}
              onChange={setHoursPerWeek}
              format={(v) => `${v}h`}
              hint="data entry, reporting, scheduling…"
            />

            <SliderInput
              label="Average Hourly Rate"
              value={hourlyRate}
              min={15}
              max={250}
              step={5}
              onChange={setHourlyRate}
              format={(v) => `$${v}`}
              hint="fully-loaded cost"
            />

            {/* Share button */}
            <button
              onClick={handleShare}
              className="w-full py-2.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              {copied ? '✓ Link copied!' : 'Share these results'}
            </button>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Primary result cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="card bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0">
                <p className="text-blue-200 text-xs font-semibold uppercase tracking-wide mb-2">Hours Saved / Year</p>
                <p className="text-4xl font-extrabold">{formatHours(hoursSaved)}</p>
                <p className="text-blue-200 text-sm mt-1">hrs recovered</p>
              </div>
              <div className="card bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0">
                <p className="text-emerald-100 text-xs font-semibold uppercase tracking-wide mb-2">Cost Savings / Year</p>
                <p className="text-4xl font-extrabold">{formatCurrency(costSaved)}</p>
                <p className="text-emerald-100 text-sm mt-1">time recovered</p>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Productivity Gain</p>
                <span className="bg-blue-50 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">
                  +{productivityGain}%
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-emerald-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(productivityGain, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Based on {selectedIndustry?.label} industry benchmarks
              </p>
            </div>

            <div className="card border-2 border-blue-100">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3">Estimated ROI on AI Integration</p>
              <div className="flex items-end gap-3">
                <span className="text-5xl font-extrabold text-blue-700">{roi > 0 ? `${roi}%` : 'TBD'}</span>
                <span className="text-gray-400 text-sm mb-2">first-year return</span>
              </div>
              <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                Based on estimated engagement cost of {formatCurrency(engagementCost)} vs. {formatCurrency(costSaved)} in recovered labor value. Actual results vary by scope.
              </p>
            </div>

            {/* CTA */}
            <div className="card bg-blue-900 text-white border-0 text-center">
              <p className="font-bold text-lg mb-1">Want a precise number?</p>
              <p className="text-blue-200 text-sm mb-4">
                These are estimates. Our team can give you a custom analysis for free.
              </p>
              <button onClick={scrollToContact} className="btn-primary bg-emerald-500 hover:bg-emerald-400 w-full">
                Get My Custom AI Plan →
              </button>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: '🔍',
              title: 'Discovery Call',
              desc: 'We map your manual workflows and identify the highest-impact automation opportunities.',
            },
            {
              icon: '⚙️',
              title: 'Custom Integration',
              desc: 'Our engineers build and deploy AI solutions tailored to your existing tools and stack.',
            },
            {
              icon: '📈',
              title: 'Measurable Results',
              desc: 'You get a dashboard and a clear ROI report within 90 days of going live.',
            },
          ].map((step) => (
            <div key={step.title} className="card hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
