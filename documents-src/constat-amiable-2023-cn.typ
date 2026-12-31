// Chinese reference translation of the Quebec joint accident report
// (Constat amiable, GAA 2023 form). Rebuilt 2026-12-31 from the published PDF,
// whose source was lost. The official form has NO signature field: never
// write here that anybody signs it. Must agree with src/lib/constat/zh.ts.
// Build: documents-src/build.sh
#let primary = rgb("#1F4E79")
#let gold = rgb("#FFC000")
#let accent = rgb("#4472C4")
#let light = rgb("#F2F2F2")
#let rule = rgb("#BFBFBF")
#let sans = ((name: "Carlito", covers: regex("[\u{0000}-\u{024F}\u{2018}\u{2019}\u{2013}\u{2014}]")), "Noto Sans CJK SC")
#let kai = ((name: "Carlito", covers: regex("[\u{0000}-\u{024F}]")), "LXGW WenKai")

#set document(title: "事故联合报告单（2023 版）中文参考翻译", author: "阿波罗保险公司")
#set page(paper: "a4", margin: (x: 18mm, top: 13mm, bottom: 12mm))
#set text(font: sans, size: 10pt, fill: rgb("#262626"), lang: "zh", region: "cn")
#set par(leading: 0.42em, spacing: 0.42em)

#let fr(body) = text(lang: "fr", region: "ca", body)
#let bar(f, c) = block(width: 100%, fill: primary, radius: 2pt, inset: (x: 10pt, y: 4.5pt),
  text(fill: white)[#text(size: 11.5pt, weight: "bold", fr(f))#h(12pt)#text(size: 11pt, c)])
#let field(f, c) = block(width: 100%, stroke: (bottom: 0.5pt + rule), inset: (bottom: 2.5pt), spacing: 0pt)[
  #text(size: 9.5pt, weight: "bold", fr(f))#v(3.5pt, weak: true)#text(size: 8.2pt, fill: accent, c)]
#let row2(a, b, cols: (1fr, 1fr)) = grid(columns: cols, column-gutter: 7pt, a, b)
#let card(title, height: auto, body) = block(width: 100%, height: height, stroke: 0.7pt + rule, radius: 3pt, inset: 6.5pt)[
  #text(size: 10.5pt, weight: "bold", fill: primary, title)#v(12pt, weak: true)#body]
#let gap = v(13pt, weak: true)
#let address = [
  #row2(field("Prénom", "名"), field("Nom", "姓")) #gap
  #field("Adresse", "地址") #gap
  #row2(field("Ville", "城市"), field("Code postal", "邮编")) #gap
  #field("Courriel", "电邮") #gap
  #field("Téléphone", "电话")]

#block(width: 100%, fill: primary, radius: 2pt, inset: (x: 11pt, y: 10pt))[
  #text(size: 18pt, weight: "bold", fill: white)[阿波罗保险公司 · Assurance Apollo]
  #v(15pt, weak: true)
  #text(size: 12.5pt, fill: gold)[事故联合报告单（2023 版）中文参考翻译]
  #v(11pt, weak: true)
  #text(size: 9.5pt, fill: white, fr[CONSTAT AMIABLE D’ACCIDENT AUTOMOBILE — Traduction de référence en chinois])
]
#v(18pt, weak: true)
#block(width: 100%, fill: light, stroke: (left: 2.5pt + gold), inset: (x: 9pt, y: 7pt))[
  *重要说明 / Note importante：* 本文件是魁北克机动车保险联合会（Groupement des assureurs automobiles, GAA）官方《事故联合报告单》2023 版的*中文参考翻译*，仅用于帮助您理解表格内容，*本身不能用来填写提交*。请使用官方法语或英语表格填写（获取方式见第 2 页），语言有困难时可对照本文件。如中文翻译与法语原文有出入，*一律以法语官方原文为准。*
]
#v(18pt, weak: true)
#bar("A. INFORMATIONS SUR L’ACCIDENT", "事故信息")
#v(14pt, weak: true)
#block(width: 100%, stroke: 0.7pt + rule, radius: 3pt, inset: 6.5pt)[
  #grid(columns: (1fr, 1fr, 2.05fr), column-gutter: 7pt,
    field("Date de l’accident", "事故日期"), field("Heure", "时间"),
    field("Lieu de l’accident (exemple : adresse / intersection / ville)", "地点（例如：地址／路口／城市）"))
  #gap
  #row2(field("Brève description de l’accident et des dommages :", "事故及损坏情况简述："),
    field("Témoin(s) s’il y a lieu : nom et téléphone", "目击证人（如有）：姓名和电话"))
]
#v(18pt, weak: true)
#bar("B. INFORMATIONS SUR L’AUTRE VÉHICULE IMPLIQUÉ", "对方车辆信息")
#v(12pt, weak: true)
#block(width: 100%, fill: rgb("#FFE9A8"), inset: (x: 9pt, y: 3.5pt))[
  #text(size: 9pt, style: "italic", fr[Faire remplir cette partie par L’AUTRE conducteur et la conserver pour vous.])#h(9pt)#text(size: 9.5pt, weight: "bold", fill: accent)[这部分请对方驾驶员填写，并自己保留。]]
#v(14pt, weak: true)
#grid(columns: (1fr, 1fr), column-gutter: 8pt,
  card([#fr[Conducteur du véhicule] 驾驶员], height: 234pt)[
    #field("Permis de conduire", "驾照号码") #gap #address],
  card([#fr[Propriétaire du véhicule (ou locataire pour plus d’un an)] 车主（或租期超过一年的承租人）], height: 234pt)[
    #text(size: 8.2pt, fill: accent)[#fr[Informations identiques au conducteur. Sinon compléter :] \
    如果车主与驾驶员为同一人，在官方表格上打勾即可；否则请填写以下信息：] #gap #address])
#v(14pt, weak: true)
#grid(columns: (1fr, 1fr), column-gutter: 8pt,
  card([#fr[Certificat d’immatriculation] 车辆登记证明])[
    #field("No de plaque", "车牌号") #gap
    #row2(field("Marque du véhicule", "车辆品牌"), field("Année", "年份"))],
  card([#fr[Attestation d’assurance] 保险证明])[
    #field("Compagnie d’assurance", "保险公司") #gap
    #field("No de police", "保单号")])

#pagebreak()
#block(width: 100%, fill: primary, radius: 2pt, inset: (x: 9pt, y: 7pt))[
  #text(size: 10pt, weight: "bold", fill: white, fr[Si quelqu’un est blessé, même légèrement, appelez d’abord les services d’urgence.])
  #v(6pt, weak: true)
  #text(size: 10.5pt, weight: "bold", fill: gold)[如有人员受伤，即使伤势轻微，也请先拨打 911 等紧急救援电话。]
]
#v(18pt, weak: true)
#bar("MARCHE À SUIVRE", "官方填写步骤")
#v(18pt, weak: true)
#let steps = (
  ("L’un des automobilistes détache la partie inférieure du Constat amiable et la remet à l’autre conducteur impliqué dans l’accident.", "其中一位司机将报告单下半部分撕下，交给事故对方司机。"),
  ("Chaque automobiliste remplit la section A. Informations sur l’accident de son formulaire.", "每位司机各自填写自己那份表格中的「A. 事故信息」部分。"),
  ("Chaque automobiliste remet son formulaire à l’autre conducteur impliqué dans l’accident et lui demande de remplir la section B. Informations sur l’autre véhicule impliqué.", "每位司机把自己的表格交给对方，请对方填写「B. 对方车辆信息」部分。"),
  ("Par la suite, chaque automobiliste récupère son formulaire afin de conserver les informations sur l’autre véhicule impliqué.", "之后各自取回自己的表格，留存对方车辆的信息。"),
  ("Les automobilistes doivent ensuite aviser leur assureur ou leur courtier et leur faire parvenir sans délai le formulaire dûment rempli.", "随后应尽快通知自己的保险公司或经纪人，并将填好的表格发送给他们。"),
)
#for (i, s) in steps.enumerate() [
  #block(width: 100%, stroke: (bottom: 0.5pt + rule), inset: (bottom: 4pt), spacing: 14pt,
    grid(columns: (15pt, 1fr), column-gutter: 7pt,
      circle(radius: 7pt, fill: primary, inset: 0pt, align(center + horizon, text(size: 8.5pt, weight: "bold", fill: white, str(i + 1)))),
      [#text(size: 9.5pt, fr(s.at(0)))#v(4pt, weak: true)#text(size: 9pt, fill: accent, s.at(1))]))
]
#v(12pt, weak: true)
#text(size: 9.5pt)[En savoir plus / 官方信息：*gaa.qc.ca* ｜ 514 288-4321 ｜ 1 877 288-4321]
#v(18pt, weak: true)
#block(width: 100%, fill: light, stroke: (left: 2.5pt + accent), radius: 2pt, inset: (x: 9pt, y: 8pt))[
  #text(size: 12pt, weight: "bold", fill: primary)[阿波罗保险公司温馨提示]
  #v(12pt, weak: true)
  #set text(font: kai, size: 10.5pt)
  #set list(marker: text(fill: accent, size: 6pt, baseline: -1.5pt, "■"), body-indent: 6pt, spacing: 5pt)
  - 每辆涉事车辆需要各自填写一份报告单。
  - 建议第一时间用手机拍下事故现场、车辆损坏情况，以及对方的驾照、行车证（注册证）、保险证明这三份文件。
  - 如有目击者，请记录对方姓名、地址，并尽量留下电话号码。
  - 表格没有签字栏，不需要签字。填写只用于记录双方信息和事故经过，不代表承认事故责任。
  - 如果对方拒绝填写，您仍然可以自行填写您这一份，并如实记录当时情况。
  - 如果事故发生在非工作时间，请尽快通过微信或短信联系我们，并发送报告单副本。
  - 填写完成后，请尽快将表格拍照或扫描，发给我们，方便我们从旁协助您跟进与保险公司理赔专员的沟通。
]
#v(18pt, weak: true)
#grid(columns: (1fr, 75pt), align: (left, right), [
  #text(size: 13pt, weight: "bold", fill: primary)[阿波罗保险公司客户支持]
  #v(14pt, weak: true)
  #set text(size: 10.5pt)
  曹梦阳 Jacques Cao · 总经理 \
  电话 / 微信：514-601-5585 \
  邮箱：jcao\@assurancespv.com
  #v(12pt, weak: true)
  #text(size: 9.5pt, fill: rgb("#7F7F7F"))[以上为阿波罗保险公司提供的协助性建议，具体理赔的判断与决定仍由保险公司理赔专员负责。]
], image("constat-wechat-qr.jpg", width: 75pt, alt: "曹梦阳的微信二维码"))
#v(12pt, weak: true)
#line(length: 100%, stroke: 0.5pt + rule)
#v(12pt, weak: true)
#text(size: 8pt, fill: rgb("#A6A6A6"))[本中文翻译仅供参考，如与法语原文有出入，以法语官方原文为准。内容参考自魁北克机动车保险联合会（Groupement des assureurs automobiles）2023 版官方《Constat Amiable d’Accident Automobile》表格；官方表格版权归 © Groupement des assureurs automobiles 2023 所有，如需正式空白表格请前往 gaa.qc.ca 下载或向保险经纪人索取，未经许可请勿转载官方原始表格图像。本参考翻译由阿波罗保险公司整理制作。]
