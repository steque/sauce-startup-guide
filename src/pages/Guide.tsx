import { BookOpen, ChefHat, ShoppingCart, Truck, Thermometer, FileCheck } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import SourceCitation from '../components/SourceCitation'

export default function Guide() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">行业入门</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            面向零基础读者，用通俗的语言解释复合调味酱料行业的ABC。
          </p>
        </div>

        {/* 一句话结论 */}
        <div className="card bg-sauce-50 border-sauce-200 mb-8">
          <p className="text-brown-dark font-medium">
            <strong>一句话结论：</strong>复合调味酱就是把多种调料按配方混合好、消费者打开就能用的酱料产品。
            创业门槛不在于"会不会做酱"，而在于找到靠谱的工厂、选对产品和了解基本的食品安全要求。
          </p>
        </div>

        {/* 什么是复合调味酱 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">什么是复合调味酱料？</h2>
          <div className="prose-content">
            <p>
              日常生活中，酱油、醋、盐、糖是<strong>单一调味品</strong>——它们每种基本只提供一种味道。
            </p>
            <p>
              <strong>复合调味酱料</strong>则是把两种或更多调味料按照配方混合在一起制成的产品。
              比如烧烤酱里可能有酱油、糖、蒜、香料、番茄酱等多种原料，消费者买回家直接就能用，不需要自己调配。
            </p>
            <p>
              打个比方：单一调味品像<strong>单个乐器</strong>，复合调味酱像<strong>一个乐队</strong>——已经编排好了，
              直接演奏就行。
            </p>
          </div>
        </section>

        {/* 常见产品 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">常见产品类型</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: '烧烤酱', desc: '用于烤肉、烤串的调味酱汁，通常有蒜香、黑椒、蜜汁等口味', emoji: '🍖' },
              { name: '拌饭酱', desc: '直接拌入米饭或面食的酱料，如香菇酱、牛肉酱、辣椒酱', emoji: '🍚' },
              { name: '黑椒汁', desc: '用于牛排、意面等西式料理的黑胡椒风味酱汁', emoji: '🥩' },
              { name: '咖喱酱', desc: '日式、泰式或印度风味的咖喱调味酱，加热即食', emoji: '🍛' },
              { name: '蒜香酱', desc: '以大蒜为主要风味的调味酱，用于海鲜、面包、炒菜等', emoji: '🧄' },
              { name: '糖醋汁', desc: '酸甜口味的调味汁，用于糖醋排骨、咕咾肉等中式菜肴', emoji: '🍖' },
              { name: '火锅底料', desc: '用于火锅汤底的复合调味料，有麻辣、清汤、番茄等多种口味', emoji: '🫕' },
              { name: '凉拌汁', desc: '用于凉菜、沙拉的一汁成菜类调味汁', emoji: '🥗' },
            ].map((item, i) => (
              <div key={i} className="card flex items-start gap-3">
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <h3 className="font-bold text-brown-dark text-sm">{item.name}</h3>
                  <p className="text-xs text-brown/60 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 消费者为什么购买 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">为什么消费者会购买？</h2>
          <div className="prose-content">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>节省时间：</strong>不需要自己买多种调料、看菜谱调配。</li>
              <li><strong>味道稳定：</strong>工厂标准化生产，每次味道一样，不会"翻车"。</li>
              <li><strong>尝新需求：</strong>想尝试不同风味的菜品，但不想买一堆原料。</li>
              <li><strong>厨房小白友好：</strong>不会做饭的人也能用酱料做出像样的菜。</li>
            </ul>
          </div>
        </section>

        {/* B2C vs B2B */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">B2C 和 B2B 的区别</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card border-l-4 border-l-tomato">
              <h3 className="font-bold text-brown-dark mb-2">B2C（卖给消费者）</h3>
              <ul className="text-sm text-brown/70 space-y-1.5">
                <li>• 渠道：电商（淘宝、京东、抖音）、超市、便利店</li>
                <li>• 包装：小规格（100-300g），颜值高</li>
                <li>• 定价：通常15-40元/瓶</li>
                <li>• 营销：需要品牌建设和消费者推广</li>
                <li>• 适合：想建立自有品牌的创业者</li>
              </ul>
            </div>
            <div className="card border-l-4 border-l-chili">
              <h3 className="font-bold text-brown-dark mb-2">B2B（卖给餐厅/企业）</h3>
              <ul className="text-sm text-brown/70 space-y-1.5">
                <li>• 渠道：餐饮供应链、批发市场</li>
                <li>• 包装：大规格（1-20kg），实用为主</li>
                <li>• 定价：按公斤计价，毛利较低但量大</li>
                <li>• 营销：靠关系、品质和价格竞争</li>
                <li>• 适合：有餐饮行业资源的创业者</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 常温 vs 冷藏 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">常温产品和冷藏产品的区别</h2>
          <div className="prose-content">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-brown/10">
                  <th className="text-left py-2 px-3 font-semibold text-brown-dark">对比维度</th>
                  <th className="text-left py-2 px-3 font-semibold text-brown-dark">常温产品</th>
                  <th className="text-left py-2 px-3 font-semibold text-brown-dark">冷藏产品</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-brown/5">
                  <td className="py-2 px-3 font-medium">储存条件</td>
                  <td className="py-2 px-3">室温保存</td>
                  <td className="py-2 px-3">0-4℃冷藏</td>
                </tr>
                <tr className="border-b border-brown/5">
                  <td className="py-2 px-3 font-medium">保质期</td>
                  <td className="py-2 px-3">通常9-18个月</td>
                  <td className="py-2 px-3">通常3-6个月</td>
                </tr>
                <tr className="border-b border-brown/5">
                  <td className="py-2 px-3 font-medium">物流</td>
                  <td className="py-2 px-3">普通物流即可</td>
                  <td className="py-2 px-3">需要冷链运输</td>
                </tr>
                <tr className="border-b border-brown/5">
                  <td className="py-2 px-3 font-medium">成本</td>
                  <td className="py-2 px-3">物流成本低</td>
                  <td className="py-2 px-3">冷链成本高30-50%</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-medium">建议</td>
                  <td className="py-2 px-3 text-tomato font-medium">新手首选</td>
                  <td className="py-2 px-3">有冷链资源后再考虑</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-brown/40 mt-3">* 以上数据为行业一般情况，具体产品因配方和工艺不同会有差异。</p>
          </div>
        </section>

        {/* 食品生产许可证 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">什么是食品生产许可证（SC）？</h2>
          <div className="prose-content">
            <p>
              <strong>食品生产许可证</strong>（编号以SC开头，所以常叫"SC证"）是国家市场监督管理部门颁发给食品生产企业的许可证明。
              只有取得SC证的企业，才能合法生产食品并在市场上销售。
            </p>
            <p>
              通俗理解：SC证就是食品工厂的<strong>"营业执照"</strong>。没有SC证，生产的食品就是"三无产品"。
            </p>
            <p>
              如果你选择OEM代工，代工厂必须有对应产品类别的SC证。你需要查看证书上的<strong>"许可品种明细"</strong>，
              确认是否包含你要生产的具体产品类型（如"半固态复合调味料"）。
            </p>
            <div className="card bg-sauce-50 border-sauce-200 mt-4">
              <p className="text-sm text-brown-dark">
                <strong>注意：</strong>SC证是按产品类别发放的。一个工厂有SC证，不代表它可以生产所有类型的食品。
                你要确认工厂的SC证许可范围是否覆盖你的具体产品。
              </p>
            </div>
          </div>
        </section>

        {/* OEM ODM OBM */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-brown-dark mb-4">什么是OEM、ODM、OBM？</h2>
          <div className="space-y-4">
            <div className="card">
              <h3 className="font-bold text-brown-dark mb-1">OEM（Original Equipment Manufacturing）——原始设备制造</h3>
              <p className="text-sm text-brown/70">
                <strong>通俗理解：你出配方，工厂代你生产。</strong><br />
                你有自己的产品配方和品牌，找到有SC证的工厂，按你的配方和工艺要求进行生产，
                然后贴上你的品牌标签。配方和品牌都归你。这是创业初期最推荐的方式。
              </p>
            </div>
            <div className="card">
              <h3 className="font-bold text-brown-dark mb-1">ODM（Original Design Manufacturing）——原始设计制造</h3>
              <p className="text-sm text-brown/70">
                <strong>通俗理解：工厂有现成配方，你选品贴牌。</strong><br />
                工厂已经研发好了成熟的产品配方，你从中选择想要的产品，贴上自己的品牌标签销售。
                好处是省去研发环节、上市快；缺点是产品差异化小，多家品牌可能卖的是同一工厂的同一配方。
              </p>
            </div>
            <div className="card">
              <h3 className="font-bold text-brown-dark mb-1">OBM（Original Brand Manufacturing）——自有品牌制造</h3>
              <p className="text-sm text-brown/70">
                <strong>通俗理解：自己的工厂、自己的品牌、自己的配方。</strong><br />
                从研发、生产到品牌营销全部由自己完成。这是长期目标，不建议创业初期直接这样做。
              </p>
            </div>
          </div>
        </section>

        <SourceCitation
          sources={[
            { label: '国家市场监督管理总局 — 食品生产许可管理办法', date: '2020年修订', type: '法规' },
            { label: 'GB 31644-2018 食品安全国家标准 复合调味料', type: '国家标准' },
            { label: '以上行业数据为行业一般情况描述，非精确统计数据', date: '2024年12月核实' },
          ]}
        />
      </div>
    </div>
  )
}