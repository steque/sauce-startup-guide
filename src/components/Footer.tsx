import { Link } from 'react-router-dom'
import { ChefHat, Github, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-brown-dark text-cream/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-tomato rounded-xl flex items-center justify-center">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">酱创指南</span>
                <span className="text-xs text-cream/50 block -mt-0.5">Sauce Startup Guide</span>
              </div>
            </div>
            <p className="text-sm text-cream/60 leading-relaxed">
              帮助普通人了解复合调味酱料行业，<br />
              从OEM代工起步，建立自有品牌。
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">快速导航</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { path: '/guide', label: '行业入门' },
                { path: '/products', label: '产品选择' },
                { path: '/roadmap', label: '创业路线' },
                { path: '/oem', label: 'OEM指南' },
                { path: '/budget', label: '创业预算' },
                { path: '/calculator', label: '成本计算' },
                { path: '/cases', label: '成功案例' },
                { path: '/faq', label: '常见问题' },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-cream/60 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">说明</h4>
            <p className="text-sm text-cream/60 leading-relaxed mb-4">
              本站内容仅供食品创业学习和初步决策参考，不构成法律、食品安全或财务专业意见。
              所有成本和预算数据均为规划假设，不代表市场实际价格。
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/yuxinrun/sauce-startup-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-cream/60 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-10 pt-6 text-center text-sm text-cream/40">
          <p>&copy; {new Date().getFullYear()} 酱创指南 Sauce Startup Guide. 内容仅供学习参考。</p>
        </div>
      </div>
    </footer>
  )
}