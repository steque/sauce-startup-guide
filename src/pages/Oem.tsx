import { useState, useMemo } from 'react'
import { Factory, Shield, FlaskConical, Truck, DollarSign, Clock, Star, AlertTriangle, CheckCircle, Search } from 'lucide-react'

const checklistItems = [
  { id: 'c1', category: '资质审查', label: '食品生产许可证（SC证）是否在有效期内' },
  { id: 'c2', category: '资质审查', label: '许可品种明细是否覆盖你的产品类别' },
  { id: 'c3', category: '资质审查', label: '营业执照经营范围是否包含食品生产' },
  { id: 'c4', category: '资质审查', label: '是否有出口备案（如需要出口）' },
  { id: 'c5', category: '生产环境', label: '车间卫生状况、更衣消毒设施是否到位' },
  { id: 'c6', category: '生产环境', label: '人流物流是否分开、是否有交叉污染风险' },
  { id: 'c7', category: '生产环境', label: '温湿度控制、通风、排水是否合理' },
  { id: 'c8', category: '生产环境', label: '原料仓库、成品仓库管理是否规范' },
  { id: 'c9', category: '品控检测', label: '是否有独立的品控部门和实验室' },
  { id: 'c10', category: '品控检测', label: '原料入厂检验、过程控制、成品出厂检验流程' },
  { id: 'c11', category: '品控检测', label: '是否委托第三方检测、频率如何' },
  { id: 'c12', category: '品控检测', label: '产品追溯体系是否建立（批次管理）' },
  { id: 'c13', category: '生产能力', label: '设备产能是否满足你的订单需求' },
  { id: 'c14', category: '生产能力', label: '最小起订量（MOQ）是否在可接受范围' },
  { id: 'c15', category: '生产能力', label: '是否有备用设备应对设备故障' },
  { id: 'c16', category: '合作条款', label: '配方保密条款是否写入合同' },
  { id: 'c17', category: '合作条款', label: '知识产权（商标、配方）归属是否明确' },
  { id: 'c18', category: '合作条款', label: '交期、付款方式、违约责任是否清晰' },
  { id: 'c19', category: '合作条款', label: '是否有最低采购量或排他条款' },
  { id: 'c20', category: '合作条款', label: '是否已明确备用工厂方案' },
]

interface ScoreItem {
  id: string
  label: string
  weight: number
  score: number
}

const defaultScores: ScoreItem[] = [
  { id: 's1', label: '食品生产许可证', weight: 15, score: 0 },
  { id: 's2', label: '食品安全管理体系', weight: 15, score: 0 },
  { id: 's3', label: '生产设备与产能', weight: 12, score: 0 },
  { id: 's4', label: '研发能力', weight: 10, score: 0 },
  { id: 's5', label: '品控与检测能力', weight: 12, score: 0 },
  { id: 's6', label: '原料供应链', weight: 10, score: 0 },
  { id: 's7', label: '交期可靠性', weight: 8, score: 0 },
  { id: 's8', label: '价格竞争力', weight: 10, score: 0 },
  { id: 's9', label: '配方保密措施', weight: 8, score: 0 },
]

export default function Oem() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())
  const [scores, setScores] = useState<ScoreItem[]>(defaultScores)

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  const totalWeight = useMemo(() => scores.reduce((s, i) => s + i.weight, 0), [scores])
  const totalScore = useMemo(() => {
    return scores.reduce((sum, item) => sum + (item.score / 5) * item.weight, 0)
  }, [scores])
  const scorePercent = totalWeight > 0 ? ((totalScore / totalWeight) * 100).toFixed(1) : '0'

  const updateScore = (id: string, value: number) => {
    setScores(prev => prev.map(s => s.id === id ? { ...s, score: value } : s))
  }
  const updateWeight = (id: string, value: number) => {
    setScores(prev => prev.map(s => s.id === id ? { ...s, weight: value } : s))
  }
  const resetScores = () => setScores(defaultScores.map(s => ({ ...s, score: 0 })))

  const categories = [...new Set(checklistItems.map(i => i.category))]
  const checkedCount = checkedItems.size

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">OEM 代工指南</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            用小白也能听懂的方式，解释OEM代工的所有关键问题。
          </p>
        </div>

        {/* OEM vs ODM vs OBM recap */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">OEM、ODM、OBM 快速回顾</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="card text-center border-t-4 border-t-green-500">
              <h3 className="font-bold text-brown-dark mb-1">OEM</h3>
              <p className="text-xs text-brown/60">你出配方，工厂代工<br />配方和品牌归你</p>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full mt-2 inline-block">推荐起步方式</span>
            </div>
            <div className="card text-center">
              <h3 className="font-bold text-brown-dark mb-1">ODM</h3>
              <p className="text-xs text-brown/60">工厂提供配方<br />你选品贴牌</p>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full mt-2 inline-block">省心方案</span>
            </div>
            <div className="card text-center">
              <h3 className="font-bold text-brown-dark mb-1">OBM</h3>
              <p className="text-xs text-brown/60">自建工厂<br />全链条自控</p>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full mt-2 inline-block">长期目标</span>
            </div>
          </div>
        </section>

        {/* Why OEM first */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">为什么创业初期选择代工？</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: <DollarSign className="w-5 h-5" />, title: '资金门槛低', desc: '不需要投入几百万建厂，用代工费取代建厂成本，验证市场后再决定是否建厂' },
              { icon: <Clock className="w-5 h-5" />, title: '时间更快', desc: '建厂需要6-12个月，代工可能2-3个月就能出第一批产品' },
              { icon: <Shield className="w-5 h-5" />, title: '风险更小', desc: '如果产品卖得不好，最多损失代工费和包材费，不会背上工厂的固定成本' },
              { icon: <FlaskConical className="w-5 h-5" />, title: '借力专业', desc: '利用工厂已有的设备、人员和SC证，不需要自己组建全套生产团队' },
            ].map((item, i) => (
              <div key={i} className="card flex items-start gap-3">
                <div className="w-10 h-10 bg-sauce-100 rounded-xl flex items-center justify-center text-tomato flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-brown-dark text-sm">{item.title}</h3>
                  <p className="text-xs text-brown/60 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to find */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">如何寻找代工厂？</h2>
          <div className="prose-content">
            <ol className="list-decimal pl-5 space-y-3 text-brown/70">
              <li><strong>行业展会：</strong>参加食品行业展会（如FIC中国国际食品添加剂和配料展、糖酒会），直接与工厂对接。</li>
              <li><strong>产业带考察：</strong>调味品产业集中的地区如四川、广东、山东、河南等，实地走访。</li>
              <li><strong>行业协会：</strong>联系当地食品行业协会获取会员名录。</li>
              <li><strong>线上平台：</strong>1688、食品伙伴网等平台搜索复合调味料OEM工厂。</li>
              <li><strong>同行推荐：</strong>通过行业人脉获取可靠的代工厂推荐。</li>
            </ol>
            <div className="card bg-sauce-50 border-sauce-200 mt-4">
              <p className="text-sm text-brown-dark flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-tomato flex-shrink-0 mt-0.5" />
                <span><strong>必须实地核验：</strong>不能只看工厂网站、宣传资料或线上评价。必须亲自去工厂看生产环境、设备、品控流程和原料管理。</span>
              </p>
            </div>
          </div>
        </section>

        {/* Checklist */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">
            OEM工厂考察清单
            <span className="text-sm font-normal text-brown/50 ml-2">({checkedCount}/{checklistItems.length} 已检查)</span>
          </h2>
          <div className="card">
            {categories.map(cat => (
              <div key={cat} className="mb-4 last:mb-0">
                <h3 className="font-semibold text-brown-dark text-sm mb-2 bg-sauce-50 px-3 py-1.5 rounded-lg">{cat}</h3>
                <div className="space-y-1.5">
                  {checklistItems.filter(i => i.category === cat).map(item => (
                    <label key={item.id} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-brown/[0.02] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checkedItems.has(item.id)}
                        onChange={() => toggleCheck(item.id)}
                        className="checklist-input mt-0.5"
                      />
                      <span className={`text-sm ${checkedItems.has(item.id) ? 'text-green-700 line-through decoration-green-400/50' : 'text-brown/70'}`}>
                        {item.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Score Calculator */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">OEM 供应商评分工具</h2>
          <p className="text-brown/60 text-sm mb-4">对每个维度打分（1-5分），权重可自定义。用于多个工厂横向对比。</p>

          <div className="card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brown/10">
                    <th className="text-left py-2 px-2 font-semibold text-brown-dark">评分维度</th>
                    <th className="text-center py-2 px-2 font-semibold text-brown-dark w-16">权重</th>
                    <th className="text-center py-2 px-2 font-semibold text-brown-dark w-40">评分</th>
                    <th className="text-right py-2 px-2 font-semibold text-brown-dark w-20">得分</th>
                  </tr>
                </thead>
                <tbody>
                  {scores.map(item => (
                    <tr key={item.id} className="border-b border-brown/5">
                      <td className="py-2 px-2 text-brown/70">{item.label}</td>
                      <td className="py-2 px-2 text-center">
                        <input
                          type="number"
                          min={1}
                          max={30}
                          value={item.weight}
                          onChange={e => updateWeight(item.id, Math.max(1, Math.min(30, Number(e.target.value) || 0)))}
                          className="w-14 text-center border border-brown/20 rounded-lg py-1 text-sm"
                        />
                      </td>
                      <td className="py-2 px-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button
                              key={star}
                              onClick={() => updateScore(item.id, star)}
                              className={`text-lg transition-colors ${star <= item.score ? 'text-yellow-500' : 'text-brown/20 hover:text-yellow-300'}`}
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="py-2 px-2 text-right font-semibold text-brown-dark">
                        {((item.score / 5) * item.weight).toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="font-bold">
                    <td className="py-3 px-2 text-brown-dark">合计</td>
                    <td className="py-3 px-2 text-center text-brown-dark">{totalWeight}</td>
                    <td className="py-3 px-2"></td>
                    <td className="py-3 px-2 text-right text-tomato text-lg">{totalScore.toFixed(1)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Score Result */}
            <div className="mt-6 pt-4 border-t border-brown/10">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <span className="text-sm text-brown/60">综合评分：</span>
                  <span className="text-2xl font-bold text-tomato">{scorePercent}%</span>
                  <span className="text-sm text-brown/50 ml-2">({totalScore.toFixed(1)}/{totalWeight})</span>
                </div>
                <div className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                  Number(scorePercent) >= 80 ? 'bg-green-100 text-green-700' :
                  Number(scorePercent) >= 60 ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {Number(scorePercent) >= 80 ? '🟢 推荐合作' :
                   Number(scorePercent) >= 60 ? '🟡 可考虑，需改进' :
                   '🔴 高风险，建议暂缓'}
                </div>
                <button onClick={resetScores} className="text-sm text-tomato hover:underline">
                  重置评分
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Contract Protection */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">如何保护自有配方和商标？</h2>
          <div className="space-y-3">
            {[
              { icon: '📝', title: '签署保密协议（NDA）', desc: '在与工厂接触初期就签署保密协议，明确配方属于商业秘密。' },
              { icon: '📋', title: '合同中明确知识产权归属', desc: '代工合同中写明：配方、品牌、包装设计等知识产权全部归委托方所有。' },
              { icon: '🔑', title: '关键原料分开管理', desc: '可以考虑将核心香精、调味基料等关键原料由自己采购后提供给工厂。' },
              { icon: '🏭', title: '设置备用工厂', desc: '不要只依赖一家工厂。至少储备1家备选工厂，降低断供风险。' },
              { icon: '®️', title: '提前注册商标', desc: '在找工厂之前就申请商标注册。商标权是法律保护的最有力工具。' },
            ].map((item, i) => (
              <div key={i} className="card flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-brown-dark text-sm">{item.title}</h3>
                  <p className="text-xs text-brown/60 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="card bg-sauce-50 border-sauce-200 mt-8">
          <p className="text-sm text-brown-dark text-center">
            <strong>重要提醒：</strong>代工合同涉及法律问题，建议委托具有食品行业经验的专业律师审核。
            本页面内容仅为学习参考，不构成法律建议。
          </p>
        </div>
      </div>
    </div>
  )
}