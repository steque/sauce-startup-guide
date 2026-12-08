import { useState, useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { AlertTriangle, HelpCircle } from 'lucide-react'

interface CostInputs {
  rawMaterial: number    // 原料成本 元/瓶
  packaging: number      // 包装成本 元/瓶
  processing: number     // 加工成本 元/瓶
  testing: number        // 检测损耗 元/瓶
  logistics: number      // 物流成本 元/瓶
  platformFee: number    // 平台扣点 %
  promotion: number      // 推广费用 元/瓶
  returnRate: number     // 退货率 %
  sellingPrice: number   // 实际成交价 元/瓶
  referencePrice: number // 参考零售价 元/瓶
}

const defaults: CostInputs = {
  rawMaterial: 3.5,
  packaging: 2.0,
  processing: 1.5,
  testing: 0.3,
  logistics: 1.2,
  platformFee: 15,
  promotion: 3.0,
  returnRate: 3,
  sellingPrice: 15.9,
  referencePrice: 19.9,
}

export default function Calculator() {
  const [inputs, setInputs] = useState<CostInputs>(defaults)

  const update = (key: keyof CostInputs, value: number) => {
    setInputs(prev => ({ ...prev, [key]: value }))
  }

  const results = useMemo(() => {
    const productionCost = inputs.rawMaterial + inputs.packaging + inputs.processing + inputs.testing
    const channelCost = inputs.logistics + (inputs.sellingPrice * inputs.platformFee / 100) + inputs.promotion + (productionCost * inputs.returnRate / 100)
    const totalCost = productionCost + channelCost
    const margin = inputs.sellingPrice - totalCost
    const marginRate = (margin / inputs.sellingPrice * 100).toFixed(1)

    // Break-even (assuming fixed costs, but here we focus on contribution margin)
    const breakEvenUnits = margin > 0 ? Math.ceil(500000 / margin) : Infinity // 假设固定费用50万
    const breakEvenRevenue = breakEvenUnits === Infinity ? Infinity : breakEvenUnits * inputs.sellingPrice

    return {
      productionCost: productionCost.toFixed(2),
      channelCost: channelCost.toFixed(2),
      totalCost: totalCost.toFixed(2),
      margin: margin.toFixed(2),
      marginRate,
      breakEvenUnits: breakEvenUnits === Infinity ? '无法计算（毛利为负）' : breakEvenUnits.toLocaleString(),
      breakEvenRevenue: breakEvenRevenue === Infinity ? '无法计算' : (breakEvenRevenue / 10000).toFixed(1) + '万元',
    }
  }, [inputs])

  const pieData = [
    { name: '原料', value: inputs.rawMaterial, color: '#D64045' },
    { name: '包装', value: inputs.packaging, color: '#E85D3A' },
    { name: '加工', value: inputs.processing, color: '#F97316' },
    { name: '检测损耗', value: inputs.testing, color: '#FB923C' },
    { name: '物流', value: inputs.logistics, color: '#8B6914' },
    { name: '平台扣点', value: inputs.sellingPrice * inputs.platformFee / 100, color: '#5C3A21' },
    { name: '推广', value: inputs.promotion, color: '#3E2512' },
  ]

  const reset = () => setInputs({ ...defaults })

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">产品成本计算器</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            交互式单瓶酱料成本计算器，了解每瓶酱料的成本构成和盈亏平衡点。
          </p>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
            <p className="text-sm text-brown/70">
              <strong>重要：</strong>所有默认数字均为<strong>示例假设</strong>，不代表真实供应商报价或市场利润。
              请根据实际询价结果调整各参数。
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Inputs */}
          <div className="card">
            <h3 className="font-bold text-brown-dark mb-4">成本参数设置</h3>

            <div className="space-y-3">
              <div className="bg-sauce-50 rounded-xl p-3 mb-3">
                <span className="text-xs font-semibold text-brown-dark">产品规格：200g 复合调味酱</span>
              </div>

              {/* Production costs */}
              <h4 className="text-sm font-semibold text-brown-dark pt-2 border-t border-brown/5">生产成本（元/瓶）</h4>
              {[
                { key: 'rawMaterial' as const, label: '原料成本', desc: '每瓶使用的原料费用' },
                { key: 'packaging' as const, label: '包装成本', desc: '瓶、盖、标签、外盒' },
                { key: 'processing' as const, label: '加工成本', desc: 'OEM代工费（含水电人工）' },
                { key: 'testing' as const, label: '检测损耗', desc: '第三方检测费+生产损耗分摊' },
              ].map(item => (
                <div key={item.key}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-brown/70 flex items-center gap-1">
                      {item.label}
                      <span className="text-brown/30" title={item.desc}>ⓘ</span>
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={item.key === 'rawMaterial' ? 15 : item.key === 'packaging' ? 10 : 8}
                      step={0.1}
                      value={inputs[item.key]}
                      onChange={e => update(item.key, Number(e.target.value))}
                      className="flex-1 accent-tomato"
                    />
                    <input
                      type="number"
                      step={0.1}
                      value={inputs[item.key]}
                      onChange={e => update(item.key, Number(e.target.value) || 0)}
                      className="w-18 text-center border border-brown/20 rounded-lg py-1 text-sm font-semibold"
                    />
                    <span className="text-xs text-brown/50">元</span>
                  </div>
                </div>
              ))}

              {/* Channel costs */}
              <h4 className="text-sm font-semibold text-brown-dark pt-2 border-t border-brown/5">渠道费用</h4>
              {[
                { key: 'logistics' as const, label: '物流成本', unit: '元/瓶' },
                { key: 'platformFee' as const, label: '平台扣点', unit: '%' },
                { key: 'promotion' as const, label: '推广费用', unit: '元/瓶' },
                { key: 'returnRate' as const, label: '退货率', unit: '%' },
              ].map(item => (
                <div key={item.key}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-brown/70">{item.label}</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={item.key === 'platformFee' ? 30 : item.key === 'returnRate' ? 15 : 10}
                      step={item.key === 'platformFee' || item.key === 'returnRate' ? 0.5 : 0.1}
                      value={inputs[item.key]}
                      onChange={e => update(item.key, Number(e.target.value))}
                      className="flex-1 accent-tomato"
                    />
                    <input
                      type="number"
                      step={item.key === 'platformFee' || item.key === 'returnRate' ? 0.5 : 0.1}
                      value={inputs[item.key]}
                      onChange={e => update(item.key, Number(e.target.value) || 0)}
                      className="w-18 text-center border border-brown/20 rounded-lg py-1 text-sm font-semibold"
                    />
                    <span className="text-xs text-brown/50">{item.unit}</span>
                  </div>
                </div>
              ))}

              {/* Price */}
              <h4 className="text-sm font-semibold text-brown-dark pt-2 border-t border-brown/5">售价</h4>
              {[
                { key: 'referencePrice' as const, label: '参考零售价' },
                { key: 'sellingPrice' as const, label: '实际成交价' },
              ].map(item => (
                <div key={item.key}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-brown/70">{item.label}</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={5}
                      max={50}
                      step={0.1}
                      value={inputs[item.key]}
                      onChange={e => update(item.key, Number(e.target.value))}
                      className="flex-1 accent-tomato"
                    />
                    <input
                      type="number"
                      step={0.1}
                      value={inputs[item.key]}
                      onChange={e => update(item.key, Number(e.target.value) || 0)}
                      className="w-18 text-center border border-brown/20 rounded-lg py-1 text-sm font-semibold"
                    />
                    <span className="text-xs text-brown/50">元</span>
                  </div>
                </div>
              ))}

              <button onClick={reset} className="btn-outline w-full text-sm mt-4">
                恢复默认值
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Metrics */}
            <div className="card">
              <h3 className="font-bold text-brown-dark mb-4">计算结果</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-sauce-50 rounded-xl p-3 text-center">
                  <div className="text-xs text-brown/50">单瓶生产成本</div>
                  <div className="text-xl font-bold text-brown-dark">{results.productionCost}元</div>
                </div>
                <div className="bg-sauce-50 rounded-xl p-3 text-center">
                  <div className="text-xs text-brown/50">单瓶渠道费用</div>
                  <div className="text-xl font-bold text-brown-dark">{results.channelCost}元</div>
                </div>
                <div className="bg-sauce-50 rounded-xl p-3 text-center">
                  <div className="text-xs text-brown/50">单瓶总成本</div>
                  <div className="text-xl font-bold text-tomato">{results.totalCost}元</div>
                </div>
                <div className="bg-sauce-50 rounded-xl p-3 text-center">
                  <div className="text-xs text-brown/50">单瓶贡献毛利</div>
                  <div className={`text-xl font-bold ${Number(results.margin) >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {results.margin}元
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-sauce-50 rounded-xl">
                <div className="text-xs text-brown/50 mb-1">贡献毛利率</div>
                <div className={`text-2xl font-bold ${Number(results.marginRate) >= 20 ? 'text-green-600' : Number(results.marginRate) >= 0 ? 'text-yellow-600' : 'text-red-500'}`}>
                  {results.marginRate}%
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="border border-brown/10 rounded-xl p-3 text-center">
                  <div className="text-xs text-brown/50">盈亏平衡销量 <span className="text-brown/30" title="假设固定费用50万元">ⓘ</span></div>
                  <div className="text-lg font-bold text-brown-dark">{results.breakEvenUnits} 瓶</div>
                </div>
                <div className="border border-brown/10 rounded-xl p-3 text-center">
                  <div className="text-xs text-brown/50">盈亏平衡营业额</div>
                  <div className="text-lg font-bold text-brown-dark">{results.breakEvenRevenue}</div>
                </div>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="card">
              <h3 className="font-bold text-brown-dark mb-4">成本构成</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData.filter(d => d.value > 0)}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={90}
                    paddingAngle={1}
                    dataKey="value"
                  >
                    {pieData.filter(d => d.value > 0).map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value.toFixed(2)}元`, '']}
                    contentStyle={{ borderRadius: '12px', border: '1px solid rgba(92,58,33,0.1)', fontSize: '12px' }}
                  />
                  <Legend
                    formatter={(value: string) => <span style={{ color: '#5C3A21', fontSize: '11px' }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Formula */}
            <div className="card bg-sauce-50 border-sauce-200">
              <h3 className="font-bold text-brown-dark mb-2 text-sm">计算公式</h3>
              <ul className="text-xs text-brown/60 space-y-1">
                <li>生产成本 = 原料 + 包装 + 加工 + 检测损耗</li>
                <li>渠道费用 = 物流 + 平台扣点(成交价×扣点率) + 推广 + 退货损失(生产成本×退货率)</li>
                <li>贡献毛利 = 成交价 − 总成本</li>
                <li>贡献毛利率 = 贡献毛利 ÷ 成交价 × 100%</li>
                <li>盈亏平衡销量 = 固定费用 ÷ 贡献毛利（假设固定费用50万元）</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-brown/40">
            以上计算仅用于学习参考。实际成本需根据供应商报价、渠道费用明细和企业实际费用精确计算。
          </p>
        </div>
      </div>
    </div>
  )
}