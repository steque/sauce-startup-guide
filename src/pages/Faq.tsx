import FAQAccordion from '../components/FAQAccordion'

const faqItems = [
  {
    q: '没有食品行业经验可以创业吗？',
    a: (
      <div>
        <p>可以。很多成功的调味酱品牌创始人最初也不是食品行业出身。关键不在于你有没有行业经验，而在于你是否能够：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>找到专业的人来补足你的短板（研发工程师、品控人员、有经验的厂长）。</li>
          <li>愿意花时间学习食品法规、生产流程和品质管理的基本知识。</li>
          <li>选择靠谱的代工厂，利用工厂的专业能力弥补你的经验不足。</li>
        </ul>
        <p className="mt-2">但你必须认识到：食品行业关系到消费者的健康和安全，需要认真对待，不能有"差不多就行"的心态。</p>
      </div>
    ),
  },
  {
    q: '300万够不够？',
    a: (
      <div>
        <p>取决于你的具体模式：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li><strong>OEM代工 + 纯电商模式：</strong>如果不需要租厂房、买设备、建团队，300万元可能是够的起步资金。</li>
          <li><strong>租厂房 + 建小型生产线：</strong>建议准备420万—500万元（规划假设）。</li>
          <li><strong>买厂房 + 建完整工厂：</strong>500万以上，具体看地区和规模。</li>
        </ul>
        <p className="mt-2">建议预留至少6-12个月的运营资金，不要把所有钱都投在设备和装修上。</p>
        <p className="text-xs text-brown/40 mt-2">以上为规划假设，实际费用因地区、产品和方案而有很大差异。</p>
      </div>
    ),
  },
  {
    q: '一开始需要建工厂吗？',
    a: (
      <div>
        <p><strong>不需要，而且不建议。</strong></p>
        <p className="mt-2">建厂是重资产投入，在产品和市场没有验证之前，建议先通过OEM代工方式：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>用较低的代价验证产品是否被市场接受。</li>
          <li>积累品牌知名度和销售渠道。</li>
          <li>等销量稳定、模式跑通后，再评估是否需要自建工厂。</li>
        </ul>
        <p className="mt-2">很多成功的调味品品牌最初也是从代工开始的。</p>
      </div>
    ),
  },
  {
    q: 'OEM代工会不会被抄配方？',
    a: (
      <div>
        <p>这是很多创业者最担心的问题。保护措施包括：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li><strong>签署保密协议（NDA）：</strong>在合作初期就签署。虽然不能完全杜绝泄密，但具有法律约束力。</li>
          <li><strong>合同中明确知识产权条款：</strong>写清楚配方和品牌所有权归委托方。</li>
          <li><strong>关键原料分开管理：</strong>核心香精、调味基料等可以自己采购后提供给工厂。</li>
          <li><strong>选择有信誉的工厂：</strong>规模较大、有成熟品牌代工经验的工厂通常更重视信誉。</li>
        </ul>
        <p className="mt-2">完全杜绝配方泄露几乎不可能，但可以通过法律手段和商业手段有效降低风险。此外，品牌价值不仅在于配方，还在于品牌认知、渠道和消费者信任。</p>
      </div>
    ),
  },
  {
    q: '食品生产许可证怎么办？',
    a: (
      <div>
        <p>如果你选择OEM代工，不需要自己办理SC证——代工厂已经有证。</p>
        <p className="mt-2">如果你要自建工厂，申请SC证的流程大致如下：</p>
        <ol className="list-decimal pl-5 mt-2 space-y-1">
          <li>厂房建设完成，设备安装调试到位</li>
          <li>建立食品安全管理体系文件和记录</li>
          <li>向当地市场监督管理局提交申请</li>
          <li>监管部门现场审核（核查生产条件、设备、人员、管理制度等）</li>
          <li>产品型式检验合格</li>
          <li>审批发证（通常受理后20个工作日内完成，实际周期因地区而异）</li>
        </ol>
        <p className="mt-2">建议在建厂前就咨询当地市场监管部门，了解具体的许可要求和流程。</p>
      </div>
    ),
  },
  {
    q: '先做电商还是先进入超市？',
    a: (
      <div>
        <p>建议<strong>先做电商，再考虑线下渠道</strong>。</p>
        <p className="mt-2">电商的优势：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>启动成本低，不需要支付超市进场费、条码费等。</li>
          <li>可以直接获取消费者反馈和数据。</li>
          <li>试错成本低，产品不好卖可以快速调整。</li>
        </ul>
        <p className="mt-2">线下渠道（超市、便利店）：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>需要支付进场费、条码费、促销费等，前期投入大。</li>
          <li>账期长，占用资金。</li>
          <li>退货风险。</li>
          <li>但对于品牌曝光和消费者信任有积极作用。</li>
        </ul>
        <p className="mt-2">建议线上先做出一定销量和口碑后，再选择性进入线下渠道。</p>
      </div>
    ),
  },
  {
    q: '第一批产品做几个SKU？',
    a: (
      <div>
        <p><strong>建议控制在3-4个。</strong></p>
        <p className="mt-2">不要一开始就开发十几个产品：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>每个SKU都需要投入研发费、打样费、检测费和包材模具费。</li>
          <li>SKU越多，前期投入越大、管理越复杂、库存压力越大。</li>
          <li>集中资源做好3-4个核心产品，验证市场后再慢慢扩展。</li>
        </ul>
        <p className="mt-2">选择SKU时考虑：产品之间要有互补性（如不同口味满足不同场景），但不要为了凑数而开发。</p>
      </div>
    ),
  },
  {
    q: '产品保质期怎么确定？',
    a: (
      <div>
        <p>保质期不是拍脑袋定的，需要通过科学的货架期测试来确定：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li><strong>加速测试（ASLT）：</strong>在高温等加速条件下测试产品变化，推算正常储存条件下的保质期。</li>
          <li><strong>实时测试：</strong>在正常储存条件下留样观察，定期检测感官、微生物和理化指标。</li>
          <li><strong>开封后测试：</strong>消费者关心的不仅是未开封的保质期，还有开封后能放多久。</li>
        </ul>
        <p className="mt-2">保质期测试通常需要数周到数月时间，要提前安排在项目计划中。测试可以委托第三方检测机构完成。</p>
      </div>
    ),
  },
  {
    q: '怎样找研发工程师和厂长？',
    a: (
      <div>
        <p>这是很多创业者面临的实际困难。渠道建议：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li><strong>行业招聘平台：</strong>食品伙伴网、食品人才中心等专业平台。</li>
          <li><strong>猎头服务：</strong>针对厂长、研发总监等关键岗位，建议通过专业猎头。</li>
          <li><strong>行业人脉：</strong>参加行业展会、协会活动，建立人脉网络。</li>
          <li><strong>从代工厂引入人才：</strong>与代工厂合作过程中，可能结识合适的技术人员。</li>
          <li><strong>产学研合作：</strong>与设有食品专业的高校合作，聘请顾问或进行技术合作。</li>
        </ul>
        <p className="mt-2">提醒：核心技术人员（尤其是厂长和研发负责人）的招聘应该在你决定建厂之前就开始准备，好的技术人才往往需要较长的时间才能到位。</p>
      </div>
    ),
  },
  {
    q: '多久可以实现盈亏平衡？',
    a: (
      <div>
        <p><strong>没有标准答案。</strong>盈亏平衡的时间取决于多种因素：</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>品牌定位和定价策略</li>
          <li>渠道效率和营销投入</li>
          <li>产品复购率</li>
          <li>团队执行能力</li>
          <li>市场竞争环境</li>
        </ul>
        <p className="mt-2">有些OEM+电商模式可能在1-2年内实现盈亏平衡；自建工厂可能需要3-5年甚至更长。这些只是参考范围，不是承诺或保证。</p>
        <p className="mt-2 text-tomato font-semibold">诚实地说：创业有风险，不能保证一定赚钱或一定能在特定时间内实现盈亏平衡。</p>
      </div>
    ),
  },
]

export default function Faq() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mb-4">新手常见问题</h1>
          <p className="text-lg text-brown/70 max-w-2xl mx-auto">
            诚实回答创业新手最关心的问题，不夸大收益，不保证成功。
          </p>
        </div>

        <FAQAccordion items={faqItems} />

        <div className="card bg-sauce-50 border-sauce-200 mt-10 text-center">
          <p className="text-sm text-brown-dark">
            <strong>还有更多问题？</strong> 建议阅读本站其他页面，或联系食品行业协会、市场监管部门获取权威信息。
          </p>
        </div>
      </div>
    </div>
  )
}