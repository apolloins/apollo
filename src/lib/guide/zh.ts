// New clients' guide (/zh/guide). Based on the final reply templates in
// knowledge/replies/1-welcome.md and 3-claims.md: change both together.
// zh-hant.ts is generated from this file (scripts/build-hant.sh).
export const guide = {
  title: '新客户须知',
  description: '刚成为阿波罗保险的客户？怎么联系我们、我们能帮什么、哪些变化要先告诉我们、出事故打哪个电话，都在这一页。建议收藏。',
  subtitle: '怎么联系我们，哪些变化要先说，出了事打哪个电话',
  nav: { contact: '联系我们', notes: '投保须知', claims: '出险怎么办', links: '常用链接' },

  contact: {
    title: '联系我们',
    aiLabel: '曹胖 AI 助手，24 小时接听',
    aiText: '接电话的是 AI，不是真人。它会记下您的事情转给我们，由我们的同事回电话给您确认。',
    emailLabel: '电子邮箱',
    wechatText: '已经有专属微信群的客户，工作日直接在群里留言就好，我们会尽快回复。下班时间和周末请打上面的电话。',
    team: '认识我们的团队'
  },

  helpTitle: '我们可以帮您',
  help: ['报价、新保单和续保', '更改地址，增加或更换车辆、房屋', '付款方式和付款提醒', '续保提醒', '出险后的报险指引和理赔跟进'],
  quoteLink: '要报价？先看看需要准备什么',

  notesTitle: '投保须知',
  notesIntro: '保单生效后，以下情况请一定先告诉我们，以免以后理赔时出问题。具体条件以您自己的保单为准。',
  notes: [
    { title: '房子没人住', text: '连续超过 30 天没人住，请提前通知。全家搬走不再回来住，或租客搬走后房子空着，请马上告诉我们，不要等 30 天。冬天出门几天以上，保单通常要求先做防冻准备，比如有人定期进屋查看，或者关掉总水阀、排空水管。' },
    { title: '房子的情况', text: '电线有铝线、电箱是保险丝、水管是镀锌钢管 / Kitec / Poly-B、有黄铁矿或石棉、用柴炉，如果报价时没有说过，请现在告诉我们。' },
    { title: '出租', text: '短租（如 Airbnb）、分租、没有签租约，都要告诉我们。' },
    { title: '生活变化', text: '搬家、换电话、家里有新司机、车的用途变了（上下班、送外卖、跑 Uber）、装修、长时间回国、车停用不开，都要先通知我们改保单。' },
    { title: '驾驶员', text: '住在一起的、有驾照的人，还有经常开这辆车的人，都要告诉我们。开车时请带好驾照、行车证和保险证明。' },
    { title: '续保', text: '车险到期时会自动续保，除非您或保险公司事先通知不续；保费有变，保险公司要在到期前至少 30 天通知。房屋险各家做法不同，以续保通知和保单为准。不想续保，请在到期前书面通知我们，保单上的每位被保险人都要签名。' },
    { title: '中途取消', text: '保单期一般是一年。您提出中途取消，退费一般按保单里的取消比例表算，比按天数退的少。' },
    { title: '付款', text: '扣款失败可能会收手续费；一直不付款，保险公司可以书面通知后取消保单。通知一般寄到保单上的地址，请留意信件，搬家要告诉我们。' }
  ],

  claimsTitle: '出了事故或损失',
  claimsEmergency: '有人受伤或有危险，请先拨打 911。',
  claimsText: '人安全之后，请尽快直接打您的保险公司报险，拿到理赔号后告诉我们，我们会跟进。理赔由保险公司的理赔专员处理和决定。',
  linesTitle: '保险公司理赔电话',
  linesIntro: '不确定是哪家，请看保单或保险证明。没有列出的公司，以保单上的电话为准，也可以问我们。',
  allDay: '24 小时接听',
  onlineClaim: '官网理赔页',
  linesChecked: '电话来自各保险公司官网，核对日期：',

  linksTitle: '常用链接，建议收藏',
  links: [
    { href: '/claims', title: '报险流程', text: '出了事故怎么办，要准备哪些文件' },
    { href: '/constat', title: '事故处理单中文对照', text: '手机上逐栏对照 Constat amiable' },
    { href: 'https://accident.apolloins.ca/', title: '事故报告助手（免费）', text: '用中文一步步记录，得到一份法语报告' },
    { href: '/faq', title: '保险常见问题', text: '魁省车险、房屋险' }
  ],
  followTitle: '关注我们',
  channels: '视频号「魁北克阿波罗保险」：短视频，一期讲一个保险知识',
  official: '公众号：常见问题、报险流程、新闻动态都在菜单里',
  scan: '微信扫一扫；在手机上可以长按图片识别',

  disclaimer: '本页是一般说明，不是保险建议，也不改变您的保单内容。每个人的情况不同，请以您的保单和持牌经纪的确认为准。'
};
