import Hero from './components/Hero'
import ROICalculator from './components/ROICalculator'
import LeadCapture from './components/LeadCapture'

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-extrabold text-sm">A</span>
          </div>
          <div className="leading-tight">
            <span className="font-extrabold text-gray-900 text-sm">AI Secure</span>
            <span className="text-blue-600 font-extrabold text-sm"> Integrators</span>
          </div>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#calculator" className="hover:text-blue-600 transition-colors">ROI Calculator</a>
          <a href="#contact"    className="hover:text-blue-600 transition-colors">Contact</a>
          <a href="#contact"    className="btn-primary text-sm px-5 py-2">Get Free Analysis</a>
        </div>

        {/* Mobile CTA */}
        <a href="#contact" className="md:hidden btn-primary text-sm px-4 py-2">
          Get Started
        </a>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
              <span className="text-white font-extrabold text-xs">A</span>
            </div>
            <span className="font-semibold text-white text-sm">AI Secure Integrators</span>
          </div>

          <p className="text-xs text-center">
            ROI estimates are illustrative projections based on industry benchmarks and are not
            guaranteed. Actual results depend on your specific workflows and implementation scope.
          </p>

          <p className="text-xs whitespace-nowrap">
            © {new Date().getFullYear()} AI Secure Integrators
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ROICalculator />
        <LeadCapture />
      </main>
      <Footer />
    </div>
  )
}
