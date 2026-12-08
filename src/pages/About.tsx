import { Link } from 'react-router-dom'
import { BookOpen, Shield, AlertTriangle } from 'lucide-react'

export default function About() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">关于本站</h1>
          <p className="text-lg text-brown/70">
            一个为食品创业新手准备的学习和研究平台。
          </p>
        </div>

        <div className="space-y-8">
          <section className="card">
            <h2 className="text-xl font-bold text-brown-dark mb-3">网站定位</h2>
            <p className="text-brown/70 leading-relaxed">
              酱创指南（Sauce Startup Guide）是一个<strong>食品创业学习和项目研究网站</strong>。
              我们的目标是用简单易懂的中文，帮助普通人了解复合调味酱料行业，
              学习如何从OEM代工起步，逐步建立自有品牌，最终判断是否需要自建工厂。
            </p>
            <p className="text-brown/70 leading-relaxed mt-3">
              网站内容涵盖行业入门、产品选择、创业路线、OEM代工指南、工厂建设、
              预算规划、成本计算、案例研究、法规合规和常见问题等多个方面。
            </p>
          </section>

          <section className="card">
            <h2 className="text-xl font-bold text-brown-dark mb-3">免责声明</h2>
            <div className="space-y-3 text-brown/70 leading-relaxed">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
                <p>本站内容仅供学习参考和初步决策，<strong>不构成法律、食品安全或财务专业意见</strong>。
                在做出实际商业决策前，请咨询具有相关资质的专业人士。</p>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
                <p>所有成本和预算数据均为<strong>规划假设</strong>，不代表设备报价、行业均价或盈利保证。
                实际费用因地区、产品类型、工厂规模和具体方案的不同而有很大差异。</p>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
                <p>案例研究中的企业经营数据来自企业官网、上市公司年报、政府资料和可信媒体报道，
                不代表投资回报承诺。<strong>市场数据不编造，历史报道已标明报道年份。</strong></p>
              </div>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
                <p>法规内容已注明核实日期和适用范围。法规会更新，请在正式操作前到官方渠道核实最新要求。</p>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-xl font-bold text-brown-dark mb-3">内容更新</h2>
            <p className="text-brown/70 leading-relaxed">
              本站主要内容于<strong>2024年12月</strong>编写和核实。
              我们会根据法规更新和市场变化持续改进内容，但不保证所有信息的实时性。
              如果你发现内容有误或需要更新，欢迎通过GitHub提交反馈。
            </p>
          </section>

          <section className="card">
            <h2 className="text-xl font-bold text-brown-dark mb-3">参考原则</h2>
            <ul className="space-y-2 text-brown/70">
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">1.</span>
                <span>优先使用企业官方网站、上市公司年报、政府资料和可信媒体报道作为信息来源。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">2.</span>
                <span>法规内容引用官方来源：国家市场监督管理总局、国家卫生健康委员会、国家标准全文公开系统、地方市场监管部门。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">3.</span>
                <span>市场数据和成本数据标注估算性质，不编造具体数字。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">4.</span>
                <span>案例中的历史报道标明报道年份，不将历史数据当作当前业绩。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">5.</span>
                <span>内容不应暗示创业一定赚钱。</span>
              </li>
            </ul>
          </section>

          <section className="card text-center">
            <h2 className="text-xl font-bold text-brown-dark mb-3">开始学习</h2>
            <p className="text-brown/70 mb-4">不确定从哪里开始？我们建议从行业入门开始。</p>
            <Link to="/guide" className="btn-primary">
              <BookOpen className="w-4 h-4" />
              行业入门
            </Link>
          </section>
        </div>
      </div>
    </div>
  )
}