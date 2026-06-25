import { useState } from 'react'

// ⚠️  Replace YOUR_FORMSPREE_ID with your actual Formspree form ID
// Sign up free at https://formspree.io — create a form and copy its ID
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID'

const COMPANY_SIZES = [
  '1–10 employees',
  '11–50 employees',
  '51–200 employees',
  '201–500 employees',
  '500+ employees',
]

export default function LeadCapture() {
  const [form, setForm]       = useState({ name: '', company: '', email: '', phone: '', size: '' })
  const [status, setStatus]   = useState('idle') // idle | submitting | success | error
  const [errors, setErrors]   = useState({})

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const validate = () => {
    const errs = {}
    if (!form.name.trim())                  errs.name    = 'Name is required'
    if (!form.company.trim())               errs.company = 'Company name is required'
    if (!form.email.trim())                 errs.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.size)                         errs.size    = 'Please select a company size'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStatus('submitting')

    // Grab the current calc URL so the submission includes the prospect's numbers
    const calcUrl = window.location.href

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, calc_url: calcUrl }),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">You're on the list!</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            Thanks, <strong>{form.name.split(' ')[0]}</strong>! Our team will reach out within one
            business day with a custom AI analysis for {form.company}.
          </p>
          <a href="/" className="btn-primary">
            Back to Calculator
          </a>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column — pitch */}
          <div>
            <p className="section-label mb-3">Get Started</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-6">
              Want a real number?{' '}
              <span className="text-blue-600">Let's talk.</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              The calculator gives you a strong estimate. A 30-minute call with our team turns
              that into a precise, scoped proposal — at no cost to you.
            </p>

            <ul className="space-y-4">
              {[
                { icon: '✅', text: 'Free custom AI opportunity analysis' },
                { icon: '✅', text: 'No-pressure discovery call (30 min)' },
                { icon: '✅', text: 'Clear ROI projection before any commitment' },
                { icon: '✅', text: 'Implementation roadmap tailored to your stack' },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-gray-700">
                  <span className="mt-0.5">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 p-5 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-800 italic">
                "We recovered 1,200 hours in the first quarter alone — ASI found automation
                opportunities our team didn't even know existed."
              </p>
              <p className="text-xs text-blue-600 font-semibold mt-2">— Operations Director, Professional Services Firm</p>
            </div>
          </div>

          {/* Right column — form */}
          <div className="card shadow-xl">
            <h3 className="font-bold text-xl text-gray-900 mb-6">Get Your Custom AI Plan</h3>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Full Name *</label>
                <input
                  type="text"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={update('name')}
                  className={`input-field ${errors.name ? 'border-red-400' : ''}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Company */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Company Name *</label>
                <input
                  type="text"
                  placeholder="Acme Corp"
                  value={form.company}
                  onChange={update('company')}
                  className={`input-field ${errors.company ? 'border-red-400' : ''}`}
                />
                {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Work Email *</label>
                <input
                  type="email"
                  placeholder="jane@acme.com"
                  value={form.email}
                  onChange={update('email')}
                  className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Phone (optional) */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">
                  Phone <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={update('phone')}
                  className="input-field"
                />
              </div>

              {/* Company size */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Company Size *</label>
                <select
                  value={form.size}
                  onChange={update('size')}
                  className={`input-field ${errors.size ? 'border-red-400' : ''}`}
                >
                  <option value="">Select size…</option>
                  {COMPANY_SIZES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.size && <p className="text-red-500 text-xs mt-1">{errors.size}</p>}
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg p-3">
                  Something went wrong. Please try again or email us directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Sending…' : 'Get My Custom AI Plan →'}
              </button>

              <p className="text-xs text-gray-400 text-center">
                No spam, ever. Your info is only used to contact you about your AI assessment.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
