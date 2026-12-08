import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Calculator, Factory, Shield, Lightbulb, TrendingUp, Users, AlertTriangle, CheckCircle } from 'lucide-react'
import StatCard from '../components/StatCard'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #D64045 0%, transparent 50%), radial-gradient(circle at 80% 50%, #F97316 0%, transparent 50%)'
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-brown/70 mb-6 shadow-sm">
                <span className="w-2 h-2 bg-tomato rounded-full animate-pulse" />
                食品创业知识平台
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brown-dark leading-tight text-balance mb-6">
                想做酱料生意？<br />
                <span className="text-tomato">从这里开始。</span>
              </h1>
              <p className="text-lg md:text-xl text-brown/70 leading-relaxed mb-8 max-w-lg">
                不懂食品生产，也可以先从一个好产品、一家靠谱的代工厂开始。
              </p>
              <div className="flex flex-col sm:flex-row gap-3 items-end sm:items-start">
                <Link to="/guide" className="btn-primary text-base px-8 py-4">
                  <BookOpen className="w-5 h-5" />
                  开始创业学习
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/budget" className="btn-secondary text-base px-8 py-4">
                  <Calculator className="w-5 h-5" />
                  测算创业预算
                </Link>
              </div>
              <p className="text-xs text-brown/40 mt-4">免费 · 无需注册 · 所有数据均为规划假设</p>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <div className="relative">
                <div className="aspect-[4/3] bg-gradient-to-br from-sauce-100 via-sauce-200 to-sauce-300 rounded-3xl flex items-center justify-center overflow-hidden shadow-2xl shadow-brown/10">
                  <div className="text-center p-8">
                    <div className="text-7xl mb-4">🫙</div>
                    <p className="text-brown-dark/60 font-medium text-lg">酱料创业 · 从零开始</p>
                    <p className="text-brown/40 text-sm mt-2">Sauce Startup Guide</p>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-tomato/10 rounded-3xl -z-10" />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-chili/10 rounded-3xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <StatCard icon={<TrendingUp className="w-6 h-6" />} value="3,000亿+" label="复合调味料市场规模" note="行业研究估算，非精确统计" />
            <StatCard icon={<Factory className="w-6 h-6" />} value="3种" label="起步方式" note="OEM/ODM/自建工厂" />
            <StatCard icon={<Lightbulb className="w-6 h-6" />} value="8步" label="完整创业路线" note="从想法到品牌" />
            <StatCard icon={<Shield className="w-6 h-6" />} value="300-500万" label="建议启动资金" note="规划参考，非实际报价" />
          </div>
        </div>
      </section>

      {/* Section: What is */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">复合调味酱是什么？</h2>
            <p className="section-subtitle mx-auto">
              简单说，就是把多种调味料按配方混合在一起，消费者打开就能用。
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="card-hover text-center">
              <div className="text-4xl mb-3">🍖</div>
              <h3 className="font-bold text-brown-dark mb-2">烧烤酱</h3>
              <p className="text-sm text-brown/70">烤肉、烤串直接刷，省去自己调味的麻烦</p>
            </div>
            <div className="card-hover text-center">
              <div className="text-4xl mb-3">🍛</div>
              <h3 className="font-bold text-brown-dark mb-2">咖喱酱</h3>
              <p className="text-sm text-brown/70">加热即食，家庭快手菜的好帮手</p>
            </div>
            <div className="card-hover text-center">
              <div className="text-4xl mb-3">🍝</div>
              <h3 className="font-bold text-brown-dark mb-2">拌饭酱</h3>
              <p className="text-sm text-brown/70">一勺拌饭，年轻人餐桌上的常备品</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/guide" className="btn-outline">
              了解更多 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Three ways */}
      <section className="py-12 md:py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">三种起步方式</h2>
            <p className="section-subtitle mx-auto">根据自己的资金、经验和目标，选择最适合的路径。</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="card-hover border-t-4 border-t-green-500">
              <div className="text-3xl mb-3">🏭</div>
              <h3 className="text-lg font-bold text-brown-dark mb-2">OEM 代工</h3>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">推荐首选</span>
              <p className="text-sm text-brown/70 mt-3 leading-relaxed">
                你出配方和品牌，工厂负责生产。最低风险，适合验证市场。
              </p>
            </div>
            <div className="card-hover border-t-4 border-t-blue-500">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="text-lg font-bold text-brown-dark mb-2">ODM 合作</h3>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">省心方案</span>
              <p className="text-sm text-brown/70 mt-3 leading-relaxed">
                工厂提供成熟配方，你选品和贴牌。更快上市，但产品差异化有限。
              </p>
            </div>
            <div className="card-hover border-t-4 border-t-orange-500">
              <div className="text-3xl mb-3">🏗️</div>
              <h3 className="text-lg font-bold text-brown-dark mb-2">自建工厂</h3>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">后期选项</span>
              <p className="text-sm text-brown/70 mt-3 leading-relaxed">
                完全掌控生产和品质。但投入大，建议先通过OEM验证市场后再考虑。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Roadmap Preview */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">从想法到品牌</h2>
            <p className="section-subtitle mx-auto">8个阶段，帮你一步步走好酱料创业路。</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {[
                { step: '1', title: '市场调研', desc: '了解消费者需求，分析竞品' },
                { step: '2', title: '品牌定位', desc: '确定产品方向、目标人群和差异化' },
                { step: '3', title: '寻找工厂', desc: '筛选OEM/ODM合作工厂' },
                { step: '4', title: '打样试吃', desc: '产品研发、样品测试和检测' },
                { step: '5', title: '小批量试销', desc: '线上或线下渠道小范围验证' },
                { step: '6', title: '渠道验证', desc: '收集复购数据，优化产品和渠道' },
                { step: '7', title: '评估自建', desc: '判断是否需要自建工厂' },
                { step: '8', title: '体系搭建', desc: '建立生产、质量和供应链体系' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 card-hover">
                  <div className="flex-shrink-0 w-10 h-10 bg-tomato text-white rounded-xl flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-brown-dark">{item.title}</h3>
                    <p className="text-sm text-brown/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/roadmap" className="btn-primary">
              查看完整路线 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Budget Overview */}
      <section className="py-12 md:py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">300万—500万元预算概览</h2>
            <p className="section-subtitle mx-auto">以下为创业规划假设，不代表实际报价或行业均价。</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { label: 'OEM研发及试产', value: '35万', pct: '8%' },
              { label: '品牌和包装', value: '35万', pct: '8%' },
              { label: '厂房租赁及装修', value: '55万', pct: '13%' },
              { label: '设备采购', value: '120万', pct: '29%' },
              { label: '实验室及许可', value: '18万', pct: '4%' },
              { label: '原料及包材', value: '35万', pct: '8%' },
              { label: '营运资金', value: '90万', pct: '22%' },
              { label: '应急资金', value: '32万', pct: '8%' },
            ].map((item, i) => (
              <div key={i} className="card text-center">
                <div className="text-2xl font-bold text-tomato">{item.value}</div>
                <div className="text-sm text-brown/70 mt-1">{item.label}</div>
                <div className="text-xs text-brown/40 mt-1">约 {item.pct}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 space-x-3">
            <Link to="/budget" className="btn-primary">
              <Calculator className="w-4 h-4" />
              交互式计算器
            </Link>
            <Link to="/calculator" className="btn-secondary">
              单瓶成本计算
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Cases Preview */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">学习成功品牌的经验</h2>
            <p className="section-subtitle mx-auto">研究国内外品牌案例，但记住：成功不能简单复制。</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {['加点滋味', '小熊驾到', '吉得利', '川娃子', '天味食品', 'TABASCO', '李锦记', 'Huy Fong'].map((name, i) => (
              <div key={i} className="card-hover text-center py-6">
                <div className="text-3xl mb-2">{['🍲','🍗','🧂','🌶️','🫕','🌶️','🥡','🍜'][i]}</div>
                <h3 className="font-bold text-brown-dark text-sm">{name}</h3>
                <p className="text-xs text-brown/50 mt-1">案例研究</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/cases" className="btn-outline">
              查看全部案例 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section: Pitfalls */}
      <section className="py-12 md:py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">新手最容易踩的坑</h2>
            <p className="section-subtitle mx-auto">了解这些常见问题，少走弯路。</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              { icon: '💰', title: '资金准备不足', desc: '低估了从研发到上市的周期和费用，中途资金断裂。' },
              { icon: '🎯', title: '产品定位不清', desc: '没想清楚卖什么、卖给谁，导致产品没有竞争力。' },
              { icon: '🏭', title: '过早建厂', desc: '没有验证市场就投入重资产建厂，背上沉重负担。' },
              { icon: '📋', title: '忽视食品安全', desc: '对生产许可、标签合规、检测验证重视不够。' },
              { icon: '🔬', title: '跳过试销阶段', desc: '产品没经过市场验证就大批量生产和铺货。' },
              { icon: '🤝', title: '合同保护不足', desc: '与代工厂合作时未充分保护配方产权和商标。' },
            ].map((item, i) => (
              <div key={i} className="card">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="font-bold text-brown-dark text-sm">{item.title}</h3>
                    <p className="text-xs text-brown/60 mt-1">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: FAQ Preview */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">常见问题</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {[
              { q: '没有食品行业经验可以创业吗？', a: '可以。很多成功的调味酱品牌创始人最初也不是食品行业出身。关键是找到专业的人（研发、品控、工厂）来补足你的短板。但你必须愿意学习食品法规、生产流程和品质管理的基本知识。' },
              { q: '300万够不够？', a: '取决于你的具体模式。如果只是OEM代工+电商渠道，300万元可能是够的起步资金。如果要租厂房、买设备、建团队，建议准备420万—500万元（规划假设）。' },
              { q: '一开始需要建工厂吗？', a: '不需要。强烈建议先通过OEM代工验证产品和市场，等品牌有稳定的销量和利润后，再评估是否需要自建工厂。' },
            ].map((item, i) => (
              <details key={i} className="card group cursor-pointer">
                <summary className="flex items-center justify-between gap-4 list-none">
                  <h3 className="text-sm md:text-base font-semibold text-brown-dark">{item.q}</h3>
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-sauce-100 flex items-center justify-center text-tomato text-xs font-bold group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 pt-3 border-t border-brown/5 text-brown/70 text-sm leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/faq" className="btn-outline">
              查看更多问题 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-tomato to-chili text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">开始规划你的酱料品牌</h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            从行业入门到创业预算，我们帮你把每一步都想清楚。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/guide" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-tomato font-bold rounded-xl hover:bg-white/90 active:scale-95 transition-all duration-200 shadow-lg">
              <BookOpen className="w-5 h-5" />
              开始创业学习
            </Link>
            <Link to="/roadmap" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 active:scale-95 transition-all duration-200 border border-white/30">
              查看创业路线
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}