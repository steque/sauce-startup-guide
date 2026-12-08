import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChefHat } from 'lucide-react'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/guide', label: '行业入门' },
  { path: '/products', label: '产品选择' },
  { path: '/roadmap', label: '创业路线' },
  { path: '/oem', label: 'OEM指南' },
  { path: '/factory', label: '工厂建设' },
  { path: '/budget', label: '创业预算' },
  { path: '/calculator', label: '成本计算' },
  { path: '/cases', label: '成功案例' },
  { path: '/compliance', label: '法规安全' },
  { path: '/faq', label: '常见问题' },
  { path: '/about', label: '关于本站' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md shadow-brown/5'
          : 'bg-cream/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-tomato rounded-xl flex items-center justify-center shadow-md shadow-tomato/25 group-hover:scale-105 transition-transform">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-brown-dark tracking-tight">酱创指南</span>
              <span className="text-xs text-brown/50 block -mt-0.5">Sauce Startup Guide</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.slice(0, 8).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'text-tomato bg-tomato/10'
                    : 'text-brown/70 hover:text-brown hover:bg-brown/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="relative group">
              <button className="px-3 py-2 text-sm font-medium rounded-lg text-brown/70 hover:text-brown hover:bg-brown/5 transition-colors">
                更多 ▾
              </button>
              <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-xl shadow-lg border border-brown/5 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {navItems.slice(8).map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-4 py-2 text-sm text-brown/70 hover:text-brown hover:bg-brown/5"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-brown/5 transition-colors"
            aria-label="菜单"
          >
            {mobileOpen ? <X className="w-6 h-6 text-brown" /> : <Menu className="w-6 h-6 text-brown" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-brown/5 bg-white">
          <nav className="max-h-[70vh] overflow-y-auto px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-tomato bg-tomato/10'
                    : 'text-brown/70 hover:text-brown hover:bg-brown/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}