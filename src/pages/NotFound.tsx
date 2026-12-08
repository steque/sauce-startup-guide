import { Link } from 'react-router-dom'
import { Home, ChefHat } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="py-20 md:py-32">
      <div className="max-w-lg mx-auto px-4 text-center">
        <div className="text-7xl mb-6">🫙</div>
        <h1 className="text-4xl md:text-5xl font-bold text-brown-dark mb-4">404</h1>
        <p className="text-lg text-brown/70 mb-2">页面找不到了</p>
        <p className="text-sm text-brown/50 mb-8">
          你访问的页面可能已被移除、链接错误或暂时不可用。
        </p>
        <Link to="/" className="btn-primary inline-flex">
          <Home className="w-4 h-4" />
          返回首页
        </Link>
      </div>
    </div>
  )
}