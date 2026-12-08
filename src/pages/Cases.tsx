import { ExternalLink, AlertTriangle } from 'lucide-react'
import SourceCitation from '../components/SourceCitation'

interface CaseStudy {
  name: string
  emoji: string
  type: string
  origin: string
  core: string
  userNeed: string
  strategy: string
  channel: string
  supply: string
  learn: string
  caution: string
  sources: { label: string; url?: string; date?: string; type?: string }[]
}

const cases: CaseStudy[] = [
  {
    name: '加点滋味',
    emoji: '🍲',
    type: '国内新锐品牌',
    origin: '品牌创立于2020年前后，定位"餐厅级"复合调味料，主打年轻家庭用户。',
    core: '以"一汁成菜"为核心卖点，推出多款复合调味汁，如糖醋汁、鱼香汁、麻婆豆腐调味料等。',
    userNeed: '年轻消费者想在家做出餐厅味道，但缺乏烹饪技巧和时间。产品简化了做菜流程，降低了烹饪门槛。',
    strategy: '差异化定位：不做传统调味品，做"菜品解决方案"。内容营销：通过短视频展示产品使用场景。包装设计年轻化、高颜值。',
    channel: '以线上电商（天猫、抖音）起步，逐步进入线下商超和便利店。',
    supply: '早期以OEM/ODM代工为主，委托有SC证的调味品工厂生产。',
    learn: '精准的差异化定位是品牌突围的关键。"一汁成菜"不是卖调料，是卖做菜的便利。线上内容营销对于触达年轻消费者非常有效。',
    caution: '品牌的成功与团队背景、融资时机、市场环境密切相关。不能简单复制其产品策略和营销方式。融资额和销售额不公开披露的应标注为"未公开"。',
    sources: [
      { label: '企业官方网站及公开媒体报道', date: '2024年12月查阅', type: '公开信息' },
    ],
  },
  {
    name: '小熊驾到',
    emoji: '🍗',
    type: '国内新锐品牌',
    origin: '品牌以细分场景切入复合调味料市场，主打空气炸锅、烤箱等新式烹饪工具的配套调味料。',
    core: '开发适配空气炸锅的腌料、裹粉和调味酱，让消费者一站式解决"用什么调料、怎么用"的问题。',
    userNeed: '空气炸锅用户需要专门的调味料产品，传统腌料不太适配新烹饪方式。',
    strategy: '场景化产品开发，绑定新式厨房电器使用场景。在包装上直接标注"空气炸锅专用"等明确的使用指引。',
    channel: '线上电商为主，与厨房电器品牌合作进行联合推广。',
    supply: '以OEM代工为主。',
    learn: '绑定具体使用场景（如空气炸锅）可以精准触达目标用户，降低消费者的选择成本。产品创新不一定是配方创新，也可以是场景创新。',
    caution: '绑定单一场景有利有弊：市场天花板受限于该场景的用户规模。该品牌的经营数据未公开披露，以上分析基于公开报道。',
    sources: [
      { label: '公开媒体报道及电商平台信息', date: '2024年12月查阅', type: '公开信息' },
    ],
  },
  {
    name: '吉得利',
    emoji: '🧂',
    type: '国内品牌',
    origin: '成立于1999年，从香辛料单一调味品起步，逐步扩展到复合调味料，是国内调味品行业的老牌企业之一。',
    core: '产品线覆盖香辛料、复合调味料、烧烤料等多个品类，走大众消费市场路线。',
    userNeed: '为大众家庭提供品类齐全、品质可靠、价格亲民的调味料产品。',
    strategy: '全品类覆盖策略，从单一调味料到复合调味料全方位布局。线下渠道覆盖广泛，商超和农贸市场均有销售。',
    channel: '以线下渠道为主，覆盖全国多个省市。近年也在加强线上渠道布局。',
    supply: '自有工厂生产，具备完整的生产体系。',
    learn: '在调味品行业，线下渠道的深度和广度是重要的竞争壁垒。全品类策略需要强大的供应链和资金支持。',
    caution: '吉得利的成功建立在20多年的积累之上，其线下渠道网络和品牌认知不是新品牌短期内能复制的。',
    sources: [
      { label: '企业官方网站', date: '2024年12月查阅', type: '企业官网' },
    ],
  },
  {
    name: '川娃子',
    emoji: '🌶️',
    type: '国内品牌',
    origin: '源自四川，以川式复合调味料为核心产品，主打"川味"特色。',
    core: '以四川烧椒酱等产品为代表，将四川地方特色调味料进行标准化、工业化生产，推向全国市场。',
    userNeed: '让全国消费者能方便地吃到正宗的四川风味。标准化生产解决了传统手工制作口味不稳定、难以规模化的问题。',
    strategy: '聚焦"川味"特色，打造差异化。利用电商渠道将地方特色产品销售到全国。产品围绕"辣"这一核心需求做深做透。',
    channel: '线上电商和线下渠道并行。',
    supply: '自有工厂，具备规模化生产能力。',
    learn: '聚焦一个地方菜系或风味特色，可以形成鲜明的品牌辨识度。把地方特色标准化、工业化是一种有效的产品策略。',
    caution: '单一风味定位可能限制用户群和消费频次。企业具体的销售数据和融资情况未公开披露。',
    sources: [
      { label: '公开媒体报道', date: '2024年12月查阅', type: '媒体报道' },
    ],
  },
  {
    name: '天味食品（好人家、大红袍）',
    emoji: '🫕',
    type: '国内上市公司',
    origin: '成立于2007年，2019年在A股上市（股票代码603317）。旗下拥有"好人家""大红袍"等知名品牌，主营火锅底料和川式复合调味料。',
    core: '以火锅底料为核心产品，覆盖火锅底料、中式复合调味料、香肠腊肉调料等多个品类。',
    userNeed: '让家庭用户能在家享受火锅，同时满足中式烹饪的调味需求。',
    strategy: '多品牌策略（好人家定位中高端家庭，大红袍定位大众餐饮）。研发投入持续，建立了多个产品研发中心。',
    channel: '经销商网络覆盖全国，同时大力发展电商渠道。',
    supply: '自建多个生产基地，形成规模化生产能力。作为上市公司，供应链信息在年报中有较详细披露。',
    learn: '规模化生产和多品牌覆盖不同细分市场是成熟企业的有效策略。上市公司的规范治理和信息披露为行业研究提供了可靠的数据来源。',
    caution: '天味食品是经过十几年发展、投入大量资金和资源才达到当前规模。新品牌不应以天味食品的规模和业绩作为自己的目标或预期。',
    sources: [
      { label: '天味食品2023年年度报告（上市公司公开信息）', date: '2024年4月披露', type: '上市公司年报' },
      { label: '天味食品官方网站', date: '2024年12月查阅', type: '企业官网' },
    ],
  },
  {
    name: 'TABASCO / McIlhenny Company',
    emoji: '🌶️',
    type: '海外标杆品牌',
    origin: '1868年诞生于美国路易斯安那州，至今已有150多年历史。由McIlhenny家族经营，是全球最知名的辣椒酱品牌之一。',
    core: '以独特配方和"橡木桶陈酿"工艺著称。核心产品TABASCO原味辣椒酱仅由三种原料制成：辣椒、盐和醋。',
    userNeed: '为全球消费者提供一种独特的、标准化的辣味体验。品牌已成为"辣酱"的代名词之一。',
    strategy: '极致的产品聚焦：150多年只做几款核心产品，不盲目扩张品类。全球化分销网络覆盖195个国家和地区。',
    channel: '全球分销，覆盖零售、餐饮、航空等多个渠道。',
    supply: '自有工厂，原料辣椒在美国路易斯安那州和拉丁美洲多个国家种植。对原料产地和加工工艺有极其严格的控制。',
    learn: '少即是多：聚焦一个核心产品做深做透，建立不可替代的品牌认知。长期主义：150年持续做一件事。',
    caution: 'TABASCO的成功是150年积累的结果，其品牌历史和全球分销网络不可能被新品牌短期复制。',
    sources: [
      { label: 'TABASCO官方网站 (tabasco.com)', date: '2024年12月查阅', type: '企业官网' },
    ],
  },
  {
    name: '李锦记（Lee Kum Kee）',
    emoji: '🥡',
    type: '海外标杆品牌',
    origin: '1888年创始于广东，后发展为国际化调味品集团，总部位于香港。以蚝油起家，逐步扩展至酱油、酱料全品类。',
    core: '蚝油是李锦记的起家产品和标志性产品。目前产品线覆盖酱油、蚝油、调味酱、方便酱料等多个品类。',
    userNeed: '为全球中餐烹饪和亚洲风味料理提供标准化、高品质的调味品。',
    strategy: '全球化布局，在多个国家设有生产基地。产品覆盖从大众到高端的多个价格带。品牌营销强调"家的味道"和中华饮食文化。',
    channel: '全球零售和餐饮渠道，在海外市场中餐调味品品类中占据领先地位。',
    supply: '全球多个生产基地，垂直整合原料供应链。蚝油生产对蚝的产地和品质有严格控制。',
    learn: '从一款核心产品（蚝油）出发，逐步扩展的全品类策略需要数十年时间。全球化布局需要强大的资金、管理和品牌能力。',
    caution: '李锦记是拥有130多年历史的家族企业，其品牌积淀、资金实力和全球网络是新品牌不可比拟的。不应以李锦记作为创业对标。',
    sources: [
      { label: '李锦记官方网站 (lkk.com)', date: '2024年12月查阅', type: '企业官网' },
    ],
  },
  {
    name: 'Huy Fong Foods / Sriracha',
    emoji: '🍜',
    type: '海外标杆品牌',
    origin: '1980年由越南华侨陈德（David Tran）在美国加州创立。以"是拉差辣椒酱"（Sriracha）闻名全球，标志性的绿盖红瓶已成为流行文化符号。',
    core: '聚焦一款产品——是拉差辣椒酱，凭借独特的口感和适中的辣度，成为美国乃至全球最受欢迎的辣酱之一。',
    userNeed: '为消费者提供一种用途广泛、口味独特、价格亲民的辣酱。可以配几乎任何食物：披萨、面条、汤、三明治等。',
    strategy: '极致单品策略：一款产品打天下。不融资、不上市、不做广告，靠口碑和产品质量赢得市场。',
    channel: '从服务洛杉矶本地亚洲餐厅起步，逐步扩展到全美和全球零售渠道。',
    supply: '自有工厂。曾因原料供应问题与辣椒供应商发生纠纷，这也给创业者一个重要提醒：供应链控制的重要性。',
    learn: '一款好产品可以成就一个品牌。口碑是最好的营销。供应链是食品企业的生命线。',
    caution: 'Huy Fong的成功非常特殊，经历了数十年积累。其不依赖融资和广告的模式在现代市场环境中难以复制。公司是非上市公司，财务数据未公开。',
    sources: [
      { label: 'Huy Fong Foods官方网站', date: '2024年12月查阅', type: '企业官网' },
      { label: '公开英文媒体报道', date: '2024年12月查阅', type: '媒体报道' },
    ],
  },
]

export default function Cases() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">成功案例</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            研究国内外品牌的成功经验，但记住：成功不能简单复制。
          </p>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mb-10">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-brown-dark mb-1">研究声明</p>
              <p className="text-sm text-brown/70">
                以下案例基于企业官网、上市公司年报、政府资料和可信媒体报道编写。
                不能编造融资额、销售额、市场排名和企业经营数据。对于历史报道已标明报道年份。
                这些是企业案例研究，<strong>不是投资回报承诺</strong>。
              </p>
            </div>
          </div>
        </div>

        {/* Case cards */}
        <div className="space-y-8">
          {cases.map((c, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 w-full md:w-56 bg-gradient-to-br from-sauce-100 to-sauce-200 rounded-2xl flex flex-col items-center justify-center p-6">
                  <span className="text-5xl mb-3">{c.emoji}</span>
                  <h2 className="text-lg font-bold text-brown-dark text-center">{c.name}</h2>
                  <span className="text-xs bg-white/60 text-brown/70 px-2 py-0.5 rounded-full mt-1">{c.type}</span>
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <span className="text-xs font-semibold text-tomato bg-tomato/10 px-2 py-0.5 rounded-full">品牌起点</span>
                    <p className="text-sm text-brown/70 mt-1">{c.origin}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-tomato bg-tomato/10 px-2 py-0.5 rounded-full">核心产品</span>
                    <p className="text-sm text-brown/70 mt-1">{c.core}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-tomato bg-tomato/10 px-2 py-0.5 rounded-full">用户需求</span>
                    <p className="text-sm text-brown/70 mt-1">{c.userNeed}</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <span className="text-xs font-semibold text-brown-dark">产品策略：</span>
                      <p className="text-xs text-brown/60 mt-0.5">{c.strategy}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-brown-dark">渠道策略：</span>
                      <p className="text-xs text-brown/60 mt-0.5">{c.channel}</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-brown-dark">供应链/工厂：</span>
                    <p className="text-xs text-brown/60 mt-0.5">{c.supply}</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3 pt-2 border-t border-brown/5">
                    <div className="bg-green-50 rounded-xl p-3">
                      <span className="text-xs font-bold text-green-700">可借鉴经验：</span>
                      <p className="text-xs text-green-700/70 mt-1">{c.learn}</p>
                    </div>
                    <div className="bg-red-50 rounded-xl p-3">
                      <span className="text-xs font-bold text-red-600">不能简单复制：</span>
                      <p className="text-xs text-red-600/70 mt-1">{c.caution}</p>
                    </div>
                  </div>
                  <SourceCitation sources={c.sources} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}