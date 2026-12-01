import { LocationLandingPage } from './locationLandingPages';

export interface LocationGuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subSections?: Array<{ heading: string; body: string }>;
}

export interface LocationGuideData {
  heroTitle: string;
  heroSummary: string;
  regionalHighlight: string;
  sections: LocationGuideSection[];
  roadmapPhases: Array<{
    phase: string;
    title: string;
    description: string;
    toolLabel?: string;
    toolHref?: string;
  }>;
  safetyChecklist: string[];
  faqs: Array<{ q: string; a: string }>;
  wordCount: number;
}

interface StateProfile {
  economicContext: string;
  learnerProfile: string;
  commuteAdvantage: string;
}

const STATE_PROFILES: Record<string, StateProfile> = {
  Maharashtra: {
    economicContext:
      'As India’s commercial powerhouse stretching across Mumbai’s Dalal Street, Bandra-Kurla Complex (BKC), Thane industrial belts, Pune’s IT corridors, and Nagpur’s central logistics hub, Maharashtra witnesses massive retail participation across both traditional business families and salaried professionals.',
    learnerProfile:
      'Local railway commuters, finance and IT executives, college undergraduates, and SME manufacturers balancing demanding work schedules.',
    commuteAdvantage:
      'Joining 100% online interactive webinars spares learners hours of crowded highway and suburban rail travel while delivering crystal-clear desktop chart visibility.',
  },
  'Delhi NCR': {
    economicContext:
      'Spanning central Delhi, Gurugram’s Cyber City corporate parks, Noida’s technology hubs, Faridabad, and Ghaziabad industrial clusters, Delhi NCR houses one of North India’s highest concentrations of salaried analysts, corporate managers, and entrepreneurial traders.',
    learnerProfile:
      'Corporate professionals, consulting associates, university students across North/South Campus, and family-run trading enterprises.',
    commuteAdvantage:
      'Eliminating long metro or expressway commutes after office hours preserves quiet evening energy for unhurried Daily chart marking and recorded session review.',
  },
  Gujarat: {
    economicContext:
      'Rooted deeply in enterprise, textiles, ceramics, chemicals, diamonds, and thriving SME commerce across Ahmedabad, Surat, Vadodara, Rajkot, and industrial districts statewide, Gujarat carries a centuries-old culture of disciplined capital preservation and equity ownership.',
    learnerProfile:
      'Factory owners, traders managing surplus business working capital, CAs/finance students, and next-generation family business leaders.',
    commuteAdvantage:
      'Flexible online cohorts integrate cleanly around afternoon shop/office duties and evening family routines without disturbing primary commercial operations.',
  },
  Karnataka: {
    economicContext:
      'Anchored by Bengaluru’s global technology ecosystem alongside dynamic commercial hubs like Mysuru, Hubballi-Dharwad, and Mangaluru, Karnataka learners approach capital markets with strong quantitative curiosity and software-driven analytical rigor.',
    learnerProfile:
      'Software engineers, product builders, data analysts, university graduates, and coastal commercial entrepreneurs.',
    commuteAdvantage:
      'Reclaiming Bengaluru and city-center traffic hours allows busy tech professionals to attend structured evening webinars and practice risk-calculator math peacefully.',
  },
  Telangana: {
    economicContext:
      'Driven by Hyderabad’s HITEC City pharmaceutical, IT, and financial enterprises alongside rapidly expanding commercial districts like Warangal, Nizamabad, and Karimnagar, Telangana fosters strong middle-class appetite for structured equity wealth literacy.',
    learnerProfile:
      'Tech specialists, pharmaceutical scientists, civil services aspirants, and salaried corporate teams seeking disciplined secondary literacy.',
    commuteAdvantage:
      'Direct 100% online mentorship removes traffic bottlenecks while offering crystal-clear screen-sharing of live NSE Option Chains and price structures.',
  },
  'Uttar Pradesh': {
    economicContext:
      'From Lucknow’s administrative capital and Kanpur’s historic trade center to Varanasi, Prayagraj, Agra, and eastern commercial hubs, Uttar Pradesh is witnessing unprecedented growth in Demat openings and young investor participation.',
    learnerProfile:
      'University graduates, public-sector professionals, wholesale merchants, and aspirational learners seeking trustworthy non-advisory education.',
    commuteAdvantage:
      'Students across all districts access identical Mumbai-standard financial education from home without expensive metro relocation.',
  },
  Bihar: {
    economicContext:
      'Across Patna and all 38 districts of Bihar, young analytical talent, competitive exam aspirants, and growing commercial households increasingly look toward India’s regulated stock exchanges as transparent wealth-building avenues.',
    learnerProfile:
      'College students, salaried employees, healthcare/education professionals, and regional traders looking for scam-free fundamentals.',
    commuteAdvantage:
      'Complete online live classes and HD recordings bring structured financial literacy directly to every district laptop or smartphone.',
  },
  Rajasthan: {
    economicContext:
      'Combining historic Marwari commercial wisdom with modern enterprise across Jaipur, Jodhpur, Udaipur, Kota, and mineral/industrial belts, Rajasthan investors value steady risk control and balance-sheet integrity.',
    learnerProfile:
      'Textile/gemstone business owners, engineering/commerce students, and professionals building structured portfolio discipline.',
    commuteAdvantage:
      'Joining online interactive cohorts fits smoothly around daytime trade operations across every district without leaving hometowns.',
  },
  'Madhya Pradesh': {
    economicContext:
      'With Indore’s vibrant commercial market corridor, Bhopal’s institutions, and thriving trade centers across Gwalior, Jabalpur, and Ujjain, Madhya Pradesh has long held strong retail equity awareness requiring structured risk methodology.',
    learnerProfile:
      'Chartered accountancy students, agritech & manufacturing entrepreneurs, corporate staff, and careful household savers.',
    commuteAdvantage:
      'Interactive online cohorts deliver live mentor Q&A and full video revisions cleanly across every district.',
  },
  'Tamil Nadu': {
    economicContext:
      'Powered by Chennai’s automotive, banking, and SaaS hubs alongside Coimbatore’s engineering clusters and Madurai/Trichy trade belts, Tamil Nadu learners bring analytical patience and deep appreciation for fundamental quality.',
    learnerProfile:
      'Engineers, corporate managers, textile/industrial entrepreneurs, and long-term dividend & growth researchers.',
    commuteAdvantage:
      'Online study removes city commuting hassle while providing full access to structured price-action and option-risk education.',
  },
  Punjab: {
    economicContext:
      'Across Ludhiana, Amritsar, Jalandhar, Patiala, and Mohali’s thriving urban hubs, Punjab’s entrepreneurial families actively seek structured capital diversification and scam-free equity education.',
    learnerProfile:
      'Industrialists, agribusiness families, NRI-connected savers, and college graduates building independent market fluency.',
    commuteAdvantage:
      'Live online sessions accommodate varied workdays while keeping recorded revisions accessible anytime.',
  },
  Haryana: {
    economicContext:
      'Linking Gurugram and Faridabad’s corporate belts with thriving commercial hubs in Panipat, Karnal, Ambala, Hisar, and Rohtak, Haryana learners increasingly demand disciplined alternatives to unverified social trading rumors.',
    learnerProfile:
      'Corporate managers, SME traders, university students, and analytical retail learners.',
    commuteAdvantage:
      'Interactive online classrooms let students connect immediately after work without highway delays.',
  },
  Chhattisgarh: {
    economicContext:
      'Driven by Raipur, Bhilai, Bilaspur, and Korba’s steel, power, and commercial ecosystems, Chhattisgarh sees growing retail Demat adoption needing clear protection against unregistered WhatsApp tip channels.',
    learnerProfile:
      'Industrial engineers, public-sector professionals, business traders, and college learners.',
    commuteAdvantage:
      '100% online education connects learners across all 17 hubs seamlessly with structured live cohorts.',
  },
  Jharkhand: {
    economicContext:
      'From Ranchi’s educational capital to Jamshedpur, Dhanbad, and Bokaro’s industrial powerhouses, Jharkhand’s engineering and salaried professionals increasingly prioritize transparent equity and derivatives risk education.',
    learnerProfile:
      'Plant engineers, steel/mining executives, technical students, and salaried household savers.',
    commuteAdvantage:
      'Online live training fits rotating industrial shifts via full HD recorded playback and weekend Q&A.',
  },
  Chandigarh: {
    economicContext:
      'Serving the entire Chandigarh Tricity knowledge corridor, well-read professionals, administrators, and graduates seek structured, compliance-aligned market training free of speculation hype.',
    learnerProfile:
      'Corporate consultants, university faculty/students, retirees managing equity portfolios, and disciplined swing learners.',
    commuteAdvantage:
      'Remote online classes provide sharp desktop clarity, interactive mentor feedback, and flexible evening revision.',
  },
};

function getRegionNuance(loc: LocationLandingPage): string {
  const reg = loc.region.toLowerCase();
  if (reg.includes('thane') || reg.includes('mumbai') || reg.includes('suburbs') || reg.includes('navi mumbai')) {
    return `Learners residing or working around ${loc.name} (${loc.region}) frequently navigate intense suburban train and highway schedules across Mumbai Metropolitan Region—making commute-free live online cohorts essential for consistent study.`;
  }
  if (reg.includes('pune') || reg.includes('nagpur')) {
    return `Participants connecting from ${loc.name} within the ${loc.region} balance fast-paced IT, academic, or commercial commitments where unhurried after-hours Daily charting fits far better than physical branch attendance.`;
  }
  return `Across ${loc.name} and neighboring belts of ${loc.state}, aspiring market participants increasingly favor structured online classrooms over unverified local tip groups because clear risk math travels smoothly on any laptop or mobile connection.`;
}

export function getMappedStateForModal(state: string): string {
  if (state === 'Delhi NCR') return 'Delhi (NCT)';
  return state;
}

export function generateLocationGuideContent(loc: LocationLandingPage): LocationGuideData {
  const profile = STATE_PROFILES[loc.state] || {
    economicContext: `Across ${loc.name} and ${loc.state}, retail participation in India's NSE and BSE markets continues expanding rapidly across college campuses, corporate offices, and family businesses.`,
    learnerProfile: `College students, working professionals, business owners, and first-time equity savers in ${loc.name}.`,
    commuteAdvantage: `100% online delivery removes physical commuting friction completely while maintaining interactive live mentorship.`,
  };
  const regionNuance = getRegionNuance(loc);

  const sections: LocationGuideSection[] = [
    {
      id: 'local-landscape',
      heading: `1. Financial Literacy & Online Stock Market Learning Landscape in ${loc.name}, ${loc.state}`,
      paragraphs: [
        `${profile.economicContext} Within ${loc.name} specifically, rising smartphone brokerage access has made opening a Demat account effortless in fifteen minutes—yet instant app access without structured risk education has left many newcomers vulnerable to impulsive social media trading trends, over-leveraged weekly options experiments, and unregistered Telegram tip channels.`,
        `${regionNuance} ${profile.commuteAdvantage} At Stock Market Mumbai, our mission for every student connecting from ${loc.name} is completely transparent: we never provide stock recommendations, intraday buy/sell calls, or profit guarantees. Instead, we equip ${profile.learnerProfile.toLowerCase()} with institutional-grade chart literacy, mathematical position sizing, fundamental balance-sheet discernment, and strict SEBI-aligned scam awareness.`,
        `Whether you study from a hostel desk, a suburban apartment, a corporate workstation after 7:30 PM, or a family business cabin in ${loc.name}, online interactive cohorts put live instructor charts, Option Chain breakdowns, and real-time spreadsheet risk drills cleanly on your own screen—backed by full HD recorded revision throughout your active plan duration.`,
      ],
    },
    {
      id: 'core-curriculum',
      heading: `2. Core Online Curriculum Modules Accessible to ${loc.name} Learners`,
      paragraphs: [
        `Random online video snippets fail learners in ${loc.name} because they teach isolated patterns without connecting market infrastructure, multi-timeframe trend structure, derivatives mechanics, and mathematical capital control into one cohesive sequence. Our curriculum arranges every subject in logical building blocks so beginners never drown in premature complexity:`,
      ],
      subSections: [
        {
          heading: 'Module A: Indian Market Basics, NSE/BSE & CDSL/NSDL Security',
          body: `Master how the National Stock Exchange (NSE), Bombay Stock Exchange (BSE), Pre-Open price discovery (9:00–9:08 AM), continuous session (9:15 AM–3:30 PM), and T+1 equity delivery settlements operate safely under SEBI supervision. Learners in ${loc.name} also learn exact Limit vs Stop-Loss (SL/SL-M) order execution, CDSL TPIN/e-DIS custody protection, and transparent accounting for Brokerage, STT, Stamp Duty, Exchange fees, and 18% GST.`,
        },
        {
          heading: 'Module B: Candlesticks, Price Action & Multi-Timeframe Support Zones',
          body: `Move beyond blind memorization of textbook poster names to read real buyer-seller conviction inside OHLC candlesticks, long rejection wicks, Higher-High/Higher-Low swing structures, and volume-validated Polarity Flips. ${loc.name} students practice top-down charting cleanly from Weekly/Daily supply-demand zones down onto Hourly confirmation frames.`,
        },
        {
          heading: 'Module C: Technical Indicators vs Raw Chart Structure',
          body: `Understand why indicators like RSI (14), Moving Averages (20/50/200 EMA), and MACD naturally lag raw price prints—and how pairing unobstructed price-volume structure with at most one confirming momentum gauge prevents choppy whipsaws in sideways Indian markets.`,
        },
        {
          heading: 'Module D: Fundamental Analysis, Financial Statements & Quality Ratios',
          body: `Evaluate listed Indian companies objectively via Profit & Loss statements, Balance Sheets, and Operating Cash Flow conversion before multi-year equity allocation. Compare P/E valuations fairly across sector peers alongside Return on Equity (ROE), Return on Capital Employed (ROCE), Debt-to-Equity discipline, and unpledged promoter stability.`,
        },
        {
          heading: 'Module E: Futures & Options (F&O) Mechanics & NSE Option Chain Literacy',
          body: `For intermediate and advanced learners in ${loc.name}, demystify derivative payoff asymmetry, Futures Notional Contract Exposure vs SPAN Margin, NSE Option Chain Open Interest (Call OI vs Put OI buildup & short covering shifts), Put-Call Ratio (PCR), Implied Volatility (IV) Crush around RBI/earnings dates, and Option Greeks (Delta, Gamma, Theta, Vega) alongside defined-risk vertical spread concepts.`,
        },
        {
          heading: 'Module F: Mathematical Position Sizing & Trading Psychology Discipline',
          body: `Anchor every single study with quantitative survival math: capping planned per-setup invalidation strictly at 0.5% to 1.0% of hypothetical learning equity—for instance, ₹1,000 maximum risk on ₹1,00,000 capital—supported by objective 10-column journaling, Process Scoring, and hard daily drawdown circuit breakers preventing FOMO and revenge sizing.`,
        },
      ],
    },
    {
      id: 'audience-tracks',
      heading: `3. Audience Learning Tracks Tailored for Residents Across ${loc.name}`,
      paragraphs: [
        `Different households across ${loc.name}, ${loc.state} approach capital markets with distinct daily schedules, risk horizons, and life priorities. Rather than forcing everyone into hyper-active five-minute screen trading, our online cohorts support six realistic participant tracks:`,
      ],
      bullets: [
        `College Students & Fresh Graduates in ${loc.name}: Start cleanly with zero prior commerce background via structured Basics, Demat hygiene, SIP compounding literacy, and simulated paper journaling before committing serious live savings.`,
        `Full-Time Salaried & Corporate Professionals: Attend calm evening (after 7:30 PM IST) and weekend interactive live batches paired with Daily-timeframe Swing & Fundamental frameworks that never interrupt daytime work performance.`,
        `Local Shopkeepers, Wholesalers & SME Business Owners: Study how surplus commercial reserves can be evaluated calmly across liquid Nifty 100 equities, debt/cash-flow safety metrics, and long-horizon compounding without watching live ticks during busy shop hours.`,
        `Homemakers & Careful Household Savers: Build unhurried household financial literacy, spot deceptive social-media tip scams immediately, verify CDSL e-CAS custody cleanly, and practice transparent risk-reward math confidently from home.`,
        `Aspiring Quantitative & Derivatives Learners: Progress systematically after cash equity mastery into NSE Option Chain dynamics, Theta time decay curves, and hedged vertical payoff analysis with weekly mentor audits.`,
        `Community & Family Financial Literacy Mindsets: Emphasize clear separation between protected family emergency funds, long-term passive goals, and disciplined, risk-capped active learning capital.`,
      ],
    },
    {
      id: 'hypothetical-worked-study',
      heading: `4. Hypothetical Numerical Risk Example for ${loc.name} Learners`,
      paragraphs: [
        `To appreciate how disciplined education replaces guesswork inside real market math, walk through a clear Hypothetical Educational Illustration: assume a learner from ${loc.name} allocates a hypothetical ₹1,00,000 practice portfolio and enforces our standard 1% maximum planned risk limit per study idea (₹1,000 cap). While scanning Daily NSE charts cleanly after dinner, the student identifies an equity resting near a tested ₹500 horizontal demand zone with clear structural invalidation below ₹480 (₹20 per-share risk).`,
        `Instead of impulsively deploying all ₹1,00,000 (200 shares = ₹4,000 risk if stopped!), our mathematical formula determines Position Size = ₹1,000 ÷ ₹20 = 50 shares (total outlay ₹25,000), evaluating a realistic 1:2 target near ₹540 after accounting for brokerage, STT, Stamp Duty, and GST via our online calculators. Even if unexpected overnight global news gaps price slightly past ₹480, overall portfolio damage stays small and emotionally calm.`,
      ],
    },
    {
      id: 'mistakes-and-safety',
      heading: `5. Common Beginner Pitfalls & SEBI-Compliant Safety Standards in ${loc.name}`,
      paragraphs: [
        `Across India—including learners connecting from ${loc.name}, ${loc.state}—avoidable financial losses overwhelmingly trace back to the exact same preventable shortcuts. Never fall for anyone promising fixed daily profits, paid Telegram or WhatsApp "VIP Nifty Jackpot Calls," or counterfeit broker profit screenshots edited easily inside browsers.`,
        `Crucially, reject any stranger or local self-proclaimed adviser asking for your broker password, MPIN, OTP, or CDSL TPIN to "manage your account on 60/40 profit-sharing." Stock Market Mumbai operates strictly as an educational institution: we are NOT registered with SEBI as a Research Analyst or Investment Adviser, never collect trading deposits, and never provide tips or guaranteed returns.`,
      ],
    },
    {
      id: 'online-delivery-advantage-local',
      heading: `6. Why Residents of ${loc.name} Prefer Structured 100% Online Education Over Informal Local Workshops`,
      paragraphs: [
        `In many cities across ${loc.state}, unverified weekend hotel seminars and cramped local tip rooms pitch three-hour "secret option formulas" accompanied by heavy broker sub-account onboarding pitches. Leaving learners without post-workshop doubt clearing or recorded revision turns quick seminar excitement into lingering real-market confusion once volatile market hours begin on Monday morning.`,
        `Stock Market Mumbai bridges this gap for learners in ${loc.name} by delivering transparent, syllabus-driven online mentorship directly to your personal desktop or smartphone. Every module builds sequentially—from CDSL custody safety and Limit/Stop order precision inside Week 1 up through clean Price Action bases, multi-timeframe support/resistance geometry, 3-statement fundamental cash-flow filters, Option Chain Open Interest shifts, and weekly 1-on-1 risk journal reviews across our 1-Month, 6-Month, and 1-Year cohorts.`,
        `Because all webinars run 100% online and sessions remain archived cleanly in HD throughout your active plan, seasonal weather disruptions, family obligations, or heavy overtime shifts in ${loc.name} never force missed chapters. Furthermore, our free interactive tools ecosystem—spanning Position Sizing, Risk-Reward, Brokerage, Profit & Loss, SIP, and Compound Interest calculators—gives every student in ${loc.state} unlimited hands-on mathematical practice completely free before spending a single rupee.`,
      ],
    },
  ];

  const roadmapPhases = [
    {
      phase: 'Phase 1 (Weeks 1–2)',
      title: 'Exchange Architecture, Demat Security & Transaction Math',
      description: `Set up strong security hygiene around NSE/BSE rules, order types, CDSL/NSDL custody, and model realistic statutory charges before touching charts.`,
      toolLabel: 'Open Brokerage Calculator',
      toolHref: '/tools/brokerage-calculator',
    },
    {
      phase: 'Phase 2 (Weeks 3–5)',
      title: 'Candlestick Context, Multi-Timeframe Zones & Volume Proof',
      description: `Read raw buyer-seller pressure across Weekly and Daily charts without indicator clutter, focusing strictly on clean liquidity levels.`,
      toolLabel: 'Explore Technical Analysis Guide',
      toolHref: '/technical-analysis',
    },
    {
      phase: 'Phase 3 (Weeks 6–8)',
      title: 'Mathematical Position Sizing & Risk-to-Reward Discipline',
      description: `Calculate exact share quantities cleanly around structural stop-losses and cap per-idea risk strictly at 0.5%–1.0%.`,
      toolLabel: 'Use Position Sizing Calculator',
      toolHref: '/tools/position-sizing-calculator',
    },
    {
      phase: 'Phase 4 (Weeks 9–12)',
      title: 'Fundamental Quality Screening & Long-Term Compounding',
      description: `Pair technical skill with 3-statement fundamental evaluation and calm long-term SIP goal projection math.`,
      toolLabel: 'Test SIP & Risk-Reward Tools',
      toolHref: '/tools/sip-calculator',
    },
    {
      phase: 'Phase 5 (Months 4–12)',
      title: 'Option Chain Open Interest, Greeks & 1-on-1 Journal Audits',
      description: `Study NSE Option Chain shifts, Theta decay, and Process Scoring systematically through Our Pro (6M) & Ultra Pro (1Y) mentorship.`,
      toolLabel: 'Check Risk-Reward Calculator',
      toolHref: '/tools/risk-reward-calculator',
    },
  ];

  const safetyChecklist = [
    `Verify Stock Market Mumbai is strictly educational and non-advisory—zero tips or live calls for ${loc.name} learners.`,
    `Never share Demat logins, broker passwords, MPINs, CDSL TPINs, or UPI OTPs with any person claiming account-handling returns.`,
    `Commit strictly surplus educational budgets—never borrow loans or risk household emergency funds.`,
    `Check SEBI's official directory (sebi.gov.in) independently if anyone offers paid buy/sell stock advisory elsewhere.`,
    `Log 30–50 paper or small-sized setups cleanly using Risk-Reward & Position Sizing calculators before scaling size.`,
    `Read official NSE/BSE corporate filings and our Risk Disclosure page transparently before market participation.`,
  ];

  const faqs = [
    {
      q: `Is there a physical Stock Market Mumbai classroom branch inside ${loc.name}?`,
      a: `No. Stock Market Mumbai operates completely 100% online with zero physical walk-in coaching centers. Learners across ${loc.name}, ${loc.state} attend live interactive online sessions, download structured PDFs, and watch HD recordings comfortably from home or work.`,
    },
    {
      q: `What are the exact fees for online stock market courses available to ${loc.name} students?`,
      a: `We offer three transparent tiers: Basic Plan at ₹24,999 (1 Month Foundations), Our Pro Plan at ₹55,999 (6 Months Price Action, Option Chain & monthly 1-on-1 Q&A), and Ultra Pro Plan at ₹95,999 (1 Year full mentorship, Option Greeks, hedging & weekly 1-on-1 calls).`,
    },
    {
      q: `Do your mentors give Nifty, Bank Nifty, or stock buy/sell tips to students in ${loc.name}?`,
      a: `Strictly never. We are an ethical, non-advisory educational institution—never a SEBI-registered investment adviser or tip group. You learn how to analyze charts, fundamentals, and capital risk independently.`,
    },
    {
      q: `Are evening or weekend online batches available for working professionals in ${loc.name}?`,
      a: `Yes! Live interactive cohorts run conveniently outside 9-to-6 office schedules with full HD video recordings unlocked cleanly throughout your active plan validity.`,
    },
    {
      q: `Can complete beginners with no commerce or finance background start cleanly from ${loc.name}?`,
      a: `Absolutely. Our Basic Plan begins calmly from day-one basics—NSE & BSE structure, Demat custody, order execution, candlestick stories, and simple 1% risk arithmetic explained in straightforward language.`,
    },
    {
      q: `Does finishing an online course guarantee profits in stock trading?`,
      a: `No. Equity and derivative markets always carry inherent risk of capital loss, and no legitimate educational course guarantees trading profits or fixed returns. Our focus builds disciplined analytical habits and risk control.`,
    },
  ];

  // Compute accurate rendered word count including package table & roadmap
  const textBlocks: string[] = [
    `Complete Stock Market Education & Trading Learning Guide for ${loc.name}, ${loc.state}`,
    profile.economicContext,
    profile.learnerProfile,
    ...safetyChecklist,
  ];
  for (const s of sections) {
    textBlocks.push(s.heading, ...s.paragraphs);
    if (s.bullets) textBlocks.push(...s.bullets);
    if (s.subSections) {
      for (const sub of s.subSections) textBlocks.push(sub.heading, sub.body);
    }
  }
  for (const r of roadmapPhases) {
    textBlocks.push(r.phase, r.title, r.description);
  }
  for (const f of faqs) {
    textBlocks.push(f.q, f.a);
  }
  const wordCount = textBlocks.join(' ').trim().split(/\s+/).length;

  return {
    heroTitle: `Complete Stock Market Education & Trading Learning Guide for ${loc.name}, ${loc.state}`,
    heroSummary: `An in-depth, non-advisory curriculum, risk framework, and 5-phase learning roadmap tailored for students, salaried professionals, and business owners in ${loc.name}.`,
    regionalHighlight: `${loc.region} • ${loc.state}`,
    sections,
    roadmapPhases,
    safetyChecklist,
    faqs,
    wordCount,
  };
}
