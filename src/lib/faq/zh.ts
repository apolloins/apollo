// FAQ content (zh). Items are matched across languages by position; see ./index.ts.
export const faqGroups = [
  {
    title: "基本概念与保障结构",
    items: [
      {
        question: "魁省车险的整体架构是什么？政府和商业保险分别管什么？",
        answer: `<p>魁省采取「人伤政府统一保障 + 商业公司承保车辆/财产损失」的模式。</p>

<p><strong>人身伤害：</strong><br>
无论责任方是谁，魁省境内的交通事故造成的人身伤害（受伤、致残、死亡）均由魁省政府的汽车保险协会 SAAQ (Société de l'assurance automobile du Québec) 负责赔付。</p>

<p><strong>车辆和财产损失：</strong><br>
由商业保险公司承保，包括您自己车辆的损失，以及对第三方造成的财产损失（例如，撞到别人的车、房屋等）。</p>`
      },
      {
        question: "「单险」和「全险」在魁省怎么理解？",
        answer: `<p>这是民间俗称，并非官方术语。</p>

<p><strong>单险 (One-Way / 第三方责任险)：</strong><br>
通常指仅投保法律强制的第三方责任险 (Civil Liability)。<br>
此险种主要用于赔付对他人的财产造成的损失，法定最低保额通常较高（如200万加元）。<br>
如果您驾车在魁省外（如安省、美国）撞伤了人，也由此险种赔付。</p>

<p><strong>特例：</strong><br>
在魁省境内，如果您只有「单险」且事故中您完全没有责任，对方也能被找到，您的保险公司通常也会赔付您的车辆损失。</p>

<p><strong>全险 (Two-Way)：</strong><br>
通常指除了第三方责任险外，还投保了保障自己车辆损失的险种，主要包括撞击险 (Collision) 和非撞击险 (Comprehensive)。</p>`
      },
      {
        question: "「三大险」和「三小险」分别指什么？",
        answer: `<p><strong>三大险：</strong></p>
<ol class="ml-6 space-y-2">
  <li><strong>第三方责任险 (Civil Liability)：</strong><br>
  保障对第三方财产造成的损失。</li>

  <li><strong>撞击险 (Collision / Perils of Collision)：</strong><br>
  保障您的车辆在「有责」或「部分有责」的碰撞事故中的损失。<br>
  理赔时需支付免赔额（Deductible）。<br>
  若您「无责」，则通常无需支付免赔额。<br>
  理赔上限为事故发生时车辆的市场价值（折旧价）。</li>

  <li><strong>非撞击险 (Comprehensive / Specified Perils)：</strong><br>
  保障非碰撞原因造成的车辆损失，主要包括：偷盗、故意破坏、玻璃破碎、火灾、水灾（洪水）、冰雹等。<br>
  理赔时也需支付免赔额。</li>
</ol>

<p><strong>三小险（通常为附加险，Endorsements）：</strong></p>
<ol class="ml-6 space-y-2">
  <li><strong>拖车险 (Towing)：</strong><br>
  特指发生事故后，将车辆拖至修理厂的费用。<br>
  这不同于因车辆故障（如没油、没电）而使用的道路救援服务。</li>

  <li><strong>租车/代步车险 (Loss of Use)：</strong><br>
  在您的车辆因事故维修期间，保险公司提供代步车的保障。<br>
  通常有每日额度和总天数限制（如不超过三个月）。</li>

  <li><strong>意外伤害险 (Accident Benefits)：</strong><br>
  对车祸中的人身意外伤害提供的小额补充赔款，例如，根据受伤、致残或死亡等级，提供如 $2,000, $10,000, $15,000 的赔偿金。</li>
</ol>`
      },
      {
        question: "什么是「新车险」（Replacement Cost Endorsement）？",
        answer: `<p>这是一个需要额外购买的附加险（Endorsement 43）。</p>

<p>如果您的新车在保险期内发生全损（被盗或报废），保险公司会赔偿一辆同款新车，而不是按折旧后的市场价赔付。</p>`
      },
      {
        question: "保单、保险证明和账单分别是什么？",
        answer: `<p>魁省车险常见的三种文件容易混淆，分别是：</p>

<ol class="ml-6 space-y-2">
  <li><strong>保单 (Policy)：</strong><br>
  保险的完整合同，写明承保的车辆、车主和驾驶人，以及保障的范围和免赔额。<br>
  车主的姓名应与行驶证一致；驾驶人（主要驾驶人和次要驾驶人）列在保单的内容中。车主和驾驶人不是同一个概念。</li>

  <li><strong>保险证明 (Proof of Insurance)：</strong><br>
  证明这辆车在保险期内已经投保。开车时应随身携带。</li>

  <li><strong>账单 (Bill)：</strong><br>
  告诉您这一期要付多少钱，以及什么时候付。</li>
</ol>

<p>想知道保什么，要看保单。看不懂的文件，可以拿给经纪人看。</p>`
      },
      {
        question: "换车、提新车，保险要做什么？",
        answer: `<p>换车或提新车，保险要办三件事：</p>

<ol class="ml-6 space-y-2">
  <li><strong>提车前：</strong>先告诉保险经纪人新车的资料，比如车型和车架号，并说明是加车还是换车。车主的名字要和行驶证一致。</li>
  <li><strong>新车上路前：</strong>必须已经有保险。这是魁省的要求，每辆上路的车都一样。</li>
  <li><strong>旧车不再用：</strong>要告诉经纪人，按保险公司的要求办理取消。</li>
</ol>`
      },
      {
        question: "怎么取消保单，或去掉一辆车？",
        answer: `<p>在魁省，车险到期时，如果您不答复，保单会自动续保。房屋保险各家做法不同，要看您的保单。如果需要取消，一定要手动办理。</p>

<ol class="ml-6 space-y-2">
  <li><strong>书面申请：</strong>要用书面的申请，写清楚保单号、取消什么、从哪天开始，并签名、写上日期。</li>
  <li><strong>去掉一辆车：</strong>不等于取消整张保单，其他的车还要继续保险。</li>
  <li><strong>取消之前：</strong>先问清楚经纪人，手续怎么办、哪天生效、提前取消有没有费用。</li>
</ol>`
      }
    ]
  },
  {
    title: "责任与理赔规则",
    items: [
      {
        question: "发生车辆碰撞后，哪个保险公司来赔？",
        answer: `<p>在魁省，遵循「直接赔偿」(Direct Compensation) 原则。</p>

<p>即无论事故责任在谁，各自的保险公司赔付各自的客户：您车辆的损失由您自己的保险公司负责赔付。<br>
这简化了流程，您无需直接与对方保险公司交涉。</p>

<p>事故责任由保险公司的理赔专员认定：</p>

<ul class="ml-6 space-y-2">
  <li>有《事故处理单》的，按事故处理单定责；</li>
  <li>没有事故处理单的，按警察出具的报警号定责；</li>
  <li>如果缺少这些信息，理赔专员需要联系对方司机，确认实际发生的情况。</li>
</ul>`
      },
      {
        question: "如果我只有「单险」（第三方责任险），我的车损能赔吗？",
        answer: `<p><strong>您有责任：</strong><br>
您的车损不赔，您需要自费修车。</p>

<p><strong>您无责任：</strong><br>
在魁省境内，且能明确找到责任方，您的保险公司会赔付您的车损。</p>

<p><strong>对方肇事逃逸：</strong><br>
如果您无法找到责任方，仅有「单险」通常无法获得赔付。</p>`
      },
      {
        question: "免赔额（Deductible）如何运作？如何选择？",
        answer: `<p>免赔额是理赔时您需要自己承担的部分。</p>

<p><strong>运作：</strong><br>
保险公司一般支付的，是修车费用扣掉免赔额以后的部分。免赔额通常用在撞击险和非撞击险上，不同的险种可能不一样。保单上写明的，才是您的免赔额。</p>

<p><strong>选择：</strong><br>
选多少，要结合您自己的情况，请咨询持牌经纪人。</p>`
      },
      {
        question: "路滑撞了车，算谁的责任？",
        answer: `<p>责任由保险公司认定，不是警察。在魁省发生的、两辆车以上的碰撞，只要各方车主都能确认，保险公司就按一份全省统一的责任表来定，它在《直接赔偿协议》（Convention d'indemnisation directe）里，由<a href="https://gaa.qc.ca/fr/convention-dindemnisation-directe/en-bref/" target="_blank" rel="noopener noreferrer" class="text-primary underline">魁省汽车保险公司协会（GAA）</a>制定。</p>

<ul class="ml-6 space-y-3">
  <li><strong>天气和路面：</strong>责任表写明，除非另有规定，认定时不考虑天气、能见度、车速和路面状况。所以，路面结冰不能当作理由。</li>
  <li><strong>同一车道追尾：</strong>按责任表，从后面撞上前车的一方，负全部责任。前车在倒车、多车连环相撞等情况，另有规定。</li>
  <li><strong>交通法规：</strong><a href="https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-24.2" target="_blank" rel="noopener noreferrer" class="text-primary underline">《道路安全法》</a>第330条要求，路面湿滑或积雪没有清完时，必须减速；第335条要求，跟车要按车速、车流、天气和路面状况，保持谨慎、合理的距离。</li>
</ul>

<p>以上是一般规则，具体事故的责任，由保险公司调查后认定。</p>`
      }
    ]
  },
  {
    title: "事故处理与理赔流程",
    items: [
      {
        question: "发生轻微事故时，第一步该怎么做？",
        answer: `<ol class="ml-6 space-y-3">
  <li><strong>确保安全：</strong><br>
  检查有无人员受伤。<br>
  如有，立即拨打911。</li>

  <li><strong>拍照取证：</strong><br>
  在保证安全的前提下，移动车辆前，对车辆的相对位置、碰撞点、车牌、现场环境进行拍照。</li>

  <li><strong>移至安全区：</strong><br>
  将车辆移至路边等安全位置，避免阻碍交通。</li>

  <li><strong>交换信息：</strong><br>
  与对方司机交换驾照、行车证（Registration）和保险证明（Proof of Insurance）信息，并记录对方电话。</li>

  <li><strong>填写事故报告：</strong><br>
  与对方共同填写《事故处理单》（Joint Report / Constat à l'amiable）。<br>
  即使有争议，也各自填写自己的部分。<br>
  建议车上常备此表格。<br>
  无需等待警察（除非有人受伤或严重争议）。</li>

  <li><strong>联系保险公司：</strong><br>
  尽快向您的保险公司报案。</li>
</ol>

<p><strong>建议：</strong>平时在车上安装行车记录仪（Dashcam）。发生事故时，录像可以作为证据，尤其是在责任有争议时。</p>`
      },
      {
        question: "如果对方肇事逃逸怎么办？",
        answer: `<ol class="ml-6 space-y-3">
  <li><strong>尽快报警：</strong><br>
  有人受伤或情况紧急，打911；不紧急的，联系当地警察局（在蒙特利尔，可以找社区警局，或在警察局网站上报案）。请记下报案编号。</li>

  <li><strong>联系保险公司：</strong><br>
  尽快告诉您的保险公司或经纪人，并提供报案编号。事故经过，请如实说明。</li>

  <li><strong>SAAQ 的赔偿申请：</strong><br>
  如果您的保单不含肇事逃逸的车辆损失保障，又找不到肇事者，符合条件的可以向 SAAQ 申请财产损失赔偿：事故后48小时内要报警，60天内要提出申请，SAAQ 评估之前不要修车。 <a href="https://saaq.gouv.qc.ca/accident-route/delit-fuite" class="text-primary underline" target="_blank" rel="noopener">查看 SAAQ 的全部条件（法文）</a></li>
</ol>

<p>您的车损怎么处理，以保单和保险公司的答复为准。</p>`
      },
      {
        question: "修车一定要去保险公司指定车行吗？",
        answer: `<p>不强制。</p>

<p><strong>指定车行：</strong><br>
流程通常更快捷、顺畅，代步车安排也方便。<br>
您只需支付免赔额（如有），其他由车行和保险公司直接结算。</p>

<p><strong>自选车行：</strong><br>
您需要先通知保险公司，等待理赔专员（Adjuster）前往您选择的车行进行定损。<br>
如果车行报价高于保险公司的估损，差价部分可能需要您自己承担。</p>`
      }
    ]
  },
  {
    title: "驾驶人与使用场景",
    items: [
      {
        question: "谁应该被列为保单上的驾驶员？",
        answer: `<p>除了车主（主要驾驶员），任何经常或定期使用该车辆的人都应被申报为附加驾驶员。</p>

<p>这包括：配偶或同居伴侣、达到驾驶年龄的同住子女、甚至长期共用车辆的室友。</p>

<p><strong>重要：</strong><br>
夫妻即使不住在同一地址，如果共用一辆车，也需要正确申报。<br>
相反，住在一起的朋友（室友）若共用车辆，可以添加到同一张保单上。<br>
未如实申报可能导致理赔被拒或保费追溯上调。</p>`
      },
      {
        question: "把车借给朋友开，出事故了谁负责？",
        answer: `<p>责任链条通常是：</p>

<ol class="ml-6 space-y-2">
  <li><strong>第一责任方：</strong>车主的保险公司。<br>
  事故会记录在车主的保单上，影响车主未来的保费和保险记录。</li>

  <li><strong>第二责任方：</strong>驾驶员（您的朋友）自己的保险公司（如果他有车险）。</li>

  <li><strong>第三责任方：</strong>驾驶员自掏腰包。</li>
</ol>

<p><strong>建议：</strong><br>
为避免影响自己的保险记录，若朋友需要长期用车，建议他们租车并购买相应保险。</p>`
      },
      {
        question: "租车需要单独买保险吗？",
        answer: `<p><strong>非魁省居民：</strong><br>
强烈建议购买租车公司提供的全险。</p>

<p><strong>魁省居民：</strong><br>
如果您自己的车辆已购买了「全险」（含撞击和非撞击险），您的保险通常可以延伸覆盖到您租用的车辆（请务必事先与您的保险顾问确认）。</p>`
      },
      {
        question: "夫妻一方开车不慎撞到另一方，保险赔吗？",
        answer: `<p>会的。</p>

<p>车辆的损伤由车险理赔，人身伤害由SAAQ理赔。</p>`
      }
    ]
  },
  {
    title: "特殊情况与常见问题",
    items: [
      {
        question: "酒驾发生事故，保险赔不赔？",
        answer: `<p>通常会赔付第三方损失，但后果极其严重：</p>

<p><strong>刑事责任：</strong><br>
面临吊销驾照、罚款甚至监禁。</p>

<p><strong>保险后果：</strong><br>
保险公司会在次年拒保 (Refuse to Renew)，或强制要求安装酒精测试点火锁定装置。<br>
一旦有拒保记录，未来几年内获得其他公司的承保将变得非常困难且保费极高。</p>`
      },
      {
        question: "哪些情况保险公司会拒绝理赔？",
        answer: `<p>主要涉及欺诈行为：</p>

<ol class="ml-6 space-y-2">
  <li><strong>保单作假：</strong>提供虚假的投保信息。</li>
  <li><strong>驾照作假：</strong>使用无效或伪造的驾照。</li>
  <li><strong>谎报信息：</strong>在理赔时谎报事故经过、损失情况等。</li>
</ol>

<p>如果理赔过程中理赔专员发现骗保，会直接取消保单并拒赔。</p>`
      },
      {
        question: "如果信用不好，被多家保险公司拒保怎么办？",
        answer: `<p>如果连续被五家保险公司拒保，您可以向魁省保险信息中心（GAA）申诉。</p>

<p>此时，第五家拒保您的公司必须为您提供一份保单，但保障非常有限，通常仅提供法律要求的最低第三方责任险（例如50万加元保额）。</p>`
      },
      {
        question: "行车记录仪（Dashcam）有用吗？",
        answer: `<p>可能有用。</p>

<p>双方说法不一时，行车记录仪的视频可以帮忙说明事故经过，是参考的资料之一。</p>

<p>很多行车记录仪会自动覆盖旧录像，事故后要及时保存视频。是否安装由您自己决定，有疑问可以咨询持牌经纪人。</p>`
      },
      {
        question: "有2辆以上的车，可以只买一辆车的保险吗？",
        answer: `<p>不可以。<br>
每辆在路上行驶的注册车辆都必须有保险。</p>

<p>但如果某辆车计划长期（如超过60天）不使用，可以联系保险公司申请暂停部分保障（如撞击险），从而减免部分保费。</p>`
      },
      {
        question: "在4S店或修车行内发生事故，由谁理赔？",
        answer: `<p>先看是哪一种情况：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>车在车行手里，给别人造成了损失（比如试车时）：</strong>按魁省标准车险保单（F.P.Q. 1）第6.9条，一般先由车行的责任险处理；车行的保险不够时，车主的保险才介入。</li>
  <li><strong>车本身被车行弄坏了：</strong>据魁省消费者保护局（OPC）说明，车行可能要承担责任。先请车行承担费用；车行不肯，可以请另一位修车师傅检查车况，再向车行发正式催告（mise en demeure）。</li>
  <li><strong>车行自己的保险（车行险，Garage Policy）：</strong>是车行买的商业保险。在标准保单（F.P.Q. 4）里，针对客户车辆损坏的那部分责任保障是可选的，每家车行买了什么不一样。</li>
</ul>

<p>具体由谁处理，要看当时的情况和各自的保单；不确定，请问您的经纪人。</p>

<p>来源：<a href="https://promutuelassurance.ca/sites/default/files/2025-01/fpq1_avenants_fr_01-2025.pdf" class="text-primary underline" target="_blank" rel="noopener">F.P.Q. 1 标准保单（法文，2025年1月15日版）</a>；<a href="https://www.promutuelassurance.ca/sites/default/files/2024-06/fpq4.pdf" class="text-primary underline" target="_blank" rel="noopener">F.P.Q. 4 车行保单（法文）</a>；<a href="https://www.opc.gouv.qc.ca/en/consumer/good-service/vehicle/repairing/in-case-of-problems-after-repair/garage-damage" class="text-primary underline" target="_blank" rel="noopener">魁省消费者保护局：车被车行弄坏（英文）</a>。</p>`
      },
      {
        question: "在魁省开安省牌照的车安全吗？",
        answer: `<p>理论上是合法的，但存在一些差异。</p>

<p>如果发生事故，人身和车辆损失都将由安省的保险公司按安省规则处理。</p>

<p>相比之下，使用魁省牌照和保险，至少人身伤害部分能获得魁省SAAQ的统一保障，流程可能更清晰。</p>`
      }
    ]
  },
  {
    title: "保费与影响因素",
    items: [
      {
        question: "发生理赔对来年保费有什么影响？",
        answer: `<p>影响程度由小到大依次是：</p>

<ol class="ml-6 space-y-2">
  <li>当年没有发生事故。</li>
  <li>发生一次事故但您无责任。</li>
  <li>发生一次事故且您有责任。</li>
  <li>一年内发生两次或以上事故。</li>
</ol>

<p>如果一年内发生两次有责任的事故，很可能导致保险公司在续保时拒保，这将严重影响您的未来投保。</p>`
      },
      {
        question: "哪些因素会显著影响保费？",
        answer: `<p>常见因子包括：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li>年龄</li>
  <li>婚姻状态（主要针对年轻司机）</li>
  <li>驾驶记录（违章/事故）</li>
  <li>保险与驾龄</li>
  <li>住址（邮编区风险）</li>
  <li>车辆型号与价值</li>
  <li>用途（通勤/商用/休闲）</li>
  <li>年里程</li>
  <li>个人信用（需同意查询且因公司而异）</li>
</ul>`
      },
      {
        question: "如何合理降低保费？",
        answer: `<ul class="ml-6 space-y-2 list-disc">
  <li>选择合适的免赔额与险别组合（旧车可考虑降低车损部分）。</li>
  <li>如实申报主要驾驶人与用途，避免事后追溯上调。</li>
  <li>保持良好驾驶与按时缴费记录。</li>
  <li>争取多保合一折扣（如在同一公司投保房屋和汽车保险）。</li>
  <li>车辆有防盗措施、停放在安全的车库或低风险邮编区域，都可能获得更优价格。</li>
</ul>`
      },
      {
        question: "续保前，哪些变化要告诉保险公司？",
        answer: `<p>续保前，保单上的资料要和实际情况相符。以下变化，都要告诉经纪人：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li>搬家、换地址，或家里有了新的驾驶人；</li>
  <li>上下班的距离、每年开车的里程有变化，或者车子改装了；</li>
  <li>出过事故、收到罚单，或者把车用来载客、送货。</li>
</ul>

<p>有变化，就要主动告诉经纪人。</p>`
      },
      {
        question: "保费怎么交？",
        answer: `<p>交保费的方式，常见的有三种：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>网上银行账单付款：</strong>一般在网银里找到保险公司，按提示输入保单号就可以；</li>
  <li><strong>保险公司的网站或手机App：</strong>可以直接在上面付款；</li>
  <li><strong>自动扣款：</strong>提供信用卡信息，或者支票样本（void cheque），保险公司会按期扣款。</li>
</ul>

<p>各家保险公司提供的方式不完全一样，具体可以问您的经纪人。</p>`
      }
    ]
  },
  {
    title: "房屋保险",
    items: [
      {
        question: "公寓（condo）保险，谁保什么？",
        answer: `<p>在魁省，公寓（分户产权，copropriété divise）有两份保险：业主协会（syndicat）的，和业主自己的。</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>协会保整栋楼：</strong>依照《魁省民法典》第1073条，业主协会必须给整栋楼买保险，每家的单元也在里面；保额要够把楼重建起来，并且至少每5年评估一次。协会还必须买责任险，保协会和董事会成员。</li>
  <li><strong>装修靠自己：</strong>业主自己加的装修和升级（比如换了更好的地板、橱柜），能和协会的“单元描述”区分开的，不在协会的保险里，一般要靠业主自己的保险。</li>
  <li><strong>业主必须有责任险：</strong>依照第1064.1条和魁省政府的规定，每位业主都必须有个人责任险：不到13个单元的楼，最少100万加元；13个及以上，最少200万加元。</li>
  <li><strong>协会的免赔额：</strong>协会保险的免赔额，一般由协会的自保基金（fonds d'autoassurance）来付（第1071.1条）；但如果损失是某位业主的过错造成的，协会可以向这位业主索赔（第1074.2条）。</li>
</ul>

<p>两份保险的具体内容，以各自的保单为准，可以问您的经纪人。</p>

<p>依据：<a href="https://www.legisquebec.gouv.qc.ca/fr/document/lc/CCQ-1991" class="text-primary underline" target="_blank" rel="noopener">《魁省民法典》</a>；<a href="https://www.legisquebec.gouv.qc.ca/fr/document/rc/CCQ,%20r.%204.1" class="text-primary underline" target="_blank" rel="noopener">魁省分户产权保险规定</a>。</p>`
      },
      {
        question: "冬天出门度假，家里没人，走之前要做什么？",
        answer: `<p>冬天家里没人，最怕水管冻裂。走之前，先做四件事：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>关掉进水总阀：</strong>再打开水龙头，把管子里的水放掉，然后关好水龙头。热水器怎么处理，可以请水管工来做。热水供暖或装有自动喷淋系统的房子，关水之前先问专业人士。</li>
  <li><strong>暖气不要关：</strong>据魁省汽车协会（CAA-Québec）的建议，家里没人时，温度保持在 10 到 15 度。</li>
  <li><strong>请人定期看看：</strong>请信得过的人定期进屋，看看有没有异常，顺便扫雪、收信。</li>
  <li><strong>看看房屋保单：</strong>据加拿大保险局（BAC）介绍，冬天（供暖季）离家达到一定天数，保单通常会写明要做哪些准备，比如多久要有人进屋查看一次。各家保险公司的要求不一样。CAA-Québec 还建议，连续 30 天以上没人住，要告诉保险公司。</li>
</ul>

<p>具体要求以您的保单为准。不清楚，走之前问您的经纪人。</p>

<p>来源：<a href="https://www.caaquebec.com/fr/conseils/preparer-un-voyage/aide-memoire-pour-securiser-la-maison-lors-d-une-absence-prolongee" class="text-primary underline" target="_blank" rel="noopener">CAA-Québec 离家清单（法文）</a>；<a href="https://www.protegez-vous.ca/argent/absence-hiver-preparatifs" class="text-primary underline" target="_blank" rel="noopener">Protégez-vous：冬天离家的准备（法文）</a>。</p>`
      },
      {
        question: "房屋保险里的“地表水”和“污水倒灌”，有什么区别？",
        answer: `<p>房屋保单和公寓保单上，常见几种和水有关的保障，意思不一样：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>污水倒灌（refoulement d'égout）：</strong>下水道或地基排水管（drain français）里的水，倒流、溢出来。</li>
  <li><strong>地表水（eaux de surface）：</strong>比如大雨或融雪以后，地面上的积水渗进、流进屋里。</li>
  <li><strong>河水泛滥（crue des eaux）：</strong>河流、湖泊涨水，漫到陆地上。保单上一般单独列出来，不一定每个地址都能买到。</li>
</ul>

<p>据加拿大保险局（BAC）的 InfoAssurance 网站，这几种水不会自动包括在基本的房屋保险里，通常是另外加的附加保障（avenant）。您的保单有哪几种、保额多少，以保单为准；不确定，请问您的经纪人。</p>

<p>来源：<a href="https://www.infoassurance.ca/comprendre-l-assurance-habitation/assurer-votre-habitation/les-protections-supplementaires/" class="text-primary underline" target="_blank" rel="noopener">InfoAssurance：附加保障（法文）</a>；<a href="https://www.ibc.ca/stay-protected/severe-weather-centre/flooding-and-insurance" class="text-primary underline" target="_blank" rel="noopener">加拿大保险局：水灾与保险（英文）</a>。</p>`
      }
    ]
  }
];
