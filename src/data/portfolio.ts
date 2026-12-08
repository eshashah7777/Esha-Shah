import { Project, ExperienceItem, SkillItem, BrandItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Esha Shah',
  headline: "Hi, I'm Esha.",
  role: 'Digital Business & Advertising Student',
  subheading: 'I like understanding brands, decoding consumers and turning research into meaningful ideas.',
  email: 'eshashah7777@gmail.com',
  phone: '+91 9699499100',
  location: 'Mumbai, Maharashtra',
  linkedin: 'https://www.linkedin.com/in/esha-shah-22445834a/',
  education: {
    institution: 'K.P.B. Hinduja College of Commerce, Mumbai',
    degree: 'Bachelors in Business Administration (Digital Business)',
    partnership: 'In partnership with IIDE – The Digital School',
    period: '2024–2027',
    currentYear: '3rd Year Student',
    cgpa: '9.0',
    focusAreas: [
      'Digital Marketing Strategy',
      'Consumer Behavior & Insights',
      'Brand Planning & Campaign Architecture',
      'Marketing Analytics & Media Scans'
    ]
  },
  about: {
    bio: 'I am a 3rd year Digital Business student studying at K.P.B. Hinduja College of Commerce in partnership with IIDE – The Digital School.',
    interest: "I'm interested in advertising, digital business and marketing, and I'm looking to gain more exposure to the corporate world while putting my academic learning into practice.",
    inspiration: 'Google is a major source of career inspiration, sparking my curiosity in how digital platforms, consumer search habits, and data-driven communications come together to influence culture.',
    currentlyInto: [
      'Advertising',
      'Digital Marketing',
      'Brand Strategy',
      'Consumer Insights',
      'Creative Research'
    ]
  }
};

export const PROJECTS: Project[] = [
  {
    id: 'icici-bank',
    title: '360° Competitive Communication Scan',
    brand: 'ICICI Bank',
    category: 'Brand & Competitive Research',
    description: 'A 360° competitive communication study analysing ICICI Bank and key competitors across social media, YouTube, print and wealth-management communication.',
    tags: ['Brand Research', 'Competitive Analysis', 'Social Media', 'YouTube', 'Print', 'Wealth Management'],
    filterCategories: ['Brand Research', 'Competitive Research', 'Social Media', 'Advertising', 'Digital'],
    accentColor: '#F4A7C1',
    brief: 'Map out and benchmark ICICI Bank’s communication ecosystem against prominent banking sector rivals across digital, video, print, and wealth segments.',
    myRole: 'Conducted cross-channel scans, tracked message consistency across touchpoints, reviewed YouTube and print collateral, and prepared benchmarking matrices.',
    approach: {
      research: 'Gathered active collateral across banking competitors spanning retail social feeds, long-form YouTube campaigns, and national print features.',
      analysis: 'Evaluated thematic pillars (security, lifestyle convenience, wealth management, customer trust) to compare tone of voice and target demographics.',
      insight: 'Wealth management communications require high visual distinction and clarity of wealth advisory benefits to cut through generic transactional banking noise.'
    },
    deliverables: [
      '360° Competitive Scan Deck',
      'Cross-Channel Media Matrix (Social, YouTube, Print)',
      'Wealth-Management Positioning Map',
      'Communication Gaps & Opportunity Highlights'
    ],
    keyTakeaway: 'Banks that differentiate between everyday utility and aspirational wealth narratives achieve stronger brand loyalty across high-value cohorts.',
    slideTheme: {
      bg: '#FFF2F5',
      border: '#F4A7C1',
      badgeBg: '#FCE7F0',
      badgeText: '#7C284C'
    }
  },
  {
    id: 'head-and-shoulders',
    title: 'Social Media & Communication Analysis',
    brand: 'Head & Shoulders',
    category: 'Social Media Audit',
    description: "An analysis of Head & Shoulders' social media presence and communication approach.",
    tags: ['Social Media Audit', 'Communication Analysis', 'Brand Research'],
    filterCategories: ['Social Media', 'Brand Research', 'Advertising', 'Digital'],
    accentColor: '#A8D8EA',
    brief: 'Audit Head & Shoulders’ social media footprint to examine how product efficacy and lifestyle messaging are balanced across active digital channels.',
    myRole: 'Audited content buckets, tracked audience engagement patterns, evaluated tone of voice, and compared educational vs. celebrity-driven communication.',
    approach: {
      research: 'Audited monthly content formats, comment sections, hook styles, and visual treatments across social platforms.',
      analysis: 'Examined how anti-dandruff clinical messaging is balanced with confidence and youth-oriented lifestyle storytelling.',
      insight: 'Consumers respond most positively when functional hair health proof is paired with relatable, humorous daily grooming situations rather than purely clinical statements.'
    },
    deliverables: [
      'Social Media Content & Format Audit',
      'Pillar Breakdown (Efficacy vs Lifestyle)',
      'Communication Tone Assessment',
      'Recommendations for Social Engagement'
    ],
    keyTakeaway: 'Repositioning clinical hygiene benefits into daily confidence rituals unlocks higher organic engagement among younger audiences.',
    slideTheme: {
      bg: '#F0F8FC',
      border: '#A8D8EA',
      badgeBg: '#E0F2FE',
      badgeText: '#0369A1'
    }
  },
  {
    id: 'raymond',
    title: 'Competitive Print-Ad Research',
    brand: 'Raymond',
    category: 'Print Advertising Research',
    description: 'Competitive research analysing print advertising within the category.',
    tags: ['Advertising', 'Print', 'Competitor Research'],
    filterCategories: ['Advertising', 'Competitive Research', 'Brand Research'],
    accentColor: '#C9B6E4',
    brief: 'Deep-dive into contemporary textile and formalwear print advertising, evaluating Raymond’s classic "The Complete Man" heritage against competing suiting brands.',
    myRole: 'Collected and categorized print ads across major dailies and magazines, analysed copy hooks, visual hierarchy, and modern masculinity themes.',
    approach: {
      research: 'Archived print placements across festive, wedding, and corporate seasons from key textile and apparel competitors.',
      analysis: 'Decoded visual language: photography styling, color palettes, headline structures, and fabric-storytelling versus emotional appeal.',
      insight: 'While modern brands push trend-driven casualization, Raymond’s emotional resonance in print thrives when celebrating modern vulnerability alongside timeless sophistication.'
    },
    deliverables: [
      'Category Print Ad Archive & Layout Matrix',
      'Visual Narrative & Typography Comparison',
      'Headline Copy Hook Breakdown',
      'Summary Presentation Deck'
    ],
    keyTakeaway: 'Print advertising in premium categories remains powerful when tactile craftsmanship is paired with progressive emotional storytelling.',
    slideTheme: {
      bg: '#F8F5FD',
      border: '#C9B6E4',
      badgeBg: '#EDE9FE',
      badgeText: '#5B21B6'
    }
  },
  {
    id: 'pantene',
    title: 'Brand Manifesto Film Research',
    brand: 'Pantene',
    category: 'Creative & Visual Research',
    description: "Contributed to Pantene's brand manifesto film through visual and music research.",
    tags: ['Creative Research', 'Visual Research', 'Music Research'],
    filterCategories: ['Creative', 'Brand Research', 'Advertising'],
    accentColor: '#D9E8C5',
    brief: 'Support the creative development of a brand manifesto film by conducting curated visual moodboarding, cultural tone research, and musical pacing studies.',
    myRole: 'Researched cinematic aesthetics, color treatments, audio references, and authentic hair movement expressions to inspire creative direction.',
    approach: {
      research: 'Scouted cross-industry fashion, wellness, and empowerment films, analyzing lighting treatments and audio soundscapes.',
      analysis: 'Categorized tempo changes, beat drops, and vocal tones to identify which sonic moods trigger genuine empowerment and resilience.',
      insight: 'Manifesto films connect deeply when avoiding exaggerated studio gloss in favor of kinetic, unscripted human movement paired with rhythmic, confident audio.'
    },
    deliverables: [
      'Visual Moodboard & Color Grading Reference Book',
      'Music Track & Acoustic Reference Palette',
      'Manifesto Pacing & Scene Breakdown Sheet'
    ],
    keyTakeaway: 'Audio and lighting choices define the emotional truth of a brand manifesto long before the voiceover speaks the tagline.',
    slideTheme: {
      bg: '#F7FAF3',
      border: '#D9E8C5',
      badgeBg: '#ECFCCB',
      badgeText: '#3F6212'
    }
  },
  {
    id: 'home-centre',
    title: 'Competitor Scan (IKEA & Pepperfry)',
    brand: 'Home Centre',
    category: 'Competitive Research & Retail',
    description: 'Conducted competitor research covering IKEA and Pepperfry for Home Centre.',
    tags: ['Competitive Research', 'Brand Activation', 'Retail'],
    filterCategories: ['Competitive Research', 'Brand Research', 'Digital'],
    accentColor: '#F4A7C1',
    brief: 'Benchmark home furnishing retail positioning between Home Centre, IKEA (global experiential design), and Pepperfry (digital-first marketplace).',
    myRole: 'Scanned omnichannel experiences, promotional calendar activations, seasonal campaigns, and spatial vs. e-commerce consumer journeys.',
    approach: {
      research: 'Monitored digital catalogs, seasonal living room campaigns, festive push notifications, and experiential store messaging.',
      analysis: 'Mapped consumer perception around affordability, convenience of delivery, assembly support, and aesthetic aspiration.',
      insight: 'While IKEA owns DIY lifestyle inspiration and Pepperfry leads on catalog breadth, Home Centre captures value by addressing Indian family home adaptability.'
    },
    deliverables: [
      'Retail Competitor Scan Deck',
      'Omnichannel Activation Matrix (Home Centre vs IKEA vs Pepperfry)',
      'Consumer Pain-Point & Journey Comparison',
      'Promotional Seasonality Timeline'
    ],
    keyTakeaway: 'Home brands succeed by balancing aesthetic inspiration with practical understanding of Indian living spaces and familial rituals.',
    slideTheme: {
      bg: '#FFF2F5',
      border: '#F4A7C1',
      badgeBg: '#FCE7F0',
      badgeText: '#7C284C'
    }
  },
  {
    id: 'kia-seltos',
    title: 'Social Listening & Sentiment Analysis',
    brand: 'Kia Seltos',
    category: 'Social Listening',
    description: 'Analysed consumer sentiment and conversations around Kia Seltos across digital platforms.',
    tags: ['Social Listening', 'Consumer Sentiment', 'Research'],
    filterCategories: ['Social Listening', 'Brand Research', 'Digital'],
    accentColor: '#A8D8EA',
    brief: 'Track real-time consumer sentiments, feature reviews, and ownership discussions about Kia Seltos across digital forums, auto communities, and social media.',
    myRole: 'Conducted social listening queries, categorized sentiment polarity (positive, neutral, critical), and tracked top recurring automotive discussion themes.',
    approach: {
      research: 'Monitored digital chatter, automotive thread discussions, user reviews, and video commentary.',
      analysis: 'Segmented topics by styling, cabin technology, mileage, after-sales experience, and safety perceptions.',
      insight: 'Design and futuristic dashboard tech serve as the primary emotional drivers of positive buzz, while transparent service dialogue quickly neutralizes post-purchase friction.'
    },
    deliverables: [
      'Social Listening Synthesis Report',
      'Sentiment Polarity Breakdown & Word Cloud',
      'Key Consumer Conversation Drivers',
      'Digital Reputation & Community Summary'
    ],
    keyTakeaway: 'Authentic social listening reveals how real drivers talk about their car, converting raw digital chatter into sharp product-marketing opportunities.',
    slideTheme: {
      bg: '#F0F8FC',
      border: '#A8D8EA',
      badgeBg: '#E0F2FE',
      badgeText: '#0369A1'
    }
  },
  {
    id: 'iconiq-white',
    title: 'Campaign Ideation & Concert Creatives',
    brand: 'ICONiQ White (ABD)',
    agency: 'BBH India (Publicis)',
    category: 'Campaign Ideation & Creative Coordination',
    description: 'Contributed creative ideas for festive and brand positioning campaign briefs, and coordinated promotional concert creatives for Shreya Ghoshal, Arijit Singh, and Karan Aujla.',
    tags: ['Campaign Ideation', 'Creative Coordination', 'Concert Campaigns', 'Client Servicing'],
    filterCategories: ['Creative', 'Advertising', 'Brand Research'],
    accentColor: '#F4A7C1',
    brief: 'Develop fresh creative concepts for two ICONiQ White briefs — a festive campaign (December–January) and a brand positioning campaign (December–March) — while managing promotional concert creatives.',
    myRole: 'Contributed and pitched creative ideas during campaign development, coordinated with internal art teams, and managed client feedback and follow-ups for live concert creatives.',
    approach: {
      research: 'Reviewed the festive (December–January) and brand positioning (December–March) briefs alongside live music event creative requirements.',
      analysis: 'Aligned creative pitches with brand tone and consolidated client feedback across promotional deliverables for Shreya Ghoshal, Arijit Singh, and Karan Aujla concerts.',
      insight: 'Tight coordination between account servicing and internal art teams ensures timely creative turnarounds across fast-moving festive and concert calendars.'
    },
    deliverables: [
      'Festive Campaign Creative Ideas (Dec–Jan)',
      'Brand Positioning Pitch Concepts (Dec–Mar)',
      'Concert Promotional Creatives Coordination',
      'Client Feedback & Revision Follow-ups'
    ],
    keyTakeaway: 'Clear brief interpretation paired with structured art-team follow-ups keeps multi-brief campaigns and live concert creatives aligned on schedule.',
    slideTheme: {
      bg: '#FFF2F5',
      border: '#F4A7C1',
      badgeBg: '#FCE7F0',
      badgeText: '#7C284C'
    }
  },
  {
    id: 'officers-choice-abd',
    title: 'KV Development, Film & Corporate Collaterals',
    brand: "Officer's Choice & ABD",
    agency: 'BBH India (Publicis)',
    category: 'Account Management & Creative Production',
    description: "Managed end-to-end account coordination for Officer's Choice Whisky Key Visuals, supported Officer's Choice Blue film revisions, and updated ABDM and ABDL corporate brochures.",
    tags: ['Key Visuals', 'Film Production', 'Corporate Collaterals', 'Feedback Management'],
    filterCategories: ['Advertising', 'Creative', 'Brand Research'],
    accentColor: '#C9B6E4',
    brief: "Coordinate end-to-end creative deliverables across Allied Blenders & Distillers' flagship portfolio — Officer's Choice Whisky, Officer's Choice Blue, and ABDM/ABDL corporate collaterals.",
    myRole: 'Received client briefs, reviewed Key Visuals (KVs), consolidated multi-stakeholder feedback, supported film development revisions, and updated corporate brochures.',
    approach: {
      research: 'Mapped client brief requirements across print/KV, film development, and corporate brochure touchpoints for OCW, OCB, ABDM, and ABDL.',
      analysis: 'Consolidated and distilled client feedback rounds into clear, actionable revision notes for internal creative and production teams.',
      insight: 'Centralized feedback consolidation prevents miscommunication across parallel workstreams and sharpens visual and film execution.'
    },
    deliverables: [
      "Officer's Choice Whisky Key Visuals (KVs) Coordination",
      "Officer's Choice Blue Film Revision Tracking",
      'ABDM & ABDL Corporate Brochure Updates',
      'Consolidated Client Feedback Logs'
    ],
    keyTakeaway: 'Effective account management bridges client expectations and creative execution through precise brief translation and disciplined revision tracking.',
    slideTheme: {
      bg: '#F8F5FD',
      border: '#C9B6E4',
      badgeBg: '#EDE9FE',
      badgeText: '#5B21B6'
    }
  },
  {
    id: 'tbz',
    title: 'Jewellery Competitor Scan & Talent Research',
    brand: 'Tribhuvandas Bhimji Zaveri (TBZ)',
    agency: 'BBH India (Publicis)',
    category: 'Competitive & Advertising Research',
    description: 'Conducted competitor communication scans across Tanishq, Kalyan Jewellers, ORRA, and CaratLane, alongside talent research on Sara Arjun for a new campaign brief.',
    tags: ['Competitor Analysis', 'Advertising Research', 'Talent Research', 'Jewellery'],
    filterCategories: ['Competitive Research', 'Advertising', 'Brand Research'],
    accentColor: '#D9E8C5',
    brief: 'Benchmark fine jewellery advertising and communication across major retail competitors and evaluate celebrity talent alignment for an upcoming TBZ campaign brief.',
    myRole: 'Scanned competitor messaging across Tanishq, Kalyan Jewellers, ORRA, and CaratLane, and compiled background and brand-fit research on Bollywood actor Sara Arjun.',
    approach: {
      research: 'Audited recent advertising campaigns, positioning angles, and visual narratives across national and modern-retail jewellery players.',
      analysis: 'Compared traditional heritage storytelling with contemporary everyday-jewellery messaging while assessing Sara Arjun’s appeal against the brief.',
      insight: 'Understanding both legacy and digital-first jewellery voices helps carve distinct positioning while matching talent choices to evolving audience sensibilities.'
    },
    deliverables: [
      'Competitor Communication Scan (Tanishq, Kalyan, ORRA, CaratLane)',
      'Jewellery Category Advertising Matrix',
      'Talent Research Profile (Sara Arjun)'
    ],
    keyTakeaway: 'Pairing category-wide competitive intelligence with targeted talent research equips creative teams to build culturally relevant campaign pitches.',
    slideTheme: {
      bg: '#F7FAF3',
      border: '#D9E8C5',
      badgeBg: '#ECFCCB',
      badgeText: '#3F6212'
    }
  },
  {
    id: 'birla',
    title: 'Multi-Location Real Estate Account Coordination',
    brand: 'Birla',
    agency: 'BBH India (Publicis)',
    category: 'End-to-End Account Coordination',
    description: 'Handled end-to-end account coordination and multiple rounds of client feedback across three distinct projects — Khar, Taranya (Thane-Belapur), and Evara (Sarjapur).',
    tags: ['Account Management', 'Project Coordination', 'Feedback Management', 'Client Servicing'],
    filterCategories: ['Advertising', 'Digital', 'Brand Research'],
    accentColor: '#A8D8EA',
    brief: 'Manage seamless day-to-day account coordination and structured client feedback cycles simultaneously across three regional real estate developments.',
    myRole: 'Owned end-to-end account coordination, tracked deliverables, managed multiple rounds of client feedback, and kept timelines aligned across Khar, Taranya, and Evara.',
    approach: {
      research: 'Reviewed project briefs and creative requirements tailored to each property market — Khar, Taranya (Thane-Belapur), and Evara (Sarjapur).',
      analysis: 'Organized project-specific feedback loops and revision schedules so distinct location nuances stayed intact across deliverables.',
      insight: 'Multi-location portfolios demand disciplined version tracking and clear client communication to keep every project moving without bottlenecks.'
    },
    deliverables: [
      'Khar Project Account Coordination',
      'Taranya (Thane-Belapur) Feedback & Delivery Management',
      'Evara (Sarjapur) Multi-Round Revision Tracking'
    ],
    keyTakeaway: 'Structured multi-project coordination turns complex, parallel feedback cycles into smooth, predictable agency delivery.',
    slideTheme: {
      bg: '#F0F8FC',
      border: '#A8D8EA',
      badgeBg: '#E0F2FE',
      badgeText: '#0369A1'
    }
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bbh-india',
    company: 'BBH India (Publicis)',
    role: 'Account Management Intern',
    period: 'October 2026 – December 2026',
    featured: true,
    badge: 'Featured Agency Experience',
    highlights: [
      'ICONiQ White & Concert Campaigns: Contributed creative ideas for two campaign briefs — a festive campaign (December–January) and a brand positioning campaign (December–March) — as part of the creative development process. Also coordinated with internal art teams and managed client feedback and follow-ups for promotional creatives associated with Shreya Ghoshal, Arijit Singh, and Karan Aujla concerts.',
      "Officer's Choice Blue: Supported the film development process by communicating client feedback and coordinating revisions with the internal team.",
      "Officer's Choice Whisky: Managed end-to-end account coordination, from receiving client briefs to reviewing Key Visuals (KVs), consolidating feedback, and communicating revisions to the creative team.",
      'ABD Corporate Collaterals: Worked on revisions and updates to ABDM and ABDL corporate brochures.',
      'TBZ: Conducted competitor communication scans and advertising research across Tanishq, Kalyan Jewellers, ORRA, and CaratLane. Also researched Bollywood actor Sara Arjun in response to a new campaign brief.',
      'Birla: Handled end-to-end account coordination and multiple rounds of client feedback for projects across three locations — Khar, Taranya (Thane-Belapur), and Evara (Sarjapur).'
    ],
    skills: [
      { name: 'Account Management', icon: 'Users' },
      { name: 'Client Servicing', icon: 'Briefcase' },
      { name: 'Creative Coordination', icon: 'Layers' },
      { name: 'Campaign Ideation', icon: 'Lightbulb' },
      { name: 'Competitor Analysis', icon: 'BarChart3' },
      { name: 'Market Research', icon: 'Search' },
      { name: 'Brief Interpretation', icon: 'FileText' },
      { name: 'Feedback Management', icon: 'MessageCircle' },
      { name: 'Key Visual Development', icon: 'Eye' },
      { name: 'Project Coordination', icon: 'CheckCircle2' }
    ],
    projects: [
      { brand: 'ICONiQ White (ABD)', task: 'Campaign ideation & concert creatives coordination', projectId: 'iconiq-white' },
      { brand: "Officer's Choice & ABD", task: 'KV development, film revisions & corporate collaterals', projectId: 'officers-choice-abd' },
      { brand: 'TBZ', task: 'Jewellery competitor scan & talent research', projectId: 'tbz' },
      { brand: 'Birla', task: 'Multi-location project & feedback coordination', projectId: 'birla' }
    ]
  },
  {
    id: 'publicis',
    company: 'L & K Saatchi & Saatchi (Publicis)',
    role: 'Account Management Intern',
    period: 'June 2026 – September 2026',
    featured: true,
    badge: 'Featured Agency Experience',
    highlights: [
      'Conducted social media & communication analysis for Head & Shoulders.',
      'Developed a 360° competitive communication scan for ICICI Bank.',
      'Conducted competitive print-ad research for Raymond.',
      'Contributed to Pantene’s brand manifesto film through visual & music research.',
      'Conducted competitor scans for IKEA & Pepperfry under Home Centre.',
      'Conducted social listening for KIA Seltos, analysing consumer sentiment across platforms.'
    ],
    skills: [
      { name: 'Brand Research', icon: 'Search' },
      { name: 'Competitive Scans', icon: 'BarChart3' },
      { name: 'Social Listening', icon: 'Headphones' },
      { name: 'Creative Strategy', icon: 'Lightbulb' },
      { name: 'Client Servicing', icon: 'Briefcase' }
    ],
    projects: [
      { brand: 'Head & Shoulders', task: 'Social media & communication analysis', projectId: 'head-and-shoulders' },
      { brand: 'ICICI Bank', task: '360° competitive communication scan', projectId: 'icici-bank' },
      { brand: 'Raymond', task: 'Competitive print-ad research', projectId: 'raymond' },
      { brand: 'Pantene', task: 'Visual & music research for brand manifesto film', projectId: 'pantene' },
      { brand: 'Home Centre', task: 'Competitor scans for IKEA & Pepperfry', projectId: 'home-centre' },
      { brand: 'Kia Seltos', task: 'Social listening & consumer sentiment analysis', projectId: 'kia-seltos' }
    ]
  },
  {
    id: 'iide',
    company: 'IIDE – The Digital School',
    role: 'Trainee Academic Counsellor',
    period: 'December 2025 – February 2026',
    featured: false,
    badge: 'Student Advisory & Conversion',
    highlights: [
      'Managed 40–50+ inbound and outbound student leads daily via calls and WhatsApp.',
      'Converted 60% cold and warm leads into qualified counselling sessions.',
      'Built strong communication, persuasion, and negotiation skills in a high-touch advisory setting.'
    ],
    skills: [
      { name: 'Communication', icon: 'MessageCircle' },
      { name: 'Sales & Conversion', icon: 'TrendingUp' },
      { name: 'Lead Management', icon: 'Users' },
      { name: 'Negotiation', icon: 'CheckCircle2' }
    ]
  }
];

export const SKILLS: SkillItem[] = [
  {
    id: 'social-audits',
    title: 'Social Media Audits',
    shortDesc: 'Deep-diving into post formats, engagement velocity, and content bucket balance across active channels.',
    category: 'Analysis & Auditing',
    color: '#F4A7C1'
  },
  {
    id: 'comp-research',
    title: 'Competitive & Brand Research',
    shortDesc: 'Benchmarking category leaders, messaging strategies, tone of voice, and whitespace opportunities.',
    category: 'Strategy & Intelligence',
    color: '#C9B6E4'
  },
  {
    id: 'campaign-analysis',
    title: 'Campaign & Communication Analysis',
    shortDesc: 'Dissecting integrated multi-channel campaigns, narrative arcs, and consumer response patterns.',
    category: 'Advertising & Media',
    color: '#A8D8EA'
  },
  {
    id: 'social-listening',
    title: 'Social Listening & Sentiment Analysis',
    shortDesc: 'Tuning into organic online chatter, sentiment polarity, and authentic consumer conversations.',
    category: 'Consumer Intelligence',
    color: '#D9E8C5'
  },
  {
    id: 'brand-activation',
    title: 'Brand Activation Research',
    shortDesc: 'Exploring physical-to-digital retail experiences, pop-ups, and experiential consumer touchpoints.',
    category: 'Experiential & Retail',
    color: '#F4A7C1'
  },
  {
    id: 'digital-app-research',
    title: 'Digital & App Research',
    shortDesc: 'Evaluating digital user journeys, mobile touchpoints, and omnichannel customer behavior.',
    category: 'Digital Ecosystems',
    color: '#A8D8EA'
  },
  {
    id: 'creative-content',
    title: 'Creative Content Development',
    shortDesc: 'Synthesizing visual moodboards, sonic pacing, and culturally resonant concept decks.',
    category: 'Creative & Conceptual',
    color: '#C9B6E4'
  },
  {
    id: 'consumer-insights',
    title: 'Consumer / Competitor Insights',
    shortDesc: 'Translating raw qualitative data and behavioral observations into actionable creative briefs.',
    category: 'Strategic Planning',
    color: '#D9E8C5'
  },
  {
    id: 'deck-dev',
    title: 'Presentation / Deck Development',
    shortDesc: 'Crafting clear, compelling visual narratives and executive pitch decks that make data stick.',
    category: 'Account Management',
    color: '#7C284C'
  },
  {
    id: 'account-management',
    title: 'Account Management',
    shortDesc: 'Managing end-to-end agency workflows from brief intake through final client delivery across multiple brands.',
    category: 'Account Servicing',
    color: '#7C284C'
  },
  {
    id: 'client-servicing',
    title: 'Client Servicing',
    shortDesc: 'Maintaining proactive client communication, managing follow-ups, and keeping stakeholders aligned on timelines.',
    category: 'Client Relations',
    color: '#F4A7C1'
  },
  {
    id: 'creative-coordination',
    title: 'Creative Coordination',
    shortDesc: 'Partnering with internal art, film, and copy teams to translate client requirements into polished creative assets.',
    category: 'Creative Operations',
    color: '#C9B6E4'
  },
  {
    id: 'campaign-ideation',
    title: 'Campaign Ideation',
    shortDesc: 'Developing and pitching fresh concepts for festive and brand positioning briefs during creative development.',
    category: 'Creative Strategy',
    color: '#A8D8EA'
  },
  {
    id: 'market-research',
    title: 'Market Research',
    shortDesc: 'Scanning category landscapes, advertising trends, and talent fit to ground creative briefs in real insights.',
    category: 'Research & Insights',
    color: '#D9E8C5'
  },
  {
    id: 'brief-interpretation',
    title: 'Brief Interpretation',
    shortDesc: 'Breaking down client objectives, deliverables, and tonal nuances into clear direction for internal teams.',
    category: 'Strategic Planning',
    color: '#F4A7C1'
  },
  {
    id: 'feedback-management',
    title: 'Feedback Management',
    shortDesc: 'Consolidating multi-round client notes and communicating actionable revisions across print, film, and digital.',
    category: 'Account Operations',
    color: '#C9B6E4'
  },
  {
    id: 'key-visual-development',
    title: 'Key Visual Development',
    shortDesc: 'Reviewing Key Visuals (KVs), aligning visual hierarchy with briefs, and steering creative revisions to approval.',
    category: 'Visual & Brand',
    color: '#A8D8EA'
  },
  {
    id: 'project-coordination',
    title: 'Project Coordination',
    shortDesc: 'Orchestrating parallel workstreams, concert creatives, and corporate collaterals across multi-location accounts.',
    category: 'Execution & Delivery',
    color: '#7C284C'
  }
];

export const PROCESS_STEPS = [
  {
    number: '01',
    name: 'Observe',
    question: 'What is the brand saying?',
    description: 'Immersing in current brand communication, visual tone, and audience touchpoints to establish the baseline.',
    accent: '#F4A7C1'
  },
  {
    number: '02',
    name: 'Research',
    question: 'What are competitors doing?',
    description: 'Scanning category rivals, comparative formats, media allocations, and competitive positioning gaps.',
    accent: '#C9B6E4'
  },
  {
    number: '03',
    name: 'Decode',
    question: 'What are consumers actually saying?',
    description: 'Digging into organic chatter, sentiment, unmet expectations, and honest cultural reactions.',
    accent: '#A8D8EA'
  },
  {
    number: '04',
    name: 'Connect',
    question: 'What patterns can I find?',
    description: 'Joining dots between business objectives, competitive blindspots, and genuine human behaviors.',
    accent: '#D9E8C5'
  },
  {
    number: '05',
    name: 'Create',
    question: 'What can we do with the insight?',
    description: 'Packaging research into inspiring strategic briefs, deck presentations, and impactful campaign directions.',
    accent: '#7C284C'
  }
];

export const BRANDS: BrandItem[] = [
  {
    id: 'head-and-shoulders',
    name: 'Head & Shoulders',
    category: 'FMCG / Haircare',
    roleDescription: 'Social media audit & cross-platform communication analysis.',
    accent: '#0369A1',
    badge: 'Social Audit',
    projectId: 'head-and-shoulders'
  },
  {
    id: 'icici-bank',
    name: 'ICICI Bank',
    category: 'Banking & Wealth',
    roleDescription: '360° competitive communication scan across social, print & YouTube.',
    accent: '#C2410C',
    badge: '360° Scan',
    projectId: 'icici-bank'
  },
  {
    id: 'raymond',
    name: 'Raymond',
    category: 'Textiles & Fashion',
    roleDescription: 'Competitive print-ad research & category visual analysis.',
    accent: '#B91C1C',
    badge: 'Print Research',
    projectId: 'raymond'
  },
  {
    id: 'pantene',
    name: 'Pantene',
    category: 'Beauty & Haircare',
    roleDescription: 'Visual & music research for brand manifesto film.',
    accent: '#15803D',
    badge: 'Manifesto Film',
    projectId: 'pantene'
  },
  {
    id: 'home-centre',
    name: 'Home Centre',
    category: 'Home & Living',
    roleDescription: 'Competitor scans and retail positioning analysis.',
    accent: '#854D0E',
    badge: 'Retail Scan',
    projectId: 'home-centre'
  },
  {
    id: 'ikea',
    name: 'IKEA',
    category: 'Global Retail',
    roleDescription: 'Retail competitor scan & experiential benchmark for Home Centre.',
    accent: '#1D4ED8',
    badge: 'Benchmark',
    projectId: 'home-centre'
  },
  {
    id: 'pepperfry',
    name: 'Pepperfry',
    category: 'E-commerce Furniture',
    roleDescription: 'Digital catalog & marketplace competitor scan for Home Centre.',
    accent: '#EA580C',
    badge: 'E-com Scan',
    projectId: 'home-centre'
  },
  {
    id: 'kia-seltos',
    name: 'Kia Seltos',
    category: 'Automotive',
    roleDescription: 'Social listening & digital consumer sentiment analysis.',
    accent: '#18181B',
    badge: 'Social Listening',
    projectId: 'kia-seltos'
  }
];

export const FILTER_OPTIONS = [
  'All',
  'Brand Research',
  'Social Media',
  'Advertising',
  'Competitive Research',
  'Social Listening',
  'Creative',
  'Digital'
];
