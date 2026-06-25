export default function Hero() {
  const scrollToCalc = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden bg-black text-white">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-600/40 border border-blue-400/30 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-blue-100">Free AI ROI Assessment</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
            Find out what AI could{' '}
            <span className="text-emerald-400">save your business</span>
          </h1>

          <p className="text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
            Most SMBs waste 15–30% of labor hours on manual, repeatable tasks.
            Our calculator shows you the exact cost of that inefficiency — and
            what AI integration could recover.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 mb-12 max-w-xl">
            {[
              { value: '40%', label: 'Avg. hours recovered' },
              { value: '6 wks', label: 'Typical implementation' },
              { value: '3–5×', label: 'Average ROI' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-emerald-400">{stat.value}</div>
                <div className="text-xs text-blue-200 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button onClick={scrollToCalc} className="btn-primary text-base px-8 py-4 shadow-xl">
              Calculate My ROI →
            </button>
            <a
              href="#contact"
              className="btn-secondary border-white/40 text-white hover:bg-white/10 text-base px-8 py-4"
            >
              Talk to an Expert
            </a>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1440 20 1080 60 720 60C360 60 0 20 0 20L0 60Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
