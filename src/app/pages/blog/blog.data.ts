/**
 * BLOG CONTENT: add each blog as one object in BLOG_POSTS.
 * Every post automatically gets: its own URL (/blog/<slug>), its own <title>, meta description and
 * keywords, a canonical tag equal to the page URL, Article + FAQ JSON-LD, and a card on /blog.
 * After adding posts run `npm run blog:sync` to add /blog and each post to prerender-routes.txt and
 * src/sitemap.xml, then rebuild.
 *
 * Images: put files in src/assets/images/blogs/ and reference them as '/assets/images/blogs/<file>'.
 * Body blocks (in order): h2 | h3 | p | ul | ol | img.
 * In any paragraph/list text, link to a page with  [anchor text](/health-insurance-plans).
 * The page H1 is `title`.
 */
export type BlogBlock =
  | { type: 'h2' | 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'img'; src: string; alt: string; caption?: string };

export interface BlogFaq { q: string; a: string; }

export interface BlogPost {
  slug: string;              // URL part: lowercase-with-hyphens, never change after publishing
  title: string;             // H1 shown on the page
  metaTitle: string;         // <title>, ideally under 60 chars incl. "| OneInsure"
  metaDescription: string;   // ~150-160 chars
  keywords?: string;         // comma separated
  category: string;          // e.g. 'Health Insurance'
  excerpt: string;           // shown on the /blog list card
  image?: string;            // cover image, e.g. '/assets/images/blogs/waiting-period.webp'
  imageAlt?: string;
  datePublished: string;     // YYYY-MM-DD
  dateModified?: string;     // YYYY-MM-DD
  author?: string;           // defaults to 'OneInsure Team'
  readMinutes: number;
  body: BlogBlock[];
  faqs?: BlogFaq[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-choose-health-insurance-plan',
    title: 'How to Choose the Right Health Insurance Plan',
    metaTitle: 'How to Choose the Right Health Insurance Plan',
    metaDescription: 'How to choose a health insurance plan in India: cover amount, network hospitals, waiting periods, room rent, co-payment and a 10-point checklist.',
    keywords: 'how to choose health insurance plan, how to choose the best health insurance plan for family, health insurance checklist, how to compare health insurance plans',
    category: 'Health Insurance',
    excerpt: 'How much cover you need, what to check in a policy, how to compare plans and a 10-point checklist before you buy.',
    image: '/assets/images/blogs/how-to-choose-health-insurance-plan.jpg',
    imageAlt: 'Wooden family figures beside a red heart and a stethoscope on a table',
    datePublished: '2026-12-09',
    readMinutes: 7,
    body: [
      { type: 'p', text: '[Health insurance](/health-insurance-plans) is a major consideration for families. With differing costs and benefits on offer, it can be difficult to determine the most suitable insurance.' },
      { type: 'p', text: 'Consider healthcare needs when selecting health insurance. Age, family make-up, medical history and favourite healthcare providers can all affect the health insurance that is most suitable for you.' },
      { type: 'p', text: 'This guide provides advice on how to select suitable health insurance. It also shows how to analyse the benefits of different policies to ensure that your healthcare needs can be met in the future.' },

      { type: 'h2', text: 'What Should You Look for in a Health Insurance Policy?' },
      { type: 'p', text: 'Your health insurance should provide suitable healthcare benefits and be affordable in the long term. Key elements to consider are:' },
      { type: 'ul', items: [
        'Inpatient hospital care – this covers the cost of accommodation, and medical and nursing care.',
        'Outpatient care – this covers the cost of particular outpatient care.',
        'Pre and post inpatient care – this relates to healthcare costs incurred before and after hospital admission within defined time-frames.',
        'Reinstatement – this is where the insured sum can be restored in line with policy terms.',
        'Co-payment and deductible – this is the proportion of healthcare costs for which you are personally liable.'
      ] },
      { type: 'p', text: 'Considering these aspects can further inform you about the real-world suitability of a policy, in addition to the benefits it provides.' },

      { type: 'h2', text: 'How Much Health Insurance Cover Do You Actually Need?' },
      { type: 'p', text: 'There is no universal level of required health insurance cover. Factors to consider when determining your required level of cover include:' },
      { type: 'ul', items: [
        'Local healthcare costs.',
        'Family members and their ages.',
        'Medical history and healthcare needs.',
        'Preferred healthcare providers.',
        'Whether you already have employer sponsored health insurance.',
        'Your ability to afford unforeseen healthcare costs.'
      ] },
      { type: 'p', text: 'If you are selecting health insurance for your family then it is also wise to consider the potential for more than one hospital admission during the year. This is especially so if you are selecting a family floater policy.' },
      { type: 'p', text: 'Super top-up insurance can also be added to your policy. Again, this is subject to a deductible and in line with policy terms.' },

      { type: 'h2', text: 'Check the Cashless Hospital Network Near You' },
      { type: 'p', text: 'Good access to healthcare providers is an important consideration. Health insurers can pay for approved healthcare at cashless partner hospitals.' },
      { type: 'p', text: 'Whilst the number of cashless hospitals is a useful factor to consider, it is also important that an insurer has cashless agreements with hospitals in your local area and also those close to your place of work. Where appropriate, these should ideally also include favoured specialist hospitals.' },
      { type: 'p', text: 'You can search an insurer’s website to locate their current cashless hospital partners. As these can change, it is advisable to verify that cashless payment is available at hospitals where you intend to seek healthcare.' },
      { type: 'p', text: 'Cashless healthcare is still subject to approval, and will only cover approved healthcare costs in accordance with policy terms. Read more in our guide to the [health insurance claim process](/blog/health-insurance-claim-process).' },

      { type: 'h2', text: 'Waiting Periods and Exclusions: Read This Before You Buy' },
      { type: 'p', text: 'It is important to understand when your health insurance coverage will commence.' },
      { type: 'p', text: 'Waiting periods are set time-frames during which certain healthcare is not covered. Usually these apply to:' },
      { type: 'ul', items: [
        'Entry.',
        'Pre-existing medical condition.',
        'Particular medical conditions and/or procedures.',
        'Maternity (if relevant).'
      ] },
      { type: 'p', text: 'Exclusions are medical conditions, procedures and/or costs which are not covered.' },
      { type: 'p', text: 'Understanding these aspects of your health insurance will enable you to better understand your coverage. Always provide your insurer or insurance adviser with accurate information regarding your medical history. Where necessary, discuss this information further.' },

      { type: 'h2', text: 'How to Compare Health Insurance Plans Without Getting Confused' },
      { type: 'p', text: 'Following the identification of your healthcare needs, you can effectively compare health insurance policies.' },
      { type: 'p', text: 'Initially, filter policies to those offering comparable levels of cover. Then analyse them in terms of cost, inpatient care, accommodation and waiting periods. Additionally, consider co-payment levels.' },
      { type: 'p', text: 'Two policies may both provide the same level of cover (for example, ₹10 lakh). However, they can still differ in relation to the type of accommodation they cover, reinstatement terms and co-payment levels. Such differences can in turn affect the cost of inpatient care.' },
      { type: 'p', text: 'If you are seeking to compare health insurance policies, in addition to company promotional material, you should analyse policy terms and obtain a copy of the Customer Information Sheet (CIS).' },

      { type: 'h2', text: 'Health Insurance Buying Mistakes People Make' },
      { type: 'p', text: 'Careful analysis can ensure that you optimally utilise your health insurance.' },
      { type: 'ul', items: [
        'Postponing selection – Earlier selection can enable you to begin fulfilling relevant waiting periods more swiftly.',
        'Depending solely on employer sponsored health insurance – Consider whether this will remain suitable for you if you change jobs or retire.',
        'Failure to recognise procedure specific coverage – In some cases, there may be specific maximum levels of cover for particular procedures, even though the overall level of cover is set.',
        'Choosing unwarranted extra benefits – Additional benefits should be selected in line with your healthcare needs.',
        'Concerned solely with present healthcare and financial needs – Consider how the healthcare and financial needs of yourself and family may change in the future.'
      ] },
      { type: 'p', text: 'Ideally, your health insurance should continue to be suitable as your situation changes.' },

      { type: 'h2', text: 'Health Insurance Checklist: 10 Things to Confirm Before You Buy' },
      { type: 'p', text: 'Review the following points to ensure that you select suitable health insurance:' },
      { type: 'ol', items: [
        'Suitable level of cover.',
        'Inpatient and outpatient care coverage.',
        'Access to favoured cashless hospitals.',
        'Waiting periods.',
        'Exclusions and procedure specific coverage.',
        'Accommodation limitations and permitted accommodation types.',
        'Co-payment and deductible levels.',
        'Reinstatement and accumulation bonuses.',
        'Renewal and cost.',
        'Claim processes and support services.'
      ] },
      { type: 'p', text: 'With OneInsure, not only can you investigate, analyse and select health insurance in line with your needs, but you can also benefit from expert advisory and claims support both at and after selection. You can also read our guide to the [best health insurance in India](/blog/best-health-insurance-in-india).' }
    ],
    faqs: [
      { q: 'How do I choose the best health insurance plan for my family?', a: 'To identify the most suitable health insurance for your family in India, firstly analyse the age, medical history and healthcare needs of each family member. Then compare policies with reference to cover, cashless hospital partners, waiting periods and cost.' },
      { q: 'How much health insurance cover is enough?', a: 'Factors to bear in mind include local healthcare costs, family make-up, existing health insurance and financial status. Both current and future healthcare needs should be analysed.' },
      { q: 'Which is better, family floater or individual health insurance?', a: 'A family floater policy offers joint cover for family members within one insured sum. Individual health insurance, by contrast, provides separate cover for each person. The most appropriate type of health insurance will depend on age, healthcare needs and finances.' },
      { q: 'What should I check before buying health insurance online?', a: 'Investigate an insurer’s reputation, together with its benefits, exclusions, waiting periods, cashless hospital partners and costs. Analyse policy terms and obtain a copy of the Customer Information Sheet.' }
    ]
  },
  {
    slug: 'best-health-insurance-in-india',
    title: 'Best Health Insurance in India',
    metaTitle: 'Best Health Insurance in India: Plan Types & How to Pick',
    metaDescription: 'Find the best health insurance plan in India. See plan types, who each suits, key features like waiting periods and room rent, and how to shortlist.',
    keywords: 'best health insurance in india, best mediclaim policy in india, how to choose health insurance',
    category: 'Health Insurance',
    excerpt: 'How to choose the right health plan: policy types, claim process, a comparison checklist and common mistakes to avoid.',
    image: '/assets/images/blogs/best-health-insurance-in-india.jpg',
    imageAlt: 'Wooden blocks with health icons such as a stethoscope, heart and medical kit stacked into a pyramid',
    datePublished: '2026-12-09',
    readMinutes: 7,
    body: [
      { type: 'p', text: 'While price and level of cover are important considerations, it is also crucial to ensure that your [health insurance](/health-insurance-plans) meets your healthcare and financial needs and those of your family.' },
      { type: 'p', text: 'As there are a number of insurers each offering different healthcare benefits and policy features, some research is typically needed to determine which health insurance options are most suitable. For example, a policy that is appropriate for a young person may not be ideal for someone who has children and/or elderly parents.' },
      { type: 'p', text: 'Understanding how to choose a health insurance policy will allow you to analyse and assess a policy’s healthcare provision.' },

      { type: 'h2', text: 'What makes a health insurance plan the best for you' },
      { type: 'ul', items: [
        'Ensure that the level of cover is suitable for you, based on your healthcare needs and those of your family, as well as your age.',
        'Analyse the healthcare benefits provided including inpatient, day care and pre- and post inpatient care.',
        'Investigate the waiting period for pre-existing healthcare conditions and for particular healthcare treatments.',
        'Ascertain whether there are limitations on the types of hospital accommodation that can be claimed for.',
        'Understand the level of self-advance that may apply for healthcare.',
        'Determine a price that is financially viable for you in the long term.'
      ] },
      { type: 'p', text: 'Striking the correct balance between good value and suitable cover is key when deciding on health insurance.' },

      { type: 'h2', text: 'Types of health insurance plans in India' },
      { type: 'p', text: 'Different health insurance policies are available to meet differing healthcare and financial needs. Exploring the various policy types can therefore prove valuable.' },
      { type: 'h3', text: 'Individual health insurance' },
      { type: 'p', text: 'This type of health insurance provides an individual level of cover. It is appropriate for those wishing to obtain personal healthcare provision.' },
      { type: 'h3', text: 'Family floater health insurance' },
      { type: 'p', text: 'This policy allows members of a family to share one level of cover during the duration of the policy. It can be a good solution for families wanting to consolidate healthcare provision.' },
      { type: 'h3', text: 'Senior citizen health insurance' },
      { type: 'p', text: 'Health insurance policies have been developed to cater for the healthcare needs of the older population. Again, the healthcare benefits, waiting periods, self-advance and eligibility criteria can differ between policies.' },
      { type: 'h3', text: 'Critical illness insurance' },
      { type: 'p', text: 'Typically, this type of insurance provides a fixed payout upon confirmation that the insured has suffered from a named critical illness (depending on policy terms). This can then be used to help towards both healthcare and other financial costs. See our [critical illness plans](/critical-illness-plans).' },
      { type: 'h3', text: 'Top-up and super top-up health insurance' },
      { type: 'p', text: 'Both of these provide supplementary cover for healthcare costs that go beyond a defined self-advance level. Whereas a standard top-up generally applies the self-advance level to each claim, a super top-up evaluates the total of allowable healthcare costs incurred throughout the policy duration.' },

      { type: 'h2', text: 'Claim process and network hospitals' },
      { type: 'p', text: 'When seeking the ideal mediclaim policy in India, it is useful to assess how your insurer enables and processes claims for healthcare.' },
      { type: 'p', text: 'Hospitals that are part of an insurer’s hospital network can provide cashless healthcare for approved healthcare costs. It can therefore be advantageous to verify that favoured hospitals are within an insurer’s network.' },
      { type: 'p', text: 'Generally, health insurance claims can be processed in one of two ways:' },
      { type: 'ul', items: [
        'Cashless – The insurer pays the hospital directly for approved healthcare costs.',
        'Reimbursement – You first pay for healthcare at a hospital and can then claim reimbursement from your insurer for allowable healthcare costs.'
      ] },
      { type: 'p', text: 'Cashless healthcare can also be accessed at some hospitals that are not part of an insurer’s network, although this will depend on the relevant hospital and insurer arrangements.' },
      { type: 'p', text: 'Investigating an insurer’s claims process, together with its requirements for supporting evidence, hospital network and customer service can enhance your health insurance experience. Read our guide to the [health insurance claim process](/blog/health-insurance-claim-process).' },

      { type: 'h2', text: 'Health insurance comparison checklist' },
      { type: 'p', text: 'It can be helpful to compare health insurance policies based on common factors. When deciding on a health insurance policy, you could analyse policies with reference to:' },
      { type: 'ul', items: [
        'Healthcare benefits – The healthcare treatments, services and costs that are covered.',
        'Exclusions – Those healthcare treatments, services and costs that are not covered.',
        'Waiting periods – The waiting periods that apply for particular healthcare treatments and pre-existing healthcare conditions.',
        'Replenishment – Whether and on what basis the level of cover can be restored.',
        'No claim concessions – Whether and what form of extra cover or service is provided for periods where no claims have been made.',
        'Renewal – Assess the renewal arrangements and long-term financial viability of a policy.',
        'Extra benefits – Investigate additional healthcare provision, such as health screenings, maternity and out-patient care where available.',
        'Customer service and claiming support – Evaluate the ease of accessing customer and claiming support.'
      ] },
      { type: 'p', text: 'Analyzing the Customer Information Sheet (CIS), alongside the policy, can further assist in analysing a policy’s healthcare provision.' },

      { type: 'h2', text: 'Common mistakes when buying health insurance' },
      { type: 'p', text: 'An informed approach to health insurance selection includes an awareness of factors that can affect your health insurance in the future.' },
      { type: 'h3', text: 'Focusing solely on price' },
      { type: 'p', text: 'In addition to price, analyse the healthcare benefits and terms of policies to fully ascertain their value.' },
      { type: 'h3', text: 'Failure to recognise future healthcare needs' },
      { type: 'p', text: 'Consider how your family circumstances, age and potential healthcare costs may evolve and ensure that your health insurance reflects these factors.' },
      { type: 'h3', text: 'Neglecting current work-related health insurance' },
      { type: 'p', text: 'Analyse the health insurance benefits that your employer provides and assess whether supplementary personal health insurance could further enhance your healthcare provision.' },
      { type: 'h3', text: 'Failure to correctly convey healthcare information' },
      { type: 'p', text: 'Ensure that you provide accurate details of your past, present and existing healthcare circumstances.' },
      { type: 'h3', text: 'Disregarding policy terms' },
      { type: 'p', text: 'Take time to analyse policy terms such as waiting periods, exclusions, hospital accommodation limitations and self-advance.' },
      { type: 'p', text: 'Having an awareness of your healthcare needs and thoroughly comparing health insurance options can facilitate the identification of an appropriate policy. Furthermore, expert advice can support your understanding of health insurance policies and enable you to decide on the most appropriate option for your situation.' }
    ],
    faqs: [
      { q: 'Which is the best health insurance plan in India?', a: 'As people differ in terms of age, healthcare history, family needs, favoured hospitals and financial resources, there is no universally best health insurance policy.' },
      { q: 'What should I check before buying a health insurance plan?', a: 'Investigate a policy’s level of cover, healthcare benefits, exclusions, waiting periods, hospital network, self-advance and claims process.' },
      { q: 'Can I buy health insurance if I have a pre-existing condition?', a: 'Yes. However, an insurer’s underwriting process, waiting periods and policy terms will all affect whether someone with a pre-existing healthcare condition is able to obtain and is covered by health insurance. It is important that you correctly communicate your healthcare information.' },
      { q: 'How can OneInsure help me choose a health insurance plan?', a: 'OneInsure can advise you on your healthcare needs. It can also compare health insurance policies from a range of insurers and analyse policy healthcare benefits and terms. Personalised advice, plus policy management and claiming support are also available from OneInsure advisors to further support you in making well informed health insurance decisions.' }
    ]
  },
  {
    slug: 'health-insurance-claim-process',
    title: 'Health Insurance Claim Process',
    metaTitle: 'Health Insurance Claim Process: Cashless & Reimbursement',
    metaDescription: 'Health insurance claim process in India: cashless and reimbursement steps, documents needed, IRDAI time limits and what to do if a claim is rejected.',
    keywords: 'health insurance claim process, cashless claim, reimbursement claim, cashless vs reimbursement claim, health insurance claim documents, how to claim health insurance',
    category: 'Health Insurance',
    excerpt: 'Cashless vs reimbursement claims, step-by-step processes, the documents you need and how long a claim takes.',
    image: '/assets/images/blogs/health-insurance-claim-process.jpg',
    imageAlt: 'Family member submitting documents at a hospital insurance desk for a health insurance claim',
    datePublished: '2026-12-09',
    readMinutes: 6,
    body: [
      { type: 'p', text: 'As well as dealing with the emotional impact of a health issue, people may also worry about the costs involved. [Health insurance](/health-insurance-plans) can help to alleviate these costs and so it is important to be aware of the health insurance claims process.' },

      { type: 'h2', text: 'Cashless vs reimbursement claim: which one applies to you' },
      { type: 'p', text: 'Health insurance can be used to make cashless and/or reimbursement claims, depending on the policy and hospital.' },
      { type: 'h3', text: 'Cashless Claim' },
      { type: 'p', text: 'Your insurer settles eligible medical bills with the hospital, while you bear any costs that fall outside your policy coverage, e.g. excess charges.' },
      { type: 'ul', items: [
        'Payer: Insurance company.',
        'Hospital: Hospitals within the insurance company’s network (including cashless hospitals).',
        'Documents: Usually arranged by hospital.',
        'Recipient: Hospital.'
      ] },
      { type: 'h3', text: 'Reimbursement Claim' },
      { type: 'p', text: 'You first pay for your hospital expenses and then claim back those expenses which have been agreed by your insurance company.' },
      { type: 'ul', items: [
        'Payer: You.',
        'Hospital: Hospitals which are approved under your insurance policy.',
        'Documents: Claim and relevant documentation.',
        'Recipient: You, for the agreed expenses.'
      ] },
      { type: 'p', text: 'Both cashless and reimbursement claims enable people to claim back for health related expenses. Depending on the hospital, insurance policy and availability of cashless facilities, you may be able to use either of these options.' },
      { type: 'img', src: '/assets/images/blogs/cashless-vs-reimbursement-claim.svg', alt: 'Chart showing the difference between cashless and reimbursement health insurance claims', caption: 'Cashless vs reimbursement claim at a glance' },

      { type: 'h2', text: 'Cashless claim process, step by step' },
      { type: 'p', text: 'A cashless claim involves the hospital, insurance company and (where applicable) Third Party Administrator (TPA).' },
      { type: 'h3', text: 'Step 1: Verify that the hospital is cashless approved' },
      { type: 'p', text: 'This can usually be done online or by contacting your insurance company.' },
      { type: 'h3', text: 'Step 2: Notify your insurance company' },
      { type: 'p', text: 'If you are going into hospital, notify your insurance company in good time. If it is an emergency, seek medical attention at hospital and then notify your insurance company as soon as reasonably possible.' },
      { type: 'h3', text: 'Step 3: Request pre-authorisation' },
      { type: 'p', text: 'At the hospital’s insurance office, present your health insurance and ID. The hospital then submits a pre-authorisation request which includes their diagnosis for you, proposed treatment and an estimate of costs.' },
      { type: 'h3', text: 'Step 4: Receive cashless authorisation' },
      { type: 'p', text: 'The insurance company reviews the pre-authorisation request in accordance with your insurance policy and terms. Once they have given authorisation, agreed health related expenses can then be settled via the cashless facility.' },
      { type: 'h3', text: 'Step 5: Post-treatment hospital processes' },
      { type: 'p', text: 'Following your treatment, the hospital sends your hospital bill and relevant health information to your insurance company. The insurer settles the approved medical costs directly with the hospital. You remain responsible for expenses which are not covered by your insurance.' },

      { type: 'h2', text: 'Reimbursement claim process' },
      { type: 'p', text: 'You can file a reimbursement claim if the cashless facility is unavailable or you have already covered the medical expenses yourself. Below are the steps for submitting a reimbursement claim:' },
      { type: 'h3', text: 'Step 1: Notify your insurance company / TPA' },
      { type: 'p', text: 'Notify your insurance company or TPA of your hospital admission and obtain a reference number for your claim.' },
      { type: 'h3', text: 'Step 2: Pay for your hospital expenses' },
      { type: 'p', text: 'Pay for your hospital expenses and retain hospital bills, receipts and health related information.' },
      { type: 'h3', text: 'Step 3: Submit your reimbursement claim' },
      { type: 'p', text: 'Complete a reimbursement claim using the relevant portal for your insurance company. Include relevant claim and banking details and any pertinent documentation.' },
      { type: 'h3', text: 'Step 4: Review the claim' },
      { type: 'p', text: 'Your insurer assesses the medical treatment you received, the costs involved and your policy terms before deciding how much of the expense is eligible for reimbursement. A reimbursement claim can be submitted where cashless is not available and/or where you have already paid for health related expenses.' },
      { type: 'h3', text: 'Step 5: Receive reimbursement' },
      { type: 'p', text: 'On approval of your claim, the relevant reimbursement amount will be transferred to your designated bank account.' },
      { type: 'p', text: 'If your insurance policy covers pre- and post-hospital treatment, you can also claim reimbursement for suitable consultations, tests and medication within appropriate time periods.' },

      { type: 'h2', text: 'Documents you need for a health insurance claim' },
      { type: 'p', text: 'Good record-keeping of your health insurance and health related information can be of benefit when submitting a health insurance claim. Although the particular documentation required may differ between insurance companies and claim type, typically you may be asked to present:' },
      { type: 'ul', items: [
        'Health insurance policy number or card.',
        'Identification (normally government issued).',
        'Claim form (as appropriate).',
        'Hospital discharge details.',
        'Hospital bills and receipts.',
        'Prescriptions and reports.',
        'Pharmacy bills (incorporating relevant prescriptions).',
        'Bank details (for reimbursement).',
        'Accident details (where relevant).'
      ] },
      { type: 'p', text: 'Insurance companies and TPAs are required by IRDAI to obtain hospital related information directly from hospitals following notification of a claim. Nevertheless, it can also be of value to personally record information, so that you can track and refer to expenses.' },

      { type: 'h2', text: 'How long a claim takes' },
      { type: 'p', text: 'As mentioned, this can vary for cashless authorisation and reimbursement claims. The Insurance Regulatory and Development Authority of India (IRDAI) has specified time limits to ensure that health insurance claims are processed efficiently.' },
      { type: 'ul', items: [
        'Cashless Authorisation: Must be decided on within 1 hour of a pre-authorisation request.',
        'Discharge Authorisation: Must be decided on within 3 hours of receipt of a hospital’s pre-authorisation request.',
        'Reimbursement Claim: Must be decided on within 15 days of a claim being submitted.'
      ] },
      { type: 'p', text: 'These time limits are detailed within the 2024 IRDAI guidelines.' },
      { type: 'p', text: 'Quickly notifying your insurance company of a claim, providing them with correct information and following up on your claim can all help to facilitate the claims process.' },
      { type: 'p', text: 'Being aware of the health insurance claims procedure means that you can more effectively focus on your health and recovery during treatment.' }
    ],
    faqs: [
      { q: 'What is the difference between a cashless and a reimbursement claim?', a: 'With a cashless claim, the insurance company pays the hospital for agreed health related expenses. For a reimbursement claim, you first pay for your health related expenses and then claim back those expenses which have been agreed by your insurance company having had your claim reviewed.' },
      { q: 'Which documents are needed for a health insurance claim?', a: 'Generally, health insurance, identification, hospital bills, discharge details and health reports are all needed. Bank details may also be required for reimbursement. Again, requirements will differ between insurance companies and claim type.' },
      { q: 'How long does a health insurance claim take?', a: 'In accordance with IRDAI guidelines, cashless authorisation should be decided on within 1 hour, discharge authorisation within 3 hours of a hospital’s pre-authorisation request and reimbursement claims should be decided on within 15 days of being submitted.' },
      { q: 'How can OneInsure help me with my claim?', a: 'OneInsure can provide and support with reimbursement claims. We can also provide and support with cashless authorisation and follow-up for both claim types. Our team can support you through the claims process and communicate with your insurance company. As ever, claim approval and reimbursement will depend on your insurance company’s review and your insurance policy.' }
    ]
  },
  // Add blogs here. Template:
  // {
  //   slug: 'my-post-slug', title: 'H1', metaTitle: '... | OneInsure', metaDescription: '...', keywords: 'a, b',
  //   category: 'Health Insurance', excerpt: '...', image: '/assets/images/blogs/my-post.webp', imageAlt: '...',
  //   datePublished: '2026-12-10', readMinutes: 4,
  //   body: [{ type: 'p', text: '...[link](/health-insurance-plans)' }, { type: 'h2', text: '...' }],
  //   faqs: [{ q: '...', a: '...' }]
  // }
];

export const findPost = (slug: string) => BLOG_POSTS.find(p => p.slug === slug);
