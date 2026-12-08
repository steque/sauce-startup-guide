import { CheckCircle, Clock, DollarSign, AlertTriangle } from 'lucide-react'

const stages = [
  {
    step: '1',
    title: '市场调研与用户访谈',
    time: '1-3个月（规划参考）',
    cost: '5-10万元',
    tasks: ['确定目标消费人群', '分析竞品产品、价格、渠道', '用户访谈（至少30-50人）', '整理市场机会和风险'],
    done: '有明确的目标人群画像和产品方向',
    mistake: '只做桌面研究、不去和真实消费者交流',
  },
  {
    step: '2',
    title: '确定产品和品牌定位',
    time: '1-2个月',
    cost: '5-15万元',
    tasks: ['确定3-4个首批SKU方向', '品牌命名、Logo设计、VI系统', '包装设计（瓶型、标签、外盒）', '商标注册申请'],
    done: '品牌命名已注册或通过预审，包装设计方案完成',
    mistake: '品牌名和商标未提前检索就投入设计费用',
  },
  {
    step: '3',
    title: '寻找OEM/ODM工厂',
    time: '1-3个月',
    cost: '3-8万元（差旅+样品费）',
    tasks: ['筛选5-10家候选工厂', '实地考察工厂', '审核SC证、生产环境、品控能力', '索取样品和报价'],
    done: '确定1-2家候选工厂（含备选）',
    mistake: '只看工厂网站和宣传资料，不去实地考察',
  },
  {
    step: '4',
    title: '打样、试吃和检测',
    time: '2-4个月',
    cost: '10-20万元',
    tasks: ['与工厂或研发人员确定配方', '多轮打样和调整', '内部试吃和外部盲测', '送第三方检测（微生物、理化指标）', '稳定性测试和加速货架期测试'],
    done: '产品配方确定，第三方检测合格，试吃反馈良好',
    mistake: '一轮打样就觉得OK、跳过盲测和稳定性测试',
  },
  {
    step: '5',
    title: '小批量试销',
    time: '2-4个月',
    cost: '10-20万元',
    tasks: ['首批小批量生产（1000-5000瓶）', '电商平台上线或小范围铺货', '收集消费者评价和复购数据', '根据反馈调整产品和包装'],
    done: '复购率达到预期，消费者评价正面为主',
    mistake: '首批就大量生产、没有试销就直接大规模铺货',
  },
  {
    step: '6',
    title: '复购和渠道验证',
    time: '3-6个月',
    cost: '20-40万元（营销+运营）',
    tasks: ['追踪复购率、退货率、客单价', '优化电商运营和内容营销', '测试不同渠道（社区团购、便利店、直播等）', '建立基础的客户评价体系'],
    done: '至少一个渠道的模型跑通，单位经济为正',
    mistake: '没有验证单位经济模型就大规模投放',
  },
  {
    step: '7',
    title: '评估是否自建工厂',
    time: '1-2个月（评估期）',
    cost: '0-5万元（顾问+调研）',
    tasks: ['分析代工产能是否满足需求', '计算自建工厂的投资回报周期', '评估管理团队是否具备工厂管理能力', '研究自建工厂的选址、许可、设备方案'],
    done: '做出明确的结论：继续代工 or 启动建厂',
    mistake: '销量刚有起色就急于建厂；或者该建的时候不敢建',
  },
  {
    step: '8',
    title: '建立生产、质量和供应链体系',
    time: '6-12个月（建厂）',
    cost: '300-500万元（建厂总投入）',
    tasks: ['选址、租赁/购买厂房', '车间设计、设备采购安装', '申请食品生产许可证', '组建生产、研发、品控、采购团队', '建立供应商管理体系和产品追溯体系'],
    done: '工厂取得SC证，首批自产产品合格下线',
    mistake: '低估办证周期和设备调试时间、人员招聘困难',
  },
]

export default function Roadmap() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">创业路线</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            从想法到品牌再到工厂，完整的8阶段创业路线图。
          </p>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mb-10">
          <p className="text-brown-dark font-semibold">
            <strong>核心建议：</strong>先通过OEM代工验证市场，再考虑自建工厂。不要一开始就重资产建厂。
          </p>
        </div>

        {/* Timeline - vertical for mobile, horizontal indicator */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-sauce-200 hidden md:block" />

          <div className="space-y-8">
            {stages.map((stage, i) => (
              <div key={i} className="relative flex flex-col md:flex-row gap-4 md:gap-8">
                {/* Step number */}
                <div className="flex-shrink-0 flex md:block items-center gap-3">
                  <div className="w-16 h-16 bg-tomato text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg shadow-tomato/20 z-10 flex-shrink-0">
                    {stage.step}
                  </div>
                  <div className="md:hidden font-bold text-brown-dark">{stage.title}</div>
                </div>

                {/* Content */}
                <div className="flex-1 card ml-0 md:ml-0">
                  <h2 className="hidden md:block text-xl font-bold text-brown-dark mb-4">{stage.title}</h2>

                  <div className="grid sm:grid-cols-3 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-sauce-500 flex-shrink-0" />
                      <span className="text-brown/60">{stage.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-sauce-500 flex-shrink-0" />
                      <span className="text-brown/60">{stage.cost}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-brown/60">完成标准</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-semibold text-brown-dark mb-2">需要做什么：</h4>
                      <ul className="space-y-1.5">
                        {stage.tasks.map((t, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-brown/70">
                            <span className="text-tomato mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-tomato" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-brown-dark mb-2">完成标准：</h4>
                      <p className="text-sm text-green-700 bg-green-50 rounded-lg p-3">{stage.done}</p>
                      <h4 className="text-sm font-semibold text-brown-dark mt-3 mb-2">常见错误：</h4>
                      <p className="text-sm text-tomato bg-red-50 rounded-lg p-3 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        {stage.mistake}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mt-10">
          <p className="text-sm text-brown/70 text-center">
            <strong>说明：</strong>以上时间、费用均为规划参考范围，实际执行中会因产品复杂度、
            市场环境、团队经验和监管要求的不同而有较大差异。表中费用不包括人员工资和日常运营费用。
          </p>
        </div>
      </div>
    </div>
  )
}