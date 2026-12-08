import { useState, useMemo } from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Calculator, RefreshCw, AlertTriangle } from 'lucide-react'

interface BudgetItem {
  id: string
  label: string
  value: number
  color: string
}

const defaultItems: BudgetItem[] = [
  { id: 'oem', label: 'OEM研发及试产', value: 35, color: '#D64045' },
  { id: 'brand', label: '品牌和包装', value: 35, color: '#E85D3A' },
  { id: 'rent', label: '厂房租赁及装修', value: 55, color: '#F97316' },
  { id: 'equip', label: '设备采购', value: 120, color: '#FB923C' },
  { id: 'lab', label: '实验室及许可', value: 18, color: '#FDBA74' },
  { id: 'materials', label: '原料及包材', value: 35, color: '#8B6914' },
  { id: 'ops', label: '营运资金', value: 90, color: '#5C3A21' },
  { id: 'reserve', label: '应急资金', value: 32, color: '#3E2512' },
]

const presets = {
  '300': [25, 25, 40, 80, 15, 25, 65, 25],
  '420': [35, 35, 55, 120, 18, 35, 90, 32],
  '500': [40, 45, 70, 140, 22, 45, 100, 38],
}

export default function Budget() {
  const [items, setItems] = useState<BudgetItem[]>(defaultItems)

  const total = useMemo(() => items.reduce((s, i) => s + i.value, 0), [items])

  const updateItem = (id: string, value: number) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, value: Math.max(0, value) } : i))
  }

  const applyPreset = (level: keyof typeof presets) => {
    setItems(items.map((item, idx) => ({ ...item, value: presets[level][idx] })))
  }

  const resetDefault = () => setItems(defaultItems.map(i => ({ ...i })))

  const pieData = useMemo(() => items.map(i => ({ name: i.label, value: i.value, color: i.color })), [items])

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">创业预算</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            交互式创业预算计算器，支持调整各项费用并实时查看占比。
          </p>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-brown-dark mb-1">重要说明</p>
              <p className="text-sm text-brown/70">
                以下所有数字均为<strong>创业规划假设</strong>，不是设备报价、行业均价或盈利保证。
                实际费用因地区、产品类型、工厂规模和具体方案的不同而有很大差异。
                请根据实际情况调整各项目数值。
              </p>
            </div>
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="text-sm font-semibold text-brown-dark">预设档位：</span>
          {(Object.keys(presets) as Array<keyof typeof presets>).map(level => (
            <button
              key={level}
              onClick={() => applyPreset(level)}
              className="px-5 py-2 bg-tomato text-white font-semibold rounded-xl hover:bg-chili active:scale-95 transition-all text-sm"
            >
              {level}万元
            </button>
          ))}
          <button onClick={resetDefault} className="px-4 py-2 btn-outline text-sm flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" />
            恢复默认
          </button>
        </div>

        {/* Total */}
        <div className="card mb-8 text-center">
          <div className="text-sm text-brown/50 mb-1">总投资额</div>
          <div className="text-4xl md:text-5xl font-bold text-tomato">{total}<span className="text-xl text-brown/50"> 万元</span></div>
          {total > 500 && (
            <div className="mt-2 inline-flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              预算超500万元，建议重新评估
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Budget Editor */}
          <div className="card">
            <h3 className="font-bold text-brown-dark mb-4">费用明细（万元）</h3>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-sm font-medium text-brown-dark">{item.label}</label>
                    <span className="text-sm text-brown/50">{((item.value / total) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={item.id === 'equip' ? 300 : 200}
                      value={item.value}
                      onChange={e => updateItem(item.id, Number(e.target.value))}
                      className="flex-1 accent-tomato"
                    />
                    <input
                      type="number"
                      value={item.value}
                      onChange={e => updateItem(item.id, Number(e.target.value) || 0)}
                      className="w-20 text-center border border-brown/20 rounded-lg py-1.5 text-sm font-semibold text-brown-dark"
                    />
                    <span className="text-sm text-brown/50">万</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pie Chart */}
          <div className="card">
            <h3 className="font-bold text-brown-dark mb-4">费用占比</h3>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value}万元`, '金额']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid rgba(92,58,33,0.1)', fontSize: '13px' }}
                />
                <Legend
                  formatter={(value: string) => <span style={{ color: '#5C3A21', fontSize: '12px' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="card mb-8">
          <h3 className="font-bold text-brown-dark mb-4">费用对比</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={items} layout="vertical" margin={{ left: 90, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(92,58,33,0.08)" />
              <XAxis type="number" unit="万" tick={{ fontSize: 12, fill: '#5C3A21' }} />
              <YAxis type="category" dataKey="label" tick={{ fontSize: 12, fill: '#5C3A21' }} width={85} />
              <Tooltip
                formatter={(value: number) => [`${value}万元`, '金额']}
                contentStyle={{ borderRadius: '12px', border: '1px solid rgba(92,58,33,0.1)', fontSize: '13px' }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {items.map((item, idx) => (
                  <Cell key={idx} fill={item.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary */}
        <div className="card bg-sauce-50 border-sauce-200">
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-sm text-brown/50">总投资额</div>
              <div className="text-2xl font-bold text-tomato">{total}万</div>
            </div>
            <div>
              <div className="text-sm text-brown/50">设备+厂房占比</div>
              <div className="text-2xl font-bold text-brown-dark">
                {((items.find(i => i.id === 'equip')!.value + items.find(i => i.id === 'rent')!.value) / total * 100).toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-sm text-brown/50">应急资金</div>
              <div className="text-2xl font-bold text-brown-dark">{items.find(i => i.id === 'reserve')!.value}万</div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-brown/40">
            以上数据为创业规划假设，不代表市场实际价格或报价。请根据实际询价结果调整。
          </p>
        </div>
      </div>
    </div>
  )
}