// FAQ content (zh-hant). Items are matched across languages by position; see ./index.ts.
export const faqGroups = [
  {
    title: "基本概念與保障結構",
    items: [
      {
        question: "魁省車險的整體架構是什麼？政府和商業保險分別管什麼？",
        answer: `<p>魁省採取「人傷政府統一保障 + 商業公司承保車輛/財產損失」的模式。</p>

<p><strong>人身傷害：</strong><br>
無論責任方是誰，魁省境內的交通事故造成的人身傷害（受傷、致殘、死亡）均由魁省政府的汽車保險協會 SAAQ (Société de l'assurance automobile du Québec) 負責賠付。</p>

<p><strong>車輛和財產損失：</strong><br>
由商業保險公司承保，包括您自己車輛的損失，以及對第三方造成的財產損失（例如，撞到別人的車、房屋等）。</p>`
      },
      {
        question: "「單險」和「全險」在魁省怎麼理解？",
        answer: `<p>這是民間俗稱，並非官方術語。</p>

<p><strong>單險 (One-Way / 第三方責任險)：</strong><br>
通常指僅投保法律強制的第三方責任險 (Civil Liability)。<br>
此險種主要用於賠付對他人的財產造成的損失，法定最低保額通常較高（如200萬加元）。<br>
如果您駕車在魁省外（如安省、美國）撞傷了人，也由此險種賠付。</p>

<p><strong>特例：</strong><br>
在魁省境內，如果您只有「單險」且事故中您完全沒有責任，對方也能被找到，您的保險公司通常也會賠付您的車輛損失。</p>

<p><strong>全險 (Two-Way)：</strong><br>
通常指除了第三方責任險外，還投保了保障自己車輛損失的險種，主要包括撞擊險 (Collision) 和非撞擊險 (Comprehensive)。</p>`
      },
      {
        question: "「三大險」和「三小險」分別指什麼？",
        answer: `<p><strong>三大險：</strong></p>
<ol class="ml-6 space-y-2">
  <li><strong>第三方責任險 (Civil Liability)：</strong><br>
  保障對第三方財產造成的損失。</li>

  <li><strong>撞擊險 (Collision / Perils of Collision)：</strong><br>
  保障您的車輛在「有責」或「部分有責」的碰撞事故中的損失。<br>
  理賠時需支付免賠額（Deductible）。<br>
  若您「無責」，則通常無需支付免賠額。<br>
  理賠上限為事故發生時車輛的市場價值（折舊價）。</li>

  <li><strong>非撞擊險 (Comprehensive / Specified Perils)：</strong><br>
  保障非碰撞原因造成的車輛損失，主要包括：偷盜、故意破壞、玻璃破碎、火災、水災（洪水）、冰雹等。<br>
  理賠時也需支付免賠額。</li>
</ol>

<p><strong>三小險（通常為附加險，Endorsements）：</strong></p>
<ol class="ml-6 space-y-2">
  <li><strong>拖車險 (Towing)：</strong><br>
  特指發生事故後，將車輛拖至修理廠的費用。<br>
  這不同於因車輛故障（如沒油、沒電）而使用的道路救援服務。</li>

  <li><strong>租車/代步車險 (Loss of Use)：</strong><br>
  在您的車輛因事故維修期間，保險公司提供代步車的保障。<br>
  通常有每日額度和總天數限制（如不超過三個月）。</li>

  <li><strong>意外傷害險 (Accident Benefits)：</strong><br>
  對車禍中的人身意外傷害提供的小額補充賠款，例如，根據受傷、致殘或死亡等級，提供如 $2,000, $10,000, $15,000 的賠償金。</li>
</ol>`
      },
      {
        question: "什麼是「新車險」（Replacement Cost Endorsement）？",
        answer: `<p>這是一個需要額外購買的附加險（Endorsement 43）。</p>

<p>如果您的新車在保險期內發生全損（被盜或報廢），保險公司會賠償一輛同款新車，而不是按折舊後的市場價賠付。</p>`
      },
      {
        question: "保單、保險證明和帳單分別是什麼？",
        answer: `<p>魁省車險常見的三種文件容易混淆，分別是：</p>

<ol class="ml-6 space-y-2">
  <li><strong>保單 (Policy)：</strong><br>
  保險的完整合約，寫明承保的車輛、車主和駕駛人，以及保障的範圍和免賠額。<br>
  車主的姓名應與行駛證一致；駕駛人（主要駕駛人和次要駕駛人）列在保單的內容中。車主和駕駛人不是同一個概念。</li>

  <li><strong>保險證明 (Proof of Insurance)：</strong><br>
  證明這輛車在保險期內已經投保。開車時應隨身攜帶。</li>

  <li><strong>帳單 (Bill)：</strong><br>
  告訴您這一期要付多少錢，以及什麼時候付。</li>
</ol>

<p>想知道保什麼，要看保單。看不懂的文件，可以拿給經紀人看。</p>`
      },
      {
        question: "換車、提新車，保險要做什麼？",
        answer: `<p>換車或提新車，保險要辦三件事：</p>

<ol class="ml-6 space-y-2">
  <li><strong>提車前：</strong>先告訴保險經紀人新車的資料，比如車型和車架號，並說明是加車還是換車。車主的名字要和行駛證一致。</li>
  <li><strong>新車上路前：</strong>必須已經有保險。這是魁省的要求，每輛上路的車都一樣。</li>
  <li><strong>舊車不再用：</strong>要告訴經紀人，按保險公司的要求辦理取消。</li>
</ol>`
      },
      {
        question: "怎麼取消保單，或去掉一輛車？",
        answer: `<p>在魁省，車險到期時，如果您不答覆，保單會自動續保。房屋保險各家做法不同，要看您的保單。如果需要取消，一定要手動辦理。</p>

<ol class="ml-6 space-y-2">
  <li><strong>書面申請：</strong>要用書面的申請，寫清楚保單號、取消什麼、從哪天開始，並簽名、寫上日期。</li>
  <li><strong>去掉一輛車：</strong>不等於取消整張保單，其他的車還要繼續保險。</li>
  <li><strong>取消之前：</strong>先問清楚經紀人，手續怎麼辦、哪天生效、提前取消有沒有費用。</li>
</ol>`
      }
    ]
  },
  {
    title: "責任與理賠規則",
    items: [
      {
        question: "發生車輛碰撞後，哪個保險公司來賠？",
        answer: `<p>在魁省，遵循「直接賠償」(Direct Compensation) 原則。</p>

<p>即無論事故責任在誰，各自的保險公司賠付各自的客戶：您車輛的損失由您自己的保險公司負責賠付。<br>
這簡化了流程，您無需直接與對方保險公司交涉。</p>

<p>事故責任由保險公司的理賠專員認定：</p>

<ul class="ml-6 space-y-2">
  <li>有《事故處理單》的，按事故處理單定責；</li>
  <li>沒有事故處理單的，按警察出具的報警號定責；</li>
  <li>如果缺少這些資訊，理賠專員需要聯絡對方司機，確認實際發生的情況。</li>
</ul>`
      },
      {
        question: "如果我只有「單險」（第三方責任險），我的車損能賠嗎？",
        answer: `<p><strong>您有責任：</strong><br>
您的車損不賠，您需要自費修車。</p>

<p><strong>您無責任：</strong><br>
在魁省境內，且能明確找到責任方，您的保險公司會賠付您的車損。</p>

<p><strong>對方肇事逃逸：</strong><br>
如果您無法找到責任方，僅有「單險」通常無法獲得賠付。</p>`
      },
      {
        question: "免賠額（Deductible）如何運作？如何選擇？",
        answer: `<p>免賠額是理賠時您需要自己承擔的部分。</p>

<p><strong>運作：</strong><br>
保險公司一般支付的，是修車費用扣掉免賠額以後的部分。免賠額通常用在撞擊險和非撞擊險上，不同的險種可能不一樣。保單上寫明的，才是您的免賠額。</p>

<p><strong>選擇：</strong><br>
選多少，要結合您自己的情況，請諮詢持牌經紀人。</p>`
      },
      {
        question: "路滑撞了車，算誰的責任？",
        answer: `<p>責任由保險公司認定，不是警察。在魁省發生的、兩輛車以上的碰撞，只要各方車主都能確認，保險公司就按一份全省統一的責任表來定，它在《直接賠償協議》（Convention d'indemnisation directe）裡，由<a href="https://gaa.qc.ca/fr/convention-dindemnisation-directe/en-bref/" target="_blank" rel="noopener noreferrer" class="text-primary underline">魁省汽車保險公司協會（GAA）</a>制定。</p>

<ul class="ml-6 space-y-3">
  <li><strong>天氣和路面：</strong>責任表寫明，除非另有規定，認定時不考慮天氣、能見度、車速和路面狀況。所以，路面結冰不能當作理由。</li>
  <li><strong>同一車道追尾：</strong>按責任表，從後面撞上前車的一方，負全部責任。前車在倒車、多車連環相撞等情況，另有規定。</li>
  <li><strong>交通法規：</strong><a href="https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-24.2" target="_blank" rel="noopener noreferrer" class="text-primary underline">《道路安全法》</a>第330條要求，路面濕滑或積雪沒有清完時，必須減速；第335條要求，跟車要按車速、車流、天氣和路面狀況，保持謹慎、合理的距離。</li>
</ul>

<p>以上是一般規則，具體事故的責任，由保險公司調查後認定。</p>`
      }
    ]
  },
  {
    title: "事故處理與理賠流程",
    items: [
      {
        question: "發生輕微事故時，第一步該怎麼做？",
        answer: `<ol class="ml-6 space-y-3">
  <li><strong>確保安全：</strong><br>
  檢查有無人員受傷。<br>
  如有，立即撥打911。</li>

  <li><strong>拍照取證：</strong><br>
  在保證安全的前提下，移動車輛前，對車輛的相對位置、碰撞點、車牌、現場環境進行拍照。</li>

  <li><strong>移至安全區：</strong><br>
  將車輛移至路邊等安全位置，避免阻礙交通。</li>

  <li><strong>交換信息：</strong><br>
  與對方司機交換駕照、車輛註冊文件（Registration）和保險證明（Proof of Insurance）信息，並記錄對方電話。</li>

  <li><strong>填寫事故報告：</strong><br>
  與對方共同填寫《聯合報告》（Joint Report / Constat à l'amiable）。<br>
  即使有爭議，也各自填寫自己的部分。<br>
  建議車上常備此表格。<br>
  無需等待警察（除非有人受傷或嚴重爭議）。</li>

  <li><strong>聯繫保險公司：</strong><br>
  儘快向您的保險公司報案。</li>
</ol>

<p><strong>建議：</strong>平時在車上安裝行車記錄儀（Dashcam）。發生事故時，錄影可以作為證據，尤其是在責任有爭議時。</p>`
      },
      {
        question: "如果對方肇事逃逸怎麼辦？",
        answer: `<ol class="ml-6 space-y-3">
  <li><strong>盡快報警：</strong><br>
  有人受傷或情況緊急，打911；不緊急的，聯絡當地警察局（在蒙特婁，可以找社區警局，或在警察局網站上報案）。請記下報案編號。</li>

  <li><strong>聯絡保險公司：</strong><br>
  盡快告訴您的保險公司或經紀人，並提供報案編號。事故經過，請如實說明。</li>

  <li><strong>SAAQ 的賠償申請：</strong><br>
  如果您的保單不含肇事逃逸的車輛損失保障，又找不到肇事者，符合條件的可以向 SAAQ 申請財產損失賠償：事故後48小時內要報警，60天內要提出申請，SAAQ 評估之前不要修車。 <a href="https://saaq.gouv.qc.ca/accident-route/delit-fuite" class="text-primary underline" target="_blank" rel="noopener">查看 SAAQ 的全部條件（法文）</a></li>
</ol>

<p>您的車損怎麼處理，以保單和保險公司的答覆為準。</p>`
      },
      {
        question: "修車一定要去保險公司指定車行嗎？",
        answer: `<p>不強制。</p>

<p><strong>指定車行：</strong><br>
流程通常更快捷、順暢，代步車安排也方便。<br>
您只需支付免賠額（如有），其他由車行和保險公司直接結算。</p>

<p><strong>自選車行：</strong><br>
您需要先通知保險公司，等待理賠專員（Adjuster）前往您選擇的車行進行定損。<br>
如果車行報價高於保險公司的估損，差價部分可能需要您自己承擔。</p>`
      }
    ]
  },
  {
    title: "駕駛人與使用場景",
    items: [
      {
        question: "誰應該被列為保單上的駕駛員？",
        answer: `<p>除了車主（主要駕駛員），任何經常或定期使用該車輛的人都應被申報為附加駕駛員。</p>

<p>這包括：配偶或同居伴侶、達到駕駛年齡的同住子女、甚至長期共用車輛的室友。</p>

<p><strong>重要：</strong><br>
夫妻即使不住在同一地址，如果共用一輛車，也需要正確申報。<br>
相反，住在一起的朋友（室友）若共用車輛，可以添加到同一張保單上。<br>
未如實申報可能導致理賠被拒或保費追溯上調。</p>`
      },
      {
        question: "把車借給朋友開，出事故了誰負責？",
        answer: `<p>責任鏈條通常是：</p>

<ol class="ml-6 space-y-2">
  <li><strong>第一責任方：</strong>車主的保險公司。<br>
  事故會記錄在車主的保單上，影響車主未來的保費和保險記錄。</li>

  <li><strong>第二責任方：</strong>駕駛員（您的朋友）自己的保險公司（如果他有車險）。</li>

  <li><strong>第三責任方：</strong>駕駛員自掏腰包。</li>
</ol>

<p><strong>建議：</strong><br>
為避免影響自己的保險記錄，若朋友需要長期用車，建議他們租車並購買相應保險。</p>`
      },
      {
        question: "租車需要單獨買保險嗎？",
        answer: `<p><strong>非魁省居民：</strong><br>
強烈建議購買租車公司提供的全險。</p>

<p><strong>魁省居民：</strong><br>
如果您自己的車輛已購買了「全險」（含撞擊和非撞擊險），您的保險通常可以延伸覆蓋到您租用的車輛（請務必事先與您的保險顧問確認）。</p>`
      },
      {
        question: "夫妻一方開車不慎撞到另一方，保險賠嗎？",
        answer: `<p>會的。</p>

<p>車輛的損傷由車險理賠，人身傷害由SAAQ理賠。</p>`
      }
    ]
  },
  {
    title: "特殊情況與常見問題",
    items: [
      {
        question: "酒駕發生事故，保險賠不賠？",
        answer: `<p>通常會賠付第三方損失，但後果極其嚴重：</p>

<p><strong>刑事責任：</strong><br>
面臨吊銷駕照、罰款甚至監禁。</p>

<p><strong>保險後果：</strong><br>
保險公司會在次年拒保 (Refuse to Renew)，或強制要求安裝酒精測試點火鎖定裝置。<br>
一旦有拒保記錄，未來幾年內獲得其他公司的承保將變得非常困難且保費極高。</p>`
      },
      {
        question: "哪些情況保險公司會拒絕理賠？",
        answer: `<p>主要涉及欺詐行為：</p>

<ol class="ml-6 space-y-2">
  <li><strong>保單作假：</strong>提供虛假的投保信息。</li>
  <li><strong>駕照作假：</strong>使用無效或偽造的駕照。</li>
  <li><strong>謊報信息：</strong>在理賠時謊報事故經過、損失情況等。</li>
</ol>

<p>如果理賠過程中理賠專員發現騙保，會直接取消保單並拒賠。</p>`
      },
      {
        question: "如果信用不好，被多家保險公司拒保怎麼辦？",
        answer: `<p>如果連續被五家保險公司拒保，您可以向魁省保險信息中心（GAA）申訴。</p>

<p>此時，第五家拒保您的公司必須為您提供一份保單，但保障非常有限，通常僅提供法律要求的最低第三方責任險（例如50萬加元保額）。</p>`
      },
      {
        question: "行車記錄儀（Dashcam）有用嗎？",
        answer: `<p>可能有用。</p>

<p>雙方說法不一時，行車記錄儀的視頻可以幫忙說明事故經過，是參考的資料之一。</p>

<p>很多行車記錄儀會自動覆蓋舊錄像，事故後要及時保存視頻。是否安裝由您自己決定，有疑問可以諮詢持牌經紀人。</p>`
      },
      {
        question: "有2輛以上的車，可以只買一輛車的保險嗎？",
        answer: `<p>不可以。<br>
每輛在路上行駛的註冊車輛都必須有保險。</p>

<p>但如果某輛車計劃長期（如超過60天）不使用，可以聯繫保險公司申請暫停部分保障（如撞擊險），從而減免部分保費。</p>`
      },
      {
        question: "在4S店或修車行內發生事故，由誰理賠？",
        answer: `<p>先看是哪一種情況：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>車在車行手裡，給別人造成了損失（比如試車時）：</strong>按魁省標準車險保單（F.P.Q. 1）第6.9條，一般先由車行的責任險處理；車行的保險不夠時，車主的保險才介入。</li>
  <li><strong>車本身被車行弄壞了：</strong>據魁省消費者保護局（OPC）說明，車行可能要承擔責任。先請車行承擔費用；車行不肯，可以請另一位修車師傅檢查車況，再向車行發正式催告（mise en demeure）。</li>
  <li><strong>車行自己的保險（車行險，Garage Policy）：</strong>是車行買的商業保險。在標準保單（F.P.Q. 4）裡，針對客戶車輛損壞的那部分責任保障是可選的，每家車行買了什麼不一樣。</li>
</ul>

<p>具體由誰處理，要看當時的情況和各自的保單；不確定，請問您的經紀人。</p>

<p>來源：<a href="https://promutuelassurance.ca/sites/default/files/2025-01/fpq1_avenants_fr_01-2025.pdf" class="text-primary underline" target="_blank" rel="noopener">F.P.Q. 1 標準保單（法文，2025年1月15日版）</a>；<a href="https://www.promutuelassurance.ca/sites/default/files/2024-06/fpq4.pdf" class="text-primary underline" target="_blank" rel="noopener">F.P.Q. 4 車行保單（法文）</a>；<a href="https://www.opc.gouv.qc.ca/en/consumer/good-service/vehicle/repairing/in-case-of-problems-after-repair/garage-damage" class="text-primary underline" target="_blank" rel="noopener">魁省消費者保護局：車被車行弄壞（英文）</a>。</p>`
      },
      {
        question: "在魁省開安省牌照的車安全嗎？",
        answer: `<p>理論上是合法的，但存在一些差異。</p>

<p>如果發生事故，人身和車輛損失都將由安省的保險公司按安省規則處理。</p>

<p>相比之下，使用魁省牌照和保險，至少人身傷害部分能獲得魁省SAAQ的統一保障，流程可能更清晰。</p>`
      }
    ]
  },
  {
    title: "保費與影響因素",
    items: [
      {
        question: "發生理賠對來年保費有什麼影響？",
        answer: `<p>影響程度由小到大依次是：</p>

<ol class="ml-6 space-y-2">
  <li>當年沒有發生事故。</li>
  <li>發生一次事故但您無責任。</li>
  <li>發生一次事故且您有責任。</li>
  <li>一年內發生兩次或以上事故。</li>
</ol>

<p>如果一年內發生兩次有責任的事故，很可能導致保險公司在續保時拒保，這將嚴重影響您的未來投保。</p>`
      },
      {
        question: "哪些因素會顯著影響保費？",
        answer: `<p>常見因子包括：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li>年齡</li>
  <li>婚姻狀態（主要針對年輕司機）</li>
  <li>駕駛記錄（違章/事故）</li>
  <li>保險與駕齡</li>
  <li>住址（郵編區風險）</li>
  <li>車輛型號與價值</li>
  <li>用途（通勤/商用/休閒）</li>
  <li>年里程</li>
  <li>個人信用（需同意查詢且因公司而異）</li>
</ul>`
      },
      {
        question: "如何合理降低保費？",
        answer: `<ul class="ml-6 space-y-2 list-disc">
  <li>選擇合適的免賠額與險別組合（舊車可考慮降低車損部分）。</li>
  <li>如實申報主要駕駛人與用途，避免事後追溯上調。</li>
  <li>保持良好駕駛與按時繳費記錄。</li>
  <li>爭取多保合一折扣（如在同一公司投保房屋和汽車保險）。</li>
  <li>車輛有防盜措施、停放在安全的車庫或低風險郵編區域，都可能獲得更優價格。</li>
</ul>`
      },
      {
        question: "續保前，哪些變化要告訴保險公司？",
        answer: `<p>續保前，保單上的資料要和實際情況相符。以下變化，都要告訴經紀人：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li>搬家、換地址，或家裡有了新的駕駛人；</li>
  <li>上下班的距離、每年開車的里程有變化，或者車子改裝了；</li>
  <li>出過事故、收到罰單，或者把車用來載客、送貨。</li>
</ul>

<p>有變化，就要主動告訴經紀人。</p>`
      },
      {
        question: "保費怎麼交？",
        answer: `<p>交保費的方式，常見的有三種：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>網上銀行賬單付款：</strong>一般在網銀裡找到保險公司，按提示輸入保單號就可以；</li>
  <li><strong>保險公司的網站或手機App：</strong>可以直接在上面付款；</li>
  <li><strong>自動扣款：</strong>提供信用卡信息，或者支票樣本（void cheque），保險公司會按期扣款。</li>
</ul>

<p>各家保險公司提供的方式不完全一樣，具體可以問您的經紀人。</p>`
      }
    ]
  },
  {
    title: "房屋保險",
    items: [
      {
        question: "公寓（condo）保險，誰保什麼？",
        answer: `<p>在魁省，公寓（分戶產權，copropriété divise）有兩份保險：業主協會（syndicat）的，和業主自己的。</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>協會保整棟樓：</strong>依照《魁省民法典》第1073條，業主協會必須給整棟樓買保險，每家的單元也在裡面；保額要夠把樓重建起來，並且至少每5年評估一次。協會還必須買責任險，保協會和董事會成員。</li>
  <li><strong>裝修靠自己：</strong>業主自己加的裝修和升級（比如換了更好的地板、櫥櫃），能和協會的「單元描述」區分開的，不在協會的保險裡，一般要靠業主自己的保險。</li>
  <li><strong>業主必須有責任險：</strong>依照第1064.1條和魁省政府的規定，每位業主都必須有個人責任險：不到13個單元的樓，最少100萬加元；13個及以上，最少200萬加元。</li>
  <li><strong>協會的免賠額：</strong>協會保險的免賠額，一般由協會的自保基金（fonds d'autoassurance）來付（第1071.1條）；但如果損失是某位業主的過錯造成的，協會可以向這位業主索賠（第1074.2條）。</li>
</ul>

<p>兩份保險的具體內容，以各自的保單為準，可以問您的經紀人。</p>

<p>依據：<a href="https://www.legisquebec.gouv.qc.ca/fr/document/lc/CCQ-1991" class="text-primary underline" target="_blank" rel="noopener">《魁省民法典》</a>；<a href="https://www.legisquebec.gouv.qc.ca/fr/document/rc/CCQ,%20r.%204.1" class="text-primary underline" target="_blank" rel="noopener">魁省分戶產權保險規定</a>。</p>`
      },
      {
        question: "冬天出門度假，家裡沒人，走之前要做什麼？",
        answer: `<p>冬天家裡沒人，最怕水管凍裂。走之前，先做四件事：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>關掉進水總閥：</strong>再打開水龍頭，把管子裡的水放掉，然後關好水龍頭。熱水器怎麼處理，可以請水管工來做。熱水供暖或裝有自動噴淋系統的房子，關水之前先問專業人士。</li>
  <li><strong>暖氣不要關：</strong>據魁省汽車協會（CAA-Québec）的建議，家裡沒人時，溫度保持在 10 到 15 度。</li>
  <li><strong>請人定期看看：</strong>請信得過的人定期進屋，看看有沒有異常，順便掃雪、收信。</li>
  <li><strong>看看房屋保單：</strong>據加拿大保險局（BAC）介紹，冬天（供暖季）離家達到一定天數，保單通常會寫明要做哪些準備，比如多久要有人進屋查看一次。各家保險公司的要求不一樣。CAA-Québec 還建議，連續 30 天以上沒人住，要告訴保險公司。</li>
</ul>

<p>具體要求以您的保單為準。不清楚，走之前問您的經紀人。</p>

<p>來源：<a href="https://www.caaquebec.com/fr/conseils/preparer-un-voyage/aide-memoire-pour-securiser-la-maison-lors-d-une-absence-prolongee" class="text-primary underline" target="_blank" rel="noopener">CAA-Québec 離家清單（法文）</a>；<a href="https://www.protegez-vous.ca/argent/absence-hiver-preparatifs" class="text-primary underline" target="_blank" rel="noopener">Protégez-vous：冬天離家的準備（法文）</a>。</p>`
      },
      {
        question: "房屋保險裡的“地表水”和“污水倒灌”，有什麼區別？",
        answer: `<p>房屋保單和公寓保單上，常見幾種和水有關的保障，意思不一樣：</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>污水倒灌（refoulement d'égout）：</strong>下水道或地基排水管（drain français）裡的水，倒流、溢出來。</li>
  <li><strong>地表水（eaux de surface）：</strong>比如大雨或融雪以後，地面上的積水滲進、流進屋裡。</li>
  <li><strong>河水氾濫（crue des eaux）：</strong>河流、湖泊漲水，漫到陸地上。保單上一般單獨列出來，不一定每個地址都能買到。</li>
</ul>

<p>據加拿大保險局（BAC）的 InfoAssurance 網站，這幾種水不會自動包括在基本的房屋保險裡，通常是另外加的附加保障（avenant）。您的保單有哪幾種、保額多少，以保單為準；不確定，請問您的經紀人。</p>

<p>來源：<a href="https://www.infoassurance.ca/comprendre-l-assurance-habitation/assurer-votre-habitation/les-protections-supplementaires/" class="text-primary underline" target="_blank" rel="noopener">InfoAssurance：附加保障（法文）</a>；<a href="https://www.ibc.ca/stay-protected/severe-weather-centre/flooding-and-insurance" class="text-primary underline" target="_blank" rel="noopener">加拿大保險局：水災與保險（英文）</a>。</p>`
      }
    ]
  }
];
