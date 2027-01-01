// FAQ content (en). Items are matched across languages by position; see ./index.ts.
export const faqGroups = [
  {
    title: "Basic Concepts and Coverage Structure",
    items: [
      {
        question: "What is the overall structure of Quebec auto insurance? What do the government and commercial insurers each cover?",
        answer: `<p>Quebec operates under a model of "government-covered personal injury + commercial company-covered vehicle/property damage."</p>

<p><strong>Personal Injury:</strong><br>
Regardless of who is at fault, personal injuries (injury, disability, death) from traffic accidents in Quebec are covered by the provincial government's automobile insurance association, SAAQ (Société de l'assurance automobile du Québec).</p>

<p><strong>Vehicle and Property Damage:</strong><br>
Covered by commercial insurance companies, including damage to your own vehicle and property damage to third parties (e.g., hitting someone else's car or house).</p>`
      },
      {
        question: "How are \"One-Way\" and \"Two-Way\" insurance understood in Quebec?",
        answer: `<p>These are colloquial terms, not official terminology.</p>

<p><strong>One-Way (Third-Party Liability):</strong><br>
Usually refers to purchasing only the legally mandatory Third-Party Liability (Civil Liability) insurance.<br>
This coverage primarily pays for property damage to others, with a statutory minimum coverage typically quite high (e.g., 2 million CAD).<br>
If you injure someone while driving outside Quebec (e.g., in Ontario or the US), this coverage applies.</p>

<p><strong>Special case:</strong><br>
In Quebec, if you have only "One-Way" insurance and are completely not at fault in an accident and the other party can be found, your insurance company will typically cover your vehicle damage.</p>

<p><strong>Two-Way (Full Coverage):</strong><br>
Usually refers to having Third-Party Liability insurance plus coverage for your own vehicle damage, primarily including Collision and Comprehensive coverage.</p>`
      },
      {
        question: "What are the \"Three Major Coverages\" and \"Three Minor Coverages\"?",
        answer: `<p><strong>Three Major Coverages:</strong></p>
<ol class="ml-6 space-y-2">
  <li><strong>Civil Liability (Third-Party Liability):</strong><br>
  Covers property damage to third parties.</li>

  <li><strong>Collision (Perils of Collision):</strong><br>
  Covers damage to your vehicle in "at-fault" or "partially at-fault" collision accidents.<br>
  Requires paying a deductible.<br>
  If you're "not at fault," you typically don't pay the deductible.<br>
  Maximum claim is the vehicle's market value (depreciated value) at the time of the accident.</li>

  <li><strong>Comprehensive (Specified Perils):</strong><br>
  Covers vehicle damage from non-collision causes, primarily including: theft, vandalism, glass breakage, fire, flood, hail, etc.<br>
  Also requires paying a deductible.</li>
</ol>

<p><strong>Three Minor Coverages (usually endorsements):</strong></p>
<ol class="ml-6 space-y-2">
  <li><strong>Towing:</strong><br>
  Specifically refers to the cost of towing your vehicle to a repair shop after an accident.<br>
  This differs from roadside assistance for vehicle breakdowns (e.g., out of gas, dead battery).</li>

  <li><strong>Loss of Use (Rental Car):</strong><br>
  Coverage for a replacement vehicle while your car is being repaired after an accident.<br>
  Usually has daily limits and maximum duration (e.g., not exceeding three months).</li>

  <li><strong>Accident Benefits:</strong><br>
  Small supplemental payments for personal injuries in a car accident, for example, providing $2,000, $10,000, or $15,000 based on the level of injury, disability, or death.</li>
</ol>`
      },
      {
        question: "What is \"Replacement Cost Endorsement\" for new vehicles?",
        answer: `<p>This is an additional endorsement (Endorsement 43) that must be purchased separately.</p>

<p>If your new car is totaled (stolen or written off) during the policy period, the insurance company will pay for a replacement new vehicle of the same model, rather than paying the depreciated market value.</p>`
      },
      {
        question: "What are the policy, the proof of insurance and the bill?",
        answer: `<p>Three insurance documents are often confused in Quebec:</p>

<ol class="ml-6 space-y-2">
  <li><strong>Policy:</strong><br>
  The complete insurance contract. It sets out the insured vehicle, the owner and the listed drivers, and the scope of coverage and deductibles.<br>
  The owner's name should match the vehicle registration. The owner and the driver are not the same thing: the drivers are listed in the contents of the policy.</li>

  <li><strong>Proof of insurance:</strong><br>
  Shows that the vehicle is insured for the current period. It should be carried in the vehicle while driving.</li>

  <li><strong>Bill:</strong><br>
  Shows how much is due for this payment period, and when it is due.</li>
</ol>

<p>To know what is covered, read the policy. A document you do not understand can be shown to your broker.</p>`
      },
      {
        question: "Changing cars or getting a new one: what does insurance involve?",
        answer: `<p>When you change cars or get a new one, insurance involves three steps:</p>

<ol class="ml-6 space-y-2">
  <li><strong>Before you pick up the car:</strong> tell your broker the details of the new car, such as the make, model and VIN, and say whether it is added to your policy or replaces a car. The owner's name must match the vehicle registration.</li>
  <li><strong>Before the new car goes on the road:</strong> it must already be insured. This is a Quebec requirement, and it applies to every car on the road.</li>
  <li><strong>When the old car is no longer used:</strong> tell your broker, and cancel it the way your insurer requires.</li>
</ol>`
      },
      {
        question: "How do I cancel a policy, or remove one car?",
        answer: `<p>In Quebec, a car insurance policy renews automatically at expiry if you do not respond. Practice varies for home insurance: check your policy. If you want to cancel, you must take the steps yourself.</p>

<ol class="ml-6 space-y-2">
  <li><strong>Written request:</strong> send a written request that gives the policy number, what is being cancelled and the start date, signed and dated.</li>
  <li><strong>Removing one car:</strong> this is not cancelling the whole policy. The other cars must stay insured.</li>
  <li><strong>Before you cancel:</strong> ask your broker what the steps are and on what date the change takes effect, and whether there is a charge for cancelling early.</li>
</ol>`
      }
    ]
  },
  {
    title: "Liability and Claims Rules",
    items: [
      {
        question: "After a vehicle collision, which insurance company pays?",
        answer: `<p>In Quebec, the "Direct Compensation" principle applies.</p>

<p>Regardless of who is at fault, each insurance company pays its own clients: your vehicle damage is covered by your own insurance company.<br>
This simplifies the process - you don't need to deal directly with the other party's insurance company.</p>

<p>Fault is determined by the insurance company's claims adjuster:</p>

<ul class="ml-6 space-y-2">
  <li>If a Joint Report (Constat à l'amiable) was filled out, fault is based on that report.</li>
  <li>If there is no joint report, fault is based on the police report number issued by the police.</li>
  <li>If this information is missing, the claims adjuster needs to contact the other driver to confirm what actually happened.</li>
</ul>`
      },
      {
        question: "If I only have \"One-Way\" (Third-Party Liability) insurance, will my vehicle damage be covered?",
        answer: `<p><strong>If you are at fault:</strong><br>
Your vehicle damage is NOT covered; you must pay for repairs yourself.</p>

<p><strong>If you are not at fault:</strong><br>
In Quebec, if the responsible party can be clearly identified, your insurance company WILL cover your vehicle damage.</p>

<p><strong>Hit-and-run:</strong><br>
If you cannot identify the responsible party, having only "One-Way" insurance typically means NO coverage.</p>`
      },
      {
        question: "How does the deductible work? How should I choose it?",
        answer: `<p>A deductible is the portion you must pay yourself when filing a claim.</p>

<p><strong>How it works:</strong><br>
The insurance company generally pays the repair cost minus the deductible. The deductible is usually used for Collision and Comprehensive coverage, and it may differ between coverages. The amount written on your policy is your deductible.</p>

<p><strong>Choosing:</strong><br>
How much to choose depends on your own situation. Ask a licensed broker.</p>`
      },
      {
        question: "Who is at fault in a collision on an icy road?",
        answer: `<p>Fault is determined by the insurers, not by the police. For a collision in Quebec between two or more vehicles whose owners are all identified, insurers use one common fault chart, found in the Direct Compensation Agreement (Convention d'indemnisation directe) drawn up by the <a href="https://gaa.qc.ca/fr/convention-dindemnisation-directe/en-bref/" target="_blank" rel="noopener noreferrer" class="text-primary underline">Groupement des assureurs automobiles (GAA)</a>.</p>

<ul class="ml-6 space-y-3">
  <li><strong>Weather and road surface:</strong> the chart states that, unless it provides otherwise, weather, visibility, speed and the condition of the road are not taken into account. An icy road is therefore not an excuse.</li>
  <li><strong>Rear-end collision in the same lane:</strong> under the chart, the driver who hits the vehicle ahead from behind is fully at fault. Other rules apply when the vehicle ahead is reversing, or in a chain collision.</li>
  <li><strong>Traffic law:</strong> section 330 of the <a href="https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-24.2" target="_blank" rel="noopener noreferrer" class="text-primary underline">Highway Safety Code</a> requires drivers to slow down when the road is slippery or not completely cleared; section 335 requires a prudent and reasonable following distance, considering speed, traffic, weather and the condition of the road.</li>
</ul>

<p>These are general rules. Fault in a specific accident is determined by the insurer after its investigation.</p>`
      }
    ]
  },
  {
    title: "Accident Handling and Claims Process",
    items: [
      {
        question: "What should I do first after a minor accident?",
        answer: `<ol class="ml-6 space-y-3">
  <li><strong>Ensure safety:</strong><br>
  Check for injuries.<br>
  If there are any, immediately call 911.</li>

  <li><strong>Take photos:</strong><br>
  As long as it is safe to do so, before moving vehicles, photograph the relative positions of vehicles, collision points, license plates, and scene environment.</li>

  <li><strong>Move to safety:</strong><br>
  Move vehicles to the roadside or other safe location to avoid blocking traffic.</li>

  <li><strong>Exchange information:</strong><br>
  Exchange driver's licenses, vehicle registration documents, and proof of insurance with the other driver, and record their phone number.</li>

  <li><strong>Complete accident report:</strong><br>
  Fill out a Joint Report (Constat à l'amiable) together with the other party.<br>
  Even if there's a dispute, each fills out their own section.<br>
  Keep this form in your car.<br>
  No need to wait for police (unless there are injuries or serious disputes).</li>

  <li><strong>Contact insurance company:</strong><br>
  Report to your insurance company as soon as possible.</li>
</ol>

<p><strong>Tip:</strong> Install a dashcam in your car. After an accident, the footage can serve as evidence, especially when fault is disputed.</p>`
      },
      {
        question: "What should I do if the other party flees the scene?",
        answer: `<ol class="ml-6 space-y-3">
  <li><strong>Report it to the police as soon as possible:</strong><br>
  Call 911 if someone is hurt or it is an emergency; otherwise contact your local police (in Montreal, your neighbourhood station or the police service's online report). Keep the report number.</li>

  <li><strong>Contact your insurer:</strong><br>
  Tell your insurer or broker as soon as possible and give them the police report number. Describe what happened accurately.</li>

  <li><strong>Applying to the SAAQ:</strong><br>
  If your policy does not include coverage for hit-and-run damage and the other driver cannot be identified, you may be able to apply to the SAAQ for compensation for property damage if you meet its conditions: report to the police within 48 hours, apply within 60 days, and do not repair the car before the SAAQ has assessed it. <a href="https://saaq.gouv.qc.ca/accident-route/delit-fuite" class="text-primary underline" target="_blank" rel="noopener">See all of the SAAQ's conditions (French)</a></li>
</ol>

<p>How the damage to your car is handled depends on your policy and your insurer's decision.</p>`
      },
      {
        question: "Must I use the insurance company's designated repair shop?",
        answer: `<p>Not mandatory.</p>

<p><strong>Designated shop:</strong><br>
The process is usually faster and smoother, with convenient rental car arrangements.<br>
You only pay the deductible (if any); the shop and insurance company settle directly.</p>

<p><strong>Your choice:</strong><br>
You need to notify the insurance company first and wait for an adjuster to go to your chosen shop for damage assessment.<br>
If the shop's quote is higher than the insurance company's estimate, you may need to pay the difference yourself.</p>`
      }
    ]
  },
  {
    title: "Drivers and Usage Scenarios",
    items: [
      {
        question: "Who should be listed as drivers on the policy?",
        answer: `<p>Besides the vehicle owner (primary driver), anyone who regularly or periodically uses the vehicle should be declared as an additional driver.</p>

<p>This includes: spouses or common-law partners, children of driving age living at home, and even roommates who regularly share the vehicle.</p>

<p><strong>Important:</strong><br>
Spouses must be properly declared even if not living at the same address, if they share a vehicle.<br>
Conversely, friends (roommates) living together who share a vehicle can be added to the same policy.<br>
Failure to declare accurately may result in claim denial or retroactive premium increases.</p>`
      },
      {
        question: "If I lend my car to a friend and there's an accident, who is responsible?",
        answer: `<p>The responsibility chain typically is:</p>

<ol class="ml-6 space-y-2">
  <li><strong>First responsible party:</strong> The vehicle owner's insurance company.<br>
  The accident is recorded on the owner's policy, affecting the owner's future premiums and insurance record.</li>

  <li><strong>Second responsible party:</strong> The driver's (your friend's) own insurance company (if they have auto insurance).</li>

  <li><strong>Third responsible party:</strong> The driver pays out of pocket.</li>
</ol>

<p><strong>Recommendation:</strong><br>
To avoid affecting your own insurance record, if friends need long-term vehicle use, suggest they rent a car and purchase appropriate insurance.</p>`
      },
      {
        question: "Do I need to buy separate insurance when renting a car?",
        answer: `<p><strong>Non-Quebec residents:</strong><br>
Strongly recommended to purchase full coverage from the rental company.</p>

<p><strong>Quebec residents:</strong><br>
If your own vehicle has "full coverage" (including Collision and Comprehensive), your insurance usually extends to cover rental vehicles (please confirm with your insurance advisor beforehand).</p>`
      },
      {
        question: "If one spouse accidentally hits the other while driving, will insurance cover it?",
        answer: `<p>Yes.</p>

<p>Vehicle damage is covered by auto insurance, and personal injury is covered by SAAQ.</p>`
      }
    ]
  },
  {
    title: "Special Situations and Common Questions",
    items: [
      {
        question: "Will insurance cover an accident involving drunk driving?",
        answer: `<p>Third-party damage is usually COVERED, but the consequences are extremely serious:</p>

<p><strong>Criminal liability:</strong><br>
Facing license suspension, fines, or even imprisonment.</p>

<p><strong>Insurance consequences:</strong><br>
The insurance company will refuse to renew the following year, or mandate installation of an alcohol ignition interlock device.<br>
Once you have a refusal-to-renew record, obtaining coverage from other companies in the coming years will be very difficult and premiums will be extremely high.</p>`
      },
      {
        question: "In what situations will insurance companies refuse to pay claims?",
        answer: `<p>Mainly involving fraudulent behavior:</p>

<ol class="ml-6 space-y-2">
  <li><strong>Falsified policy:</strong> Providing false insurance application information.</li>
  <li><strong>Falsified license:</strong> Using invalid or forged driver's licenses.</li>
  <li><strong>False reporting:</strong> Lying about accident details, damage conditions, etc., when filing claims.</li>
</ol>

<p>If an adjuster discovers fraud during the claims process, they will directly cancel the policy and deny the claim.</p>`
      },
      {
        question: "What if I have bad credit and am refused by multiple insurance companies?",
        answer: `<p>If you are refused by five insurance companies consecutively, you can appeal to Quebec's Groupement des assureurs automobiles (GAA).</p>

<p>At that point, the fifth company that refused you must provide you with a policy, but coverage is very limited, typically only providing the legally required minimum Third-Party Liability coverage (e.g., $500,000).</p>`
      },
      {
        question: "Are dashcams useful?",
        answer: `<p>It may be useful.</p>

<p>When the parties disagree about how an accident happened, dashcam video can help explain what happened. It is one of the reference materials.</p>

<p>Many dashcams automatically overwrite old recordings, so save the video promptly after an accident. Whether to install one is your own decision. If you have questions, ask a licensed broker.</p>`
      },
      {
        question: "If I have 2 or more vehicles, can I insure only one?",
        answer: `<p>No.<br>
Every registered vehicle on the road must have insurance.</p>

<p>However, if a vehicle is planned for long-term non-use (e.g., over 60 days), you can contact the insurance company to suspend certain coverage (e.g., Collision) to reduce part of the premium.</p>`
      },
      {
        question: "If an accident occurs at a dealership or repair shop, who handles the claim?",
        answer: `<p>It depends on what happened:</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>The car, while in the garage's hands, causes damage to others (for example on a test drive): </strong>under section 6.9 of Quebec's standard automobile policy (Q.P.F. No. 1), the garage's liability insurance generally applies first; the owner's policy steps in only if the garage's insurance is insufficient.</li>
  <li><strong>The garage damages the car itself: </strong>according to the Office de la protection du consommateur (OPC), the garage may be held responsible. First ask it to cover the costs. If it refuses, you can have another mechanic evaluate the car's condition, then send the garage a formal notice.</li>
  <li><strong>The garage's own insurance (Garage Policy): </strong>this is commercial insurance bought by the garage. In the standard form (Q.P.F. No. 4), the liability coverage for damage to customers' vehicles is optional, so it varies from one garage to another.</li>
</ul>

<p>Who handles the claim depends on the circumstances and on each policy. If in doubt, ask your broker.</p>

<p>Sources: <a href="https://promutuelassurance.ca/sites/default/files/2025-01/fpq1_avenants_fr_01-2025.pdf" class="text-primary underline" target="_blank" rel="noopener">Q.P.F. No. 1 (French, January 15, 2025 version)</a>; <a href="https://www.promutuelassurance.ca/sites/default/files/2024-06/fpq4.pdf" class="text-primary underline" target="_blank" rel="noopener">Q.P.F. No. 4, garage form (French)</a>; <a href="https://www.opc.gouv.qc.ca/en/consumer/good-service/vehicle/repairing/in-case-of-problems-after-repair/garage-damage" class="text-primary underline" target="_blank" rel="noopener">OPC, vehicle damaged by the garage</a>.</p>`
      },
      {
        question: "Is it safe to drive an Ontario-plated car in Quebec?",
        answer: `<p>Theoretically legal, but there are some differences.</p>

<p>If an accident occurs, both personal injury and vehicle damage will be handled by the Ontario insurance company following Ontario rules.</p>

<p>In comparison, using Quebec plates and insurance means at least the personal injury portion benefits from Quebec SAAQ's unified coverage, with potentially clearer processes.</p>`
      }
    ]
  },
  {
    title: "Premiums and Influencing Factors",
    items: [
      {
        question: "How does filing a claim affect next year's premium?",
        answer: `<p>Impact from smallest to largest:</p>

<ol class="ml-6 space-y-2">
  <li>No accidents during the year.</li>
  <li>One accident but you were not at fault.</li>
  <li>One accident and you were at fault.</li>
  <li>Two or more accidents within one year.</li>
</ol>

<p>If you have two at-fault accidents within one year, the insurance company will very likely refuse to renew your policy, which will seriously affect your future insurance applications.</p>`
      },
      {
        question: "What factors significantly affect premiums?",
        answer: `<p>Common factors include:</p>

<ul class="ml-6 space-y-1 list-disc">
  <li>Age</li>
  <li>Marital status (mainly for young drivers)</li>
  <li>Driving record (violations/accidents)</li>
  <li>Insurance and driving experience</li>
  <li>Address (postal code risk area)</li>
  <li>Vehicle model and value</li>
  <li>Usage (commuting/commercial/recreational)</li>
  <li>Annual mileage</li>
  <li>Personal credit (requires consent to check and varies by company)</li>
</ul>`
      },
      {
        question: "How can I reasonably reduce premiums?",
        answer: `<ul class="ml-6 space-y-2 list-disc">
  <li>Choose appropriate deductible and coverage combinations (older cars can consider reducing vehicle damage coverage).</li>
  <li>Accurately declare primary drivers and usage to avoid retroactive increases.</li>
  <li>Maintain good driving and on-time payment records.</li>
  <li>Take advantage of multi-policy discounts (e.g., insuring both home and auto with the same company).</li>
  <li>Vehicles with anti-theft measures, parked in secure garages, or in low-risk postal code areas may all qualify for better rates.</li>
</ul>`
      },
      {
        question: "Which changes must I report to my insurer before renewal?",
        answer: `<p>Before renewal, the information on your policy must match your real situation. Tell your broker about these changes:</p>

<ul class="ml-6 space-y-1 list-disc">
  <li>moving or changing address, or a new driver in the household;</li>
  <li>a change in the distance to work or in the yearly kilometres driven, or modifications to the car;</li>
  <li>accidents, traffic tickets, or using the car to carry passengers or deliveries for pay.</li>
</ul>

<p>If anything changes, tell your broker promptly.</p>`
      },
      {
        question: "How do I pay my premium?",
        answer: `<p>There are three common ways to pay your premium:</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>Bill payment through online banking:</strong> usually you find the insurer in your online banking and enter your policy number as prompted;</li>
  <li><strong>The insurer's website or mobile app:</strong> you can pay there directly;</li>
  <li><strong>Automatic payments:</strong> you provide credit card details or a void cheque, and the insurer collects each payment on schedule.</li>
</ul>

<p>Not every insurer offers the same options; your broker can tell you which ones apply to your policy.</p>`
      }
    ]
  },
  {
    title: "Home Insurance",
    items: [
      {
        question: "Condo insurance: who insures what?",
        answer: `<p>In Quebec, a condominium (divided co-ownership) has two insurance policies: the syndicate's and each owner's own.</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>The syndicate insures the whole building:</strong> under article 1073 of the Civil Code of Québec, the syndicate must insure the entire building, private units included, for an amount that covers rebuilding it, evaluated at least every five years. It must also carry liability insurance for itself and its directors.</li>
  <li><strong>Your improvements are yours:</strong> improvements an owner made to the unit (for example better flooring or cabinets) that can be identified against the syndicate's description of the unit are excluded from the syndicate's insurance; they are generally insured by the owner's own policy.</li>
  <li><strong>Every owner must carry liability insurance:</strong> under article 1064.1 and the government regulation, the minimum is $1,000,000 in a building with fewer than 13 units and $2,000,000 with 13 or more.</li>
  <li><strong>The syndicate's deductible:</strong> it is normally paid from the syndicate's self-insurance fund (article 1071.1); if the loss was caused by an owner's fault, the syndicate can claim damages from that owner (article 1074.2).</li>
</ul>

<p>What each policy covers depends on its own wording; your broker can go through it with you.</p>

<p>Sources: <a href="https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991" class="text-primary underline" target="_blank" rel="noopener">Civil Code of Québec</a>; <a href="https://www.legisquebec.gouv.qc.ca/en/document/cr/CCQ,%20r.%204.1" class="text-primary underline" target="_blank" rel="noopener">Regulation respecting various measures relating to insurance of divided co-ownerships</a>.</p>`
      },
      {
        question: "Going away in winter: what should I do before leaving my home empty?",
        answer: `<p>The main worry with an empty home in winter is a frozen, burst pipe. Four things to do before you leave:</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>Shut off the main water valve: </strong>then open a tap to drain the pipes, and close it again. A plumber can help, including with the water heater. If your home has hot-water heating or a sprinkler system, ask a professional before shutting off the water.</li>
  <li><strong>Keep the heating on: </strong>CAA-Québec suggests keeping an unoccupied home between 10 and 15 °C.</li>
  <li><strong>Have someone check in: </strong>ask a person you trust to go inside regularly, clear the snow and collect the mail.</li>
  <li><strong>Read your home insurance policy: </strong>according to the Insurance Bureau of Canada, policies set out precautions to take when you are away for a certain number of days during the heating season, such as how often someone must visit. Requirements vary by insurer. CAA-Québec also suggests telling your insurer if the home will be unoccupied for more than 30 consecutive days.</li>
</ul>

<p>Your own policy wording prevails. If anything is unclear, ask your broker before you leave.</p>

<p>Sources: <a href="https://www.caaquebec.com/fr/conseils/preparer-un-voyage/aide-memoire-pour-securiser-la-maison-lors-d-une-absence-prolongee" class="text-primary underline" target="_blank" rel="noopener">CAA-Québec checklist for long absences (French)</a>; <a href="https://www.protegez-vous.ca/argent/absence-hiver-preparatifs" class="text-primary underline" target="_blank" rel="noopener">Protégez-vous, preparing for a winter absence (French)</a>.</p>`
      },
      {
        question: 'Home insurance: what is the difference between "surface water" and "sewer backup"?',
        answer: `<p>Home and condo policies often mention several kinds of water, and they do not mean the same thing:</p>

<ul class="ml-6 space-y-1 list-disc">
  <li><strong>Sewer backup: </strong>water that backs up or overflows from sewers or foundation (French) drains.</li>
  <li><strong>Surface water: </strong>for example water that collects on the ground after heavy rain or snowmelt, then seeps or flows into the building.</li>
  <li><strong>Overflowing rivers and lakes (flood, <em>crue des eaux</em>): </strong>water rising over dry land. It is generally listed separately, and may not be offered at every address.</li>
</ul>

<p>According to InfoAssurance, the Insurance Bureau of Canada's Quebec website, these risks are not automatically included in a basic home insurance contract; they are usually added by endorsement. Your policy shows which ones you have and for what amount. If in doubt, ask your broker.</p>

<p>Sources: <a href="https://www.infoassurance.ca/comprendre-l-assurance-habitation/assurer-votre-habitation/les-protections-supplementaires/" class="text-primary underline" target="_blank" rel="noopener">InfoAssurance, additional protections (French)</a>; <a href="https://www.ibc.ca/stay-protected/severe-weather-centre/flooding-and-insurance" class="text-primary underline" target="_blank" rel="noopener">Insurance Bureau of Canada, flooding and insurance</a>.</p>`
      }
    ]
  }
];
