import { Shield, AlertTriangle, FileCheck, ClipboardList, Search, Truck, RefreshCw } from 'lucide-react'
import SourceCitation from '../components/SourceCitation'

export default function Compliance() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">法规与食品安全</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            用新手能理解的方式，解释食品行业的核心法规和安全要求。
          </p>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mb-10">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-brown-dark mb-1">重要声明</p>
              <p className="text-sm text-brown/70">
                以下内容已于<strong>2024年12月</strong>核实，适用于中国大陆地区。
                法规会更新，请在正式操作前到官方渠道核实最新要求。
                本页面内容仅供学习参考，<strong>不构成法律或合规建议</strong>。
              </p>
            </div>
          </div>
        </div>

        {/* SC License */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">食品生产许可证（SC证）</h2>
          <div className="prose-content">
            <p>
              <strong>食品生产许可证</strong>（编号以SC开头）是中国食品生产企业必须取得的行政许可。
              根据《食品安全法》和《食品生产许可管理办法》，未取得SC证的企业不得从事食品生产活动。
            </p>
            <div className="card bg-sauce-50 border-sauce-200 my-4">
              <h3 className="font-semibold text-brown-dark text-sm mb-2">复合调味料的许可分类</h3>
              <p className="text-sm text-brown/70">
                复合调味酱料通常属于"调味品"类别下的<strong>"半固态（酱）调味料"</strong>或<strong>"液态调味料"</strong>。
                具体分类取决于产品的最终形态（半固态酱状或液态汁状），需由发证部门根据产品工艺确认。
              </p>
            </div>
            <p>
              查看代工厂的SC证时，要特别注意<strong>"许可品种明细"</strong>一栏。
              SC证是按产品类别发放的，一个工厂有SC证不代表可以生产所有食品。必须确认明细中包含你的产品类型。
            </p>
          </div>
        </section>

        {/* Commissioned Production */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">委托生产（OEM）的法律责任</h2>
          <div className="card">
            <p className="text-sm text-brown/70 leading-relaxed">
              根据《食品安全法》及其实施条例，<strong>委托方（品牌方）对食品安全承担主体责任</strong>。
              也就是说，即使产品是代工厂生产的，如果出现食品安全问题，品牌方同样要承担法律责任。
            </p>
            <ul className="text-sm text-brown/70 mt-3 space-y-1.5">
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">▸</span>
                委托方需对受委托方的生产行为进行监督。
              </li>
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">▸</span>
                产品标签上需标注委托方和受委托方的名称、地址和SC证编号。
              </li>
              <li className="flex items-start gap-2">
                <span className="text-tomato mt-1">▸</span>
                委托方应建立食品安全管理制度，不能完全依赖代工厂的品控。
              </li>
            </ul>
          </div>
        </section>

        {/* Label & Nutrition */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">产品标签和营养信息</h2>
          <div className="prose-content">
            <p>
              食品标签必须符合<strong>GB 7718《食品安全国家标准 预包装食品标签通则》</strong>的要求。
              标签内容包括：食品名称、配料表、净含量、生产日期、保质期、贮存条件、SC证编号、委托方和受委托方信息、营养成分表等。
            </p>
            <div className="card bg-red-50 border-red-200 my-4">
              <h3 className="font-semibold text-red-700 text-sm mb-2">⚠ 标签合规警告</h3>
              <ul className="text-sm text-red-700/80 space-y-1.5">
                <li>• 不得将<strong>"零添加"</strong>作为品牌卖点或宣传语。</li>
                <li>• 不得将食品宣传为具有<strong>治疗、减肥或保健功能</strong>。</li>
                <li>• 配料表必须按含量从高到低排列，如实标注。</li>
                <li>• 营养成分表必须经检测或合规计算得出，不能编造。</li>
              </ul>
            </div>
            <div className="card bg-yellow-50 border-yellow-200 my-4">
              <h3 className="font-semibold text-yellow-800 text-sm mb-2">📅 2027年标签新规提示</h3>
              <p className="text-sm text-yellow-800/80">
                GB 7718和GB 28050的修订版预计于<strong>2027年实施</strong>（以最终公告日期为准）。
                新规对数字标签、致敏物质标示等方面有更新要求。请在正式生产前核实最新标准版本，
                确保标签设计符合届时生效的规定。
              </p>
            </div>
          </div>
        </section>

        {/* Food Additives */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">食品添加剂合规使用</h2>
          <div className="prose-content">
            <p>
              食品添加剂的使用必须符合<strong>GB 2760《食品安全国家标准 食品添加剂使用标准》</strong>。
              使用原则：
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-brown/70">
              <li>只能使用GB 2760中列明的添加剂品种。</li>
              <li>不得超范围使用（只能在规定食品类别中使用）。</li>
              <li>不得超限量使用（不能超过规定的最大使用量）。</li>
              <li>复合调味料中使用的添加剂需确认在该食品类别中是否允许使用。</li>
              <li><strong>禁止使用非食用物质（如工业染料等）</strong>——这是食品安全红线。</li>
            </ul>
            <p className="text-sm text-tomato font-semibold mt-3">
              不得建议或使用违法的食品添加剂，不得使用不合规的标签宣传。
            </p>
          </div>
        </section>

        {/* Micro & Shelf Life */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">微生物控制、杀菌和货架期验证</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-brown-dark text-sm mb-2">微生物控制</h3>
              <ul className="text-xs text-brown/70 space-y-1">
                <li>• 控制原料初始微生物水平</li>
                <li>• 生产环境洁净度控制</li>
                <li>• 水分活度/酸度/盐度等栅栏因子</li>
                <li>• 合适的杀菌工艺（巴氏杀菌/高温杀菌等）</li>
                <li>• 包材卫生和密封性</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="font-semibold text-brown-dark text-sm mb-2">货架期验证</h3>
              <ul className="text-xs text-brown/70 space-y-1">
                <li>• 加速货架期测试（ASLT）</li>
                <li>• 常温留样观察（实时测试）</li>
                <li>• 检测微生物、感官、理化变化</li>
                <li>• 考虑不同储存条件下的稳定性</li>
                <li>• 开封后的保质期也需测试验证</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Supplier & Traceability */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">原料供应商审核与产品追溯</h2>
          <div className="space-y-3">
            <div className="card flex items-start gap-3">
              <Search className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-brown-dark text-sm">供应商审核</h3>
                <p className="text-xs text-brown/60 mt-0.5">
                  对所有原料供应商进行资质审核，包括营业执照、SC证、产品检测报告。
                  关键原料（如肉类、乳制品、香辛料）需要更频繁的审核和检测。
                </p>
              </div>
            </div>
            <div className="card flex items-start gap-3">
              <Truck className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-brown-dark text-sm">批次追溯</h3>
                <p className="text-xs text-brown/60 mt-0.5">
                  建立从原料到成品的批次管理制度。每批产品应能追溯到使用的原料批次、
                  生产日期、生产班组、检测记录。这是召回制度的基础。
                </p>
              </div>
            </div>
            <div className="card flex items-start gap-3">
              <RefreshCw className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-brown-dark text-sm">投诉与召回</h3>
                <p className="text-xs text-brown/60 mt-0.5">
                  建立消费者投诉处理机制和产品召回程序。食品安全法要求企业建立召回制度，
                  发现产品存在安全隐患时必须主动召回并报告监管部门。
                </p>
              </div>
            </div>
          </div>
        </section>

        <SourceCitation
          sources={[
            { label: '《中华人民共和国食品安全法》及其实施条例', type: '法律', date: '现行有效' },
            { label: '《食品生产许可管理办法》国家市场监督管理总局', type: '部门规章', date: '2020年修订' },
            { label: 'GB 7718 食品安全国家标准 预包装食品标签通则', type: '国家标准' },
            { label: 'GB 2760 食品安全国家标准 食品添加剂使用标准', type: '国家标准' },
            { label: 'GB 31644-2018 食品安全国家标准 复合调味料', type: '国家标准' },
            { label: '以上法规内容于2024年12月核实，请在实际操作前到国家市场监督管理总局、国家卫健委官方网站核实最新版本', date: '2024年12月' },
          ]}
        />
      </div>
    </div>
  )
}