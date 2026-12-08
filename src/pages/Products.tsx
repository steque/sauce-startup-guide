import { ChefHat, Star, AlertTriangle } from 'lucide-react'

const products = [
  {
    name: '黑椒风味酱汁',
    emoji: '🥩',
    scene: '牛排、意面、炒牛肉、烤蔬菜',
    target: '家庭烹饪爱好者、西餐入门人群',
    spec: '200g/瓶，玻璃瓶或挤挤瓶',
    difficulty: '⭐⭐ 较低',
    storage: '常温，开封后冷藏',
    safety: '水分活度控制，巴氏杀菌工艺验证，防腐剂合规',
    diff: '可开发减盐版、藤椒黑椒版、儿童版等',
  },
  {
    name: '蒜香烧烤酱',
    emoji: '🍖',
    scene: '户外烧烤、家庭烤肉、空气炸锅',
    target: '年轻人、烧烤爱好者、家庭聚会',
    spec: '250g/瓶，挤挤瓶或广口瓶',
    difficulty: '⭐⭐ 较低',
    storage: '常温，开封后冷藏',
    safety: 'pH值控制，微生物稳定性测试，添加剂合规',
    diff: '可开发韩式辣味版、蜂蜜蒜香版、低脂版',
  },
  {
    name: '咖喱风味酱',
    emoji: '🍛',
    scene: '咖喱饭、咖喱面、咖喱火锅',
    target: '家庭快手菜人群、日料爱好者',
    spec: '180g/袋（自立袋）或 200g/瓶',
    difficulty: '⭐⭐⭐ 中等',
    storage: '常温（袋装）',
    safety: '香辛料原料农残检测，杀菌工艺验证，货架期测试',
    diff: '可开发绿咖喱、红咖喱、日式咖喱等不同风味',
  },
  {
    name: '糖醋调味汁',
    emoji: '🍖',
    scene: '糖醋排骨、咕咾肉、糖醋鱼',
    target: '家庭主妇/主夫、中式家常菜人群',
    spec: '250ml/瓶，玻璃瓶',
    difficulty: '⭐⭐ 较低',
    storage: '常温',
    safety: '酸度控制，防腐体系验证，标签合规',
    diff: '可开发柠檬风味、果味糖醋汁等创新口味',
  },
  {
    name: '拌饭酱（香菇/牛肉风味）',
    emoji: '🍚',
    scene: '拌饭、拌面、蘸料、炒菜调味',
    target: '学生、上班族、一人食人群',
    spec: '200g/瓶，广口玻璃瓶',
    difficulty: '⭐⭐⭐ 中等',
    storage: '常温，开封后冷藏',
    safety: '油封工艺验证，原料新鲜度控制，微生物检测',
    diff: '可开发低油版、高蛋白版、素食版等',
  },
]

export default function Products() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">产品怎么选</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            创业新手适合从哪些产品开始？以下是5个经过筛选的方向分析。
          </p>
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mb-10">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-tomato flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-brown-dark mb-1">首批SKU建议控制在3—4个</p>
              <p className="text-sm text-brown/70">
                不要一开始就开发十几个产品。集中资源做好3-4个核心SKU，验证市场后再慢慢扩展。
                每个SKU都需要投入研发、打样、检测、包材等费用，SKU越多前期投入越大、风险越高。
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {products.map((p, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 w-full md:w-48 h-48 bg-gradient-to-br from-sauce-100 to-sauce-200 rounded-2xl flex items-center justify-center">
                  <span className="text-6xl">{p.emoji}</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-brown-dark mb-3">{p.name}</h2>
                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    <div>
                      <span className="text-brown/40">适用场景：</span>
                      <span className="text-brown/70">{p.scene}</span>
                    </div>
                    <div>
                      <span className="text-brown/40">目标客户：</span>
                      <span className="text-brown/70">{p.target}</span>
                    </div>
                    <div>
                      <span className="text-brown/40">建议规格：</span>
                      <span className="text-brown/70">{p.spec}</span>
                    </div>
                    <div>
                      <span className="text-brown/40">开发难度：</span>
                      <span className="text-brown/70">{p.difficulty}</span>
                    </div>
                    <div>
                      <span className="text-brown/40">储存方式：</span>
                      <span className="text-brown/70">{p.storage}</span>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="bg-sauce-50 rounded-xl p-3">
                      <span className="text-xs font-semibold text-tomato">安全事项：</span>
                      <span className="text-xs text-brown/70 ml-1">{p.safety}</span>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3">
                      <span className="text-xs font-semibold text-blue-600">差异化方向：</span>
                      <span className="text-xs text-brown/70 ml-1">{p.diff}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card bg-sauce-50 border-sauce-200 mt-10">
          <p className="text-sm text-brown-dark text-center">
            <strong>重要提示：</strong>以上分析仅为创业方向参考，不代表市场实际需求和盈利能力。
            售价和利润率因品牌定位、渠道策略和市场竞争状况不同而有很大差异，
            建议在决定产品方向前进行充分的市场调研和竞品分析。
          </p>
        </div>
      </div>
    </div>
  )
}