import { Factory, AlertTriangle, CheckCircle, Warehouse, Beaker, Truck, Users, Zap } from 'lucide-react'

export default function FactoryPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">工厂建设</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            什么时候该建厂？建厂需要什么？这里帮你理清思路。
          </p>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mb-10">
          <p className="text-brown-dark font-semibold text-center">
            <strong>一句话结论：</strong>先通过OEM代工验证产品和市场，等销量稳定、模式跑通后，再评估是否自建工厂。
          </p>
        </div>

        {/* When to build */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">什么时候应该建厂？</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" /> 应该建厂的情况
              </h3>
              <ul className="space-y-2 text-sm text-brown/70">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  代工产能已无法满足订单需求，工厂经常延期交货
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  品牌在市场上已验证成功，有稳定的销量和利润
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  产品配方复杂，代工厂难以按你的品质标准执行
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  代工成本已成为主要支出，自建工厂后单位成本明显降低
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  团队已具备工厂管理能力，能找到合适的厂长和技术人员
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-tomato mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" /> 不应该建厂的情况
              </h3>
              <ul className="space-y-2 text-sm text-brown/70">
                <li className="flex items-start gap-2">
                  <span className="text-tomato mt-1">✗</span>
                  产品还在试销阶段，销量没有稳定验证
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-tomato mt-1">✗</span>
                  资金不够充裕，建厂会占用绝大部分流动资金
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-tomato mt-1">✗</span>
                  团队没有食品生产管理经验
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-tomato mt-1">✗</span>
                  只是因为"别人都有工厂所以我也要有"
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-tomato mt-1">✗</span>
                  代工合作关系良好，品质和交期都有保障
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Rent vs Buy */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">租厂房还是买厂房？</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card border-l-4 border-l-green-500">
              <h3 className="font-bold text-brown-dark mb-2">租赁厂房（推荐起步）</h3>
              <ul className="text-sm text-brown/70 space-y-1.5">
                <li>• 初期投入少，资金压力小</li>
                <li>• 灵活性强，不合适可以退租</li>
                <li>• 需确认厂房是否具备食品生产条件</li>
                <li>• 注意租赁合同中是否允许改造</li>
                <li>• 建议签订长期租约（3-5年）保护投入</li>
              </ul>
            </div>
            <div className="card border-l-4 border-l-orange-500">
              <h3 className="font-bold text-brown-dark mb-2">购买厂房（长期规划）</h3>
              <ul className="text-sm text-brown/70 space-y-1.5">
                <li>• 资产保值，不受租金上涨影响</li>
                <li>• 可按食品生产标准自由改造</li>
                <li>• 资金占用大，影响流动资金</li>
                <li>• 位置固定，业务调整灵活性低</li>
                <li>• 适合已稳定运营3年以上的企业</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Functional areas */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">需要哪些功能区域？</h2>
          <p className="text-brown/60 text-sm mb-4">以下是800-1000㎡级别工厂的示意性功能区域划分（概念示意，非施工设计图）：</p>
          <div className="card overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { name: '原料仓库', area: '约80-100㎡', icon: <Warehouse className="w-5 h-5" />, color: 'bg-blue-50 border-blue-200' },
                { name: '预处理车间', area: '约60-80㎡', icon: <Factory className="w-5 h-5" />, color: 'bg-green-50 border-green-200' },
                { name: '配料/称量间', area: '约30-40㎡', icon: <Factory className="w-5 h-5" />, color: 'bg-yellow-50 border-yellow-200' },
                { name: '加热/搅拌区', area: '约80-100㎡', icon: <Factory className="w-5 h-5" />, color: 'bg-orange-50 border-orange-200' },
                { name: '灌装车间', area: '约60-80㎡', icon: <Factory className="w-5 h-5" />, color: 'bg-purple-50 border-purple-200' },
                { name: '杀菌/处理区', area: '约40-60㎡', icon: <Factory className="w-5 h-5" />, color: 'bg-red-50 border-red-200' },
                { name: '包装车间', area: '约50-70㎡', icon: <Factory className="w-5 h-5" />, color: 'bg-teal-50 border-teal-200' },
                { name: '成品仓库', area: '约80-100㎡', icon: <Warehouse className="w-5 h-5" />, color: 'bg-blue-50 border-blue-200' },
                { name: '实验室', area: '约30-40㎡', icon: <Beaker className="w-5 h-5" />, color: 'bg-indigo-50 border-indigo-200' },
                { name: '包材仓库', area: '约40-50㎡', icon: <Warehouse className="w-5 h-5" />, color: 'bg-pink-50 border-pink-200' },
                { name: '更衣消毒区', area: '约20-30㎡', icon: <Users className="w-5 h-5" />, color: 'bg-gray-50 border-gray-200' },
                { name: '办公/管理区', area: '约60-80㎡', icon: <Users className="w-5 h-5" />, color: 'bg-gray-50 border-gray-200' },
              ].map((area, i) => (
                <div key={i} className={`${area.color} border rounded-xl p-3 text-center`}>
                  <div className="text-brown/50 mb-1 flex justify-center">{area.icon}</div>
                  <p className="text-xs font-semibold text-brown-dark">{area.name}</p>
                  <p className="text-xs text-brown/50">{area.area}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-brown/40 mt-4 text-center">
              * 此为概念示意，实际布局需根据产品工艺、物流动线和当地监管要求由专业设计单位规划。
            </p>
          </div>
        </section>

        {/* Process Flow */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">酱料生产工艺流程（示意）</h2>
          <div className="card">
            <div className="flex flex-wrap items-center gap-2 md:gap-3 justify-center">
              {[
                { name: '原料验收', icon: '📦' },
                { name: '清洗/预处理', icon: '🚿' },
                { name: '配料称量', icon: '⚖️' },
                { name: '加热/搅拌/乳化', icon: '🔥' },
                { name: '灌装', icon: '🫙' },
                { name: '封口', icon: '🔒' },
                { name: '杀菌/处理', icon: '🧪' },
                { name: '检测', icon: '🔬' },
                { name: '包装', icon: '📦' },
                { name: '入库', icon: '🏭' },
              ].map((step, i, arr) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="bg-sauce-50 border border-sauce-200 rounded-xl px-3 py-2 text-center min-w-[80px]">
                    <span className="text-lg block">{step.icon}</span>
                    <span className="text-xs font-medium text-brown-dark">{step.name}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <span className="text-sauce-400 font-bold text-lg">→</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-brown/40 mt-4 text-center">
              以上为示意性工艺流程。具体流程因产品配方、类别和工艺不同而变化，不能作为所有产品的通用工艺参考。
            </p>
          </div>
        </section>

        {/* Equipment */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">需要什么设备？（参考）</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              '配料称量设备（电子秤、台秤）',
              '搅拌锅/夹层锅（蒸汽加热）',
              '乳化机/胶体磨',
              '灌装机（半自动或全自动）',
              '封口机/旋盖机',
              '杀菌设备（巴氏杀菌槽/杀菌釜）',
              '贴标机/喷码机',
              '包装设备（收缩膜机、封箱机）',
              '实验室检测设备（水分、pH、微生物）',
              '不锈钢工作台、货架、周转容器',
              '冷库/冷藏设备（如需）',
              '通风、排烟、排水系统',
            ].map((item, i) => (
              <div key={i} className="card flex items-center gap-2 py-3">
                <span className="w-1.5 h-1.5 rounded-full bg-tomato flex-shrink-0" />
                <span className="text-sm text-brown/70">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">人员配置参考</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { role: '厂长/生产经理', count: '1人', note: '负责工厂全面管理' },
              { role: '研发工程师', count: '1-2人', note: '产品配方研发和工艺优化' },
              { role: '品控主管', count: '1人', note: '质量体系管理和产品检验' },
              { role: '品控员', count: '1-2人', note: '原料检验、过程控制、成品检验' },
              { role: '采购/仓管', count: '1-2人', note: '原料采购和仓储管理' },
              { role: '生产工人', count: '5-10人', note: '配料、灌装、包装等操作' },
              { role: '设备维修', count: '1人（可兼职）', note: '设备日常维护和简单维修' },
              { role: '行政/财务', count: '1-2人', note: '人事、行政、财务' },
            ].map((item, i) => (
              <div key={i} className="card flex items-center justify-between py-3">
                <div>
                  <span className="text-sm font-semibold text-brown-dark">{item.role}</span>
                  <p className="text-xs text-brown/50">{item.note}</p>
                </div>
                <span className="text-sm font-bold text-tomato">{item.count}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Important notes */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">水电气和环保注意事项</h2>
          <div className="space-y-3">
            {[
              { icon: <Zap className="w-5 h-5" />, title: '电力', desc: '确认厂房电力容量是否能满足设备需求。蒸汽加热设备功率较大，可能需要专线供电。' },
              { icon: <Zap className="w-5 h-5" />, title: '蒸汽', desc: '酱料生产通常需要蒸汽加热。需确认是否有集中供蒸汽，或需要自建锅炉（锅炉需单独审批）。' },
              { icon: <Zap className="w-5 h-5" />, title: '水', desc: '生产用水需符合生活饮用水标准。需确认上水压力和排水能力是否满足生产需求。' },
              { icon: <Zap className="w-5 h-5" />, title: '污水处理', desc: '酱料生产废水含油脂和有机物，需要预处理后才能排入市政管网。需建隔油池等设施。' },
              { icon: <Zap className="w-5 h-5" />, title: '消防', desc: '食品工厂需通过消防验收。注意：含油车间有火灾风险，需配备相应消防设施。' },
              { icon: <Zap className="w-5 h-5" />, title: '环保', desc: '需办理环评手续。油烟、噪音、废水、固废均需合规处理。建议在建厂前就咨询当地环保部门。' },
            ].map((item, i) => (
              <div key={i} className="card flex items-start gap-3">
                <div className="w-10 h-10 bg-sauce-100 rounded-xl flex items-center justify-center text-tomato flex-shrink-0">
                  {item.icon}
                </div>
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
            <strong>重要声明：</strong>本页面所有内容（包括区域划分、设备清单、人员配置、面积数据）均为概念示意和学习参考，
            不构成工程设计、施工或设备采购建议。实际建厂必须委托具有食品行业资质的设计院、工程公司和
            食品工艺顾问进行专业规划设计，并取得当地市场监管、环保、消防等部门的审批。
          </p>
        </div>
      </div>
    </div>
  )
}