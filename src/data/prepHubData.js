/**
 * Prep Hub data module — The Geneva MUN
 *
 * Structured as plain exported arrays so organizers can edit entries directly
 * or replace these functions with a Supabase / CMS query later:
 *
 *   export async function fetchCountryMatrix() {
 *     const { data, error } = await supabase.from('country_matrix').select('*');
 *     ...
 *   }
 */

export const MATRIX_STATUSES = ['Available', 'Assigned', 'Waitlist', 'Pending'];
export const DELEGATION_TIERS = ['Major Power', 'Regional', 'Observer'];

export const COUNTRY_MATRIX = [
  // DISEC
  {
    id: 'disec-usa',
    portfolio: 'United States of America',
    countryCode: 'US',
    committee: 'DISEC',
    status: 'Assigned',
    bloc: 'Western Group',
    region: 'North America',
    tier: 'Major Power',
    topics: ['autonomous weapons', 'export controls', 'semiconductors', 'dual-use', 'nato'],
    notes: 'Primary architect of multilateral export control regimes and military-AI review standards.'
  },
  {
    id: 'disec-chn',
    portfolio: 'People’s Republic of China',
    countryCode: 'CN',
    committee: 'DISEC',
    status: 'Waitlist',
    bloc: 'Asian-Pacific / P5',
    region: 'East Asia',
    tier: 'Major Power',
    topics: ['autonomous weapons', 'microelectronics', 'export controls', 'sovereignty', 'dual-use'],
    notes: 'Opposes unilateral technology restrictions while supporting select UN norms on lethal autonomy.'
  },
  {
    id: 'disec-rus',
    portfolio: 'Russian Federation',
    countryCode: 'RU',
    committee: 'DISEC',
    status: 'Pending',
    bloc: 'Eastern European / P5',
    region: 'Eurasia',
    tier: 'Major Power',
    topics: ['strategic stability', 'autonomous weapons', 'treaty verification', 'ccw'],
    notes: 'Favors consensus-based discussions inside the Convention on Certain Conventional Weapons.'
  },
  {
    id: 'disec-gbr',
    portfolio: 'United Kingdom',
    countryCode: 'GB',
    committee: 'DISEC',
    status: 'Available',
    bloc: 'Western Group',
    region: 'Europe',
    tier: 'Major Power',
    topics: ['dual-use', 'export controls', 'international humanitarian law', 'autonomous weapons'],
    notes: 'Focuses on existing International Humanitarian Law compliance over new bans.'
  },
  {
    id: 'disec-fra',
    portfolio: 'France',
    countryCode: 'FR',
    committee: 'DISEC',
    status: 'Available',
    bloc: 'European Union / P5',
    region: 'Europe',
    tier: 'Major Power',
    topics: ['human-in-the-loop', 'autonomous weapons', 'wassenaar', 'dual-use'],
    notes: 'Advocates a two-tier approach pairing prohibitions on fully autonomous targeting with regulation.'
  },
  {
    id: 'disec-ind',
    portfolio: 'Republic of India',
    countryCode: 'IN',
    committee: 'DISEC',
    status: 'Available',
    bloc: 'Non-Aligned / G4',
    region: 'South Asia',
    tier: 'Major Power',
    topics: ['dual-use', 'equitable access', 'autonomous weapons', 'semiconductors'],
    notes: 'Seeks rules that curb proliferation without restricting civilian semiconductor trade.'
  },
  {
    id: 'disec-che',
    portfolio: 'Switzerland',
    countryCode: 'CH',
    committee: 'DISEC',
    status: 'Assigned',
    bloc: 'Neutral / European',
    region: 'Europe',
    tier: 'Regional',
    topics: ['geneva conventions', 'ihl', 'autonomous weapons', 'mediation'],
    notes: 'Host-country voice advocating clear human responsibility under the Geneva Conventions.'
  },
  {
    id: 'disec-bra',
    portfolio: 'Brazil',
    countryCode: 'BR',
    committee: 'DISEC',
    status: 'Available',
    bloc: 'GRULAC',
    region: 'Latin America',
    tier: 'Regional',
    topics: ['legally binding treaty', 'autonomous weapons', 'disarmament', 'ccw'],
    notes: 'Consistent proponent of a legally binding instrument governing autonomous weapons systems.'
  },
  {
    id: 'disec-jpn',
    portfolio: 'Japan',
    countryCode: 'JP',
    committee: 'DISEC',
    status: 'Pending',
    bloc: 'Asia-Pacific',
    region: 'East Asia',
    tier: 'Regional',
    topics: ['semiconductors', 'export controls', 'supply chain', 'dual-use'],
    notes: 'Key upstream supplier of lithography and specialty materials relevant to export controls.'
  },
  {
    id: 'disec-zaf',
    portfolio: 'South Africa',
    countryCode: 'ZA',
    committee: 'DISEC',
    status: 'Available',
    bloc: 'African Group',
    region: 'Sub-Saharan Africa',
    tier: 'Regional',
    topics: ['non-proliferation', 'autonomous weapons', 'arms trade treaty'],
    notes: 'Active voice on disarmament equity and verification mechanisms for emerging weapons.'
  },
  {
    id: 'disec-kor',
    portfolio: 'Republic of Korea',
    countryCode: 'KR',
    committee: 'DISEC',
    status: 'Waitlist',
    bloc: 'Asia-Pacific',
    region: 'East Asia',
    tier: 'Regional',
    topics: ['microelectronics', 'ai governance', 'reaim', 'dual-use'],
    notes: 'Co-convened the REAIM summits addressing responsible military use of AI.'
  },
  {
    id: 'disec-icrc',
    portfolio: 'ICRC (Observer Delegation)',
    countryCode: 'ICRC',
    committee: 'DISEC',
    status: 'Available',
    bloc: 'Humanitarian Observer',
    region: 'International',
    tier: 'Observer',
    topics: ['ihl', 'humanitarian law', 'autonomous weapons', 'martens clause'],
    notes: 'Non-voting advisory seat briefing delegates on compliance with humanitarian law.'
  },

  // UNHRC
  {
    id: 'unhrc-usa',
    portfolio: 'United States of America',
    countryCode: 'US',
    committee: 'UNHRC',
    status: 'Assigned',
    bloc: 'Western Group',
    region: 'North America',
    tier: 'Major Power',
    topics: ['digital surveillance', 'privacy', 'iccpr', 'press freedom'],
    notes: 'Balances intelligence-sharing exceptions against due-process protections abroad.'
  },
  {
    id: 'unhrc-fra',
    portfolio: 'France',
    countryCode: 'FR',
    committee: 'UNHRC',
    status: 'Available',
    bloc: 'European Union',
    region: 'Europe',
    tier: 'Major Power',
    topics: ['privacy', 'gdpr', 'digital surveillance', 'journalists'],
    notes: 'References European proportionality jurisprudence and oversight courts.'
  },
  {
    id: 'unhrc-gbr',
    portfolio: 'United Kingdom',
    countryCode: 'GB',
    committee: 'UNHRC',
    status: 'Pending',
    bloc: 'Western Group',
    region: 'Europe',
    tier: 'Major Power',
    topics: ['emergency decrees', 'civil liberties', 'surveillance oversight'],
    notes: 'Emphasizes statutory judicial warrants alongside counter-terrorism powers.'
  },
  {
    id: 'unhrc-chn',
    portfolio: 'People’s Republic of China',
    countryCode: 'CN',
    committee: 'UNHRC',
    status: 'Waitlist',
    bloc: 'Asia-Pacific',
    region: 'East Asia',
    tier: 'Major Power',
    topics: ['cyber sovereignty', 'digital governance', 'non-interference'],
    notes: 'Frames data governance primarily through national sovereignty and public order.'
  },
  {
    id: 'unhrc-ind',
    portfolio: 'Republic of India',
    countryCode: 'IN',
    committee: 'UNHRC',
    status: 'Available',
    bloc: 'Asia-Pacific',
    region: 'South Asia',
    tier: 'Major Power',
    topics: ['digital rights', 'emergency decrees', 'data protection', 'iccpr'],
    notes: 'Balances constitutional privacy protections with cross-border law enforcement.'
  },
  {
    id: 'unhrc-rus',
    portfolio: 'Russian Federation',
    countryCode: 'RU',
    committee: 'UNHRC',
    status: 'Assigned',
    bloc: 'Eastern European',
    region: 'Eurasia',
    tier: 'Major Power',
    topics: ['sovereignty', 'non-interference', 'state security'],
    notes: 'Argues UN monitoring mechanisms must defer to domestic constitutional frameworks.'
  },
  {
    id: 'unhrc-deu',
    portfolio: 'Germany',
    countryCode: 'DE',
    committee: 'UNHRC',
    status: 'Available',
    bloc: 'European Union',
    region: 'Europe',
    tier: 'Regional',
    topics: ['right to privacy', 'digital surveillance', 'encryption', 'iccpr'],
    notes: 'Long-standing co-sponsor of UN General Assembly resolutions on digital privacy.'
  },
  {
    id: 'unhrc-bra',
    portfolio: 'Brazil',
    countryCode: 'BR',
    committee: 'UNHRC',
    status: 'Available',
    bloc: 'GRULAC',
    region: 'Latin America',
    tier: 'Regional',
    topics: ['digital privacy', 'surveillance', 'iccpr', 'civil society'],
    notes: 'Co-author with Germany of the foundational Right to Privacy in the Digital Age text.'
  },
  {
    id: 'unhrc-ken',
    portfolio: 'Kenya',
    countryCode: 'KE',
    committee: 'UNHRC',
    status: 'Available',
    bloc: 'African Group',
    region: 'Sub-Saharan Africa',
    tier: 'Regional',
    topics: ['digital rights', 'cross-border data', 'emergency decrees'],
    notes: 'Focuses on capacity-building for independent data-protection commissioners.'
  },
  {
    id: 'unhrc-eff',
    portfolio: 'Special Rapporteur on Privacy (Observer)',
    countryCode: 'UNSR',
    committee: 'UNHRC',
    status: 'Available',
    bloc: 'Independent Mandate',
    region: 'International',
    tier: 'Observer',
    topics: ['oversight', 'spyware', 'proportionality', 'iccpr'],
    notes: 'Observer seat advising on Article 17 compliance and independent review standards.'
  },

  // UNCSW
  {
    id: 'uncsw-ind',
    portfolio: 'Republic of India',
    countryCode: 'IN',
    committee: 'UNCSW',
    status: 'Assigned',
    bloc: 'Asia-Pacific',
    region: 'South Asia',
    tier: 'Major Power',
    topics: ['maternal healthcare', 'rural clinics', 'midwifery', 'community health'],
    notes: 'Draws on large-scale community health worker programs in rural districts.'
  },
  {
    id: 'uncsw-usa',
    portfolio: 'United States of America',
    countryCode: 'US',
    committee: 'UNCSW',
    status: 'Available',
    bloc: 'Western Group',
    region: 'North America',
    tier: 'Major Power',
    topics: ['development finance', 'maternal health', 'supply chains'],
    notes: 'Major bilateral donor focused on measurable reductions in preventable mortality.'
  },
  {
    id: 'uncsw-fra',
    portfolio: 'France',
    countryCode: 'FR',
    committee: 'UNCSW',
    status: 'Pending',
    bloc: 'European Union',
    region: 'Europe',
    tier: 'Major Power',
    topics: ['health diplomacy', 'rural access', 'funding', 'reproductive care'],
    notes: 'Supports predictable multi-year pledges through UN maternal health funds.'
  },
  {
    id: 'uncsw-gbr',
    portfolio: 'United Kingdom',
    countryCode: 'GB',
    committee: 'UNCSW',
    status: 'Available',
    bloc: 'Western Group',
    region: 'Europe',
    tier: 'Major Power',
    topics: ['development finance', 'midwifery', 'post-conflict care'],
    notes: 'Prioritizes pooled financing and training local obstetric nurses.'
  },
  {
    id: 'uncsw-chn',
    portfolio: 'People’s Republic of China',
    countryCode: 'CN',
    committee: 'UNCSW',
    status: 'Available',
    bloc: 'Asia-Pacific',
    region: 'East Asia',
    tier: 'Major Power',
    topics: ['infrastructure', 'rural clinics', 'south-south cooperation'],
    notes: 'Emphasizes hospital construction, diagnostics, and bilateral medical teams.'
  },
  {
    id: 'uncsw-rus',
    portfolio: 'Russian Federation',
    countryCode: 'RU',
    committee: 'UNCSW',
    status: 'Available',
    bloc: 'Eastern European',
    region: 'Eurasia',
    tier: 'Major Power',
    topics: ['family policy', 'rural healthcare', 'medical training'],
    notes: 'Focuses on state-led rural clinic staffing and maternal leave protections.'
  },
  {
    id: 'uncsw-nor',
    portfolio: 'Norway',
    countryCode: 'NO',
    committee: 'UNCSW',
    status: 'Assigned',
    bloc: 'Nordic / Western Group',
    region: 'Europe',
    tier: 'Regional',
    topics: ['global health', 'financing', 'midwifery', 'post-conflict'],
    notes: 'Consistent advocate for transparent maternal health budgeting.'
  },
  {
    id: 'uncsw-nga',
    portfolio: 'Nigeria',
    countryCode: 'NG',
    committee: 'UNCSW',
    status: 'Available',
    bloc: 'African Group',
    region: 'Sub-Saharan Africa',
    tier: 'Regional',
    topics: ['rural access', 'cold chain', 'community midwives', 'maternal health'],
    notes: 'Addresses transit bottlenecks and clinic staffing across remote states.'
  },
  {
    id: 'uncsw-col',
    portfolio: 'Colombia',
    countryCode: 'CO',
    committee: 'UNCSW',
    status: 'Waitlist',
    bloc: 'GRULAC',
    region: 'Latin America',
    tier: 'Regional',
    topics: ['post-conflict', 'rural access', 'indigenous care', 'mobile clinics'],
    notes: 'Brings direct experience rebuilding primary care in post-conflict corridors.'
  },
  {
    id: 'uncsw-who',
    portfolio: 'WHO Maternal Health Liaison (Observer)',
    countryCode: 'WHO',
    committee: 'UNCSW',
    status: 'Available',
    bloc: 'Technical Observer',
    region: 'International',
    tier: 'Observer',
    topics: ['clinical standards', 'supply chains', 'data reporting'],
    notes: 'Non-voting seat providing clinical benchmarks and supply-chain cost references.'
  },

  // IP
  {
    id: 'ip-reuters',
    portfolio: 'Geneva Dispatch Desk (News Wire)',
    countryCode: 'WIRE',
    committee: 'IP',
    status: 'Available',
    bloc: 'Wire Agency',
    region: 'International',
    tier: 'Major Power',
    topics: ['breaking news', 'floor coverage', 'fact-checking', 'treaties'],
    notes: 'Files concise, neutral summaries of every committee session and draft vote.'
  },
  {
    id: 'ip-letemps',
    portfolio: 'La Feuille de Genève (Local Broadsheet)',
    countryCode: 'LFDG',
    committee: 'IP',
    status: 'Assigned',
    bloc: 'Swiss Press',
    region: 'Europe',
    tier: 'Regional',
    topics: ['editorial', 'interviews', 'diplomatic notes', 'geneva'],
    notes: 'Covers behind-the-scenes coalition talks and host-city context.'
  },
  {
    id: 'ip-hindu',
    portfolio: 'The Meridian Chronicle (South Asia Desk)',
    countryCode: 'TMC',
    committee: 'IP',
    status: 'Available',
    bloc: 'Independent Press',
    region: 'South Asia',
    tier: 'Regional',
    topics: ['analysis', 'non-aligned', 'rural health', 'export controls'],
    notes: 'Long-form reporting connecting Geneva debates to regional economic impacts.'
  },
  {
    id: 'ip-fact',
    portfolio: 'Treaty Verification & Fact-Check Desk',
    countryCode: 'FACT',
    committee: 'IP',
    status: 'Available',
    bloc: 'Editorial Desk',
    region: 'International',
    tier: 'Observer',
    topics: ['fact-checking', 'citations', 'treaties', 'archives'],
    notes: 'Audits statistics, treaty articles, and historical claims cited on the floor.'
  }
];

export const BACKGROUND_GUIDES = [
  {
    id: 'guide-disec',
    committee: 'DISEC',
    title: 'Autonomous Weapons Systems & Dual-Use Microelectronics',
    topicSummary:
      'Examining how conventional arms-control norms apply to autonomous targeting software and commercially traded semiconductor components.',
    releaseStatus: 'Draft Preview',
    readTime: '18 min read',
    lastUpdated: 'TBD by Secretariat',
    pdfUrl: null,
    pdfNote: 'PDF layout pending final review by the Secretariat. Structured briefing sections are available to preview below.',
    citation:
      'The Geneva MUN Secretariat. "Background Guide: Autonomous Weapons Systems & Dual-Use Microelectronics (DISEC)." Inaugural Session, Geneva.',
    checklist: {
      wordCount: '800–1,200 words (excluding works cited)',
      citationStyle: 'Chicago (Notes & Bibliography) or UN Document Symbols',
      deadline: 'TBD by Secretariat'
    },
    sections: [
      {
        heading: 'Mandate',
        body: [
          'The Disarmament and International Security Committee (First Committee) considers general principles of cooperation in the maintenance of international peace and security, including disarmament and arms regulation.',
          'Resolutions adopted in DISEC are recommendatory rather than binding under Chapter VII, yet they establish multilateral norms, mandate expert groups, and frame follow-up conferences under treaties such as the Convention on Certain Conventional Weapons (CCW).'
        ]
      },
      {
        heading: 'Historical Context',
        body: [
          'Multilateral export-control arrangements—including the Wassenaar Arrangement—were designed during the late twentieth century to track tangible munitions and specialized manufacturing machinery.',
          'Since the mid-2010s, commercial AI inference chips, open-weight perception models, and low-cost inertial sensors have lowered the barrier to autonomous navigation. States now disagree over whether existing International Humanitarian Law suffices or whether new binding definitions are required.'
        ]
      },
      {
        heading: 'Key Blocs',
        body: [
          'Binding-Treaty Advocates (e.g., Brazil, Austria, regional coalitions) press for explicit prohibitions on systems operating without meaningful human control.',
          'Incremental Regulatory States (e.g., United States, United Kingdom, France) emphasize compliance reviews under Article 36 of Additional Protocol I and targeted transparency measures.',
          'Development & Access Voices (e.g., India, African Group members) caution against broad export controls that impede legitimate civilian electronics manufacturing.'
        ]
      },
      {
        heading: 'Guiding Questions',
        body: [
          'How should committees distinguish between civilian commercial chips and dual-use components without halting legitimate academic or industrial trade?',
          'What constitutes verifiable "meaningful human control" in communications-degraded environments?',
          'Should verification rely on existing UN bodies, voluntary national reporting, or a newly chartered technical secretariat?'
        ]
      }
    ]
  },
  {
    id: 'guide-unhrc',
    committee: 'UNHRC',
    title: 'Civil Liberties, Digital Surveillance & Emergency Decrees',
    topicSummary:
      'Balancing national security derogations under Article 4 of the ICCPR with enforceable safeguards on cross-border surveillance and journalism.',
    releaseStatus: 'Draft Preview',
    readTime: '16 min read',
    lastUpdated: 'TBD by Secretariat',
    pdfUrl: null,
    pdfNote: 'PDF version awaiting Secretariat sign-off. Use the reader preview to review the core briefing.',
    citation:
      'The Geneva MUN Secretariat. "Background Guide: Civil Liberties, Digital Surveillance & Emergency Decrees (UNHRC)." Inaugural Session, Geneva.',
    checklist: {
      wordCount: '800–1,200 words (excluding works cited)',
      citationStyle: 'UN Treaty Citation or OSCOLA',
      deadline: 'TBD by Secretariat'
    },
    sections: [
      {
        heading: 'Mandate',
        body: [
          'Headquartered at the Palais des Nations in Geneva, the Human Rights Council promotes and protects human rights worldwide through dialogue, Special Procedures, and the Universal Periodic Review (UPR).',
          'Delegates may recommend reporting mandates, model oversight guidelines, or joint technical assistance programs, but must respect the Council’s procedural balance between universal norms and state cooperation.'
        ]
      },
      {
        heading: 'Historical Context',
        body: [
          'Following the adoption of the Universal Declaration of Human Rights (1948) and the ICCPR (1966), Article 17 established protections against arbitrary interference with privacy and correspondence.',
          'Commercial spyware exports and cross-border cloud subpoenas have stretched domestic warrant systems past national borders. Emergency decrees invoked during crises have also occasionally normalized temporary surveillance powers into standing law.'
        ]
      },
      {
        heading: 'Key Blocs',
        body: [
          'Privacy-First Sponsors (e.g., Germany, Brazil, France) prioritize judicial authorization, sunset clauses, and independent oversight boards.',
          'Security-Balance Delegations (e.g., United States, United Kingdom) seek language preserving lawful cross-border cooperation for counter-terrorism and serious crime.',
          'Sovereignty-Oriented Delegations (e.g., China, Russia) insist that data governance and public-order rules fall under domestic jurisdiction.'
        ]
      },
      {
        heading: 'Guiding Questions',
        body: [
          'What minimum sunset clauses and parliamentary reviews should accompany emergency surveillance powers?',
          'How can cross-border data requests respect due process for journalists and human rights defenders?',
          'Which remedies remain practical when targeted individuals cannot detect covert intrusion?'
        ]
      }
    ]
  },
  {
    id: 'guide-uncsw',
    committee: 'UNCSW',
    title: 'Closing the Maternal Healthcare Gap in Rural & Post-Conflict Regions',
    topicSummary:
      'Practical financing, midwife training, medical supply chains, and local governance mechanisms to reduce preventable maternal mortality.',
    releaseStatus: 'Draft Preview',
    readTime: '15 min read',
    lastUpdated: 'TBD by Secretariat',
    pdfUrl: null,
    pdfNote: 'Final print-ready PDF is pending copyediting by the Secretariat. Structured briefing text is available below.',
    citation:
      'The Geneva MUN Secretariat. "Background Guide: Closing the Maternal Healthcare Gap (UNCSW)." Inaugural Session, Geneva.',
    checklist: {
      wordCount: '750–1,100 words (excluding works cited)',
      citationStyle: 'APA 7th or UN Document Symbols',
      deadline: 'TBD by Secretariat'
    },
    sections: [
      {
        heading: 'Mandate',
        body: [
          'The Commission on the Status of Women (CSW) is the principal global intergovernmental body under ECOSOC dedicated exclusively to gender equality and the advancement of women.',
          'Rather than issuing punitive directives, UNCSW negotiates agreed conclusions that shape national policy commitments, funding priorities, and coordination with agencies such as WHO and UNFPA.'
        ]
      },
      {
        heading: 'Historical Context',
        body: [
          'Preventable maternal deaths remain heavily concentrated where distance to clinics, shortages of trained midwives, unreliable cold-chain logistics, and post-conflict infrastructure damage overlap.',
          'Experience across South Asia, Sub-Saharan Africa, and Latin America demonstrates that modest investments in community health workers, emergency transport, and essential medicines often outperform centralized capital projects.'
        ]
      },
      {
        heading: 'Key Blocs',
        body: [
          'Financing & Aid Donors (e.g., Norway, United Kingdom, France, United States) emphasize predictable multi-year pledges and transparent outcome metrics.',
          'Field-Implementation States (e.g., India, Nigeria, Colombia) stress rural clinic autonomy, local midwife retention, and transport vouchers.',
          'Infrastructure & Bilateral Partners (e.g., China, Russia) prioritize state-led hospital networks and bilateral medical training teams.'
        ]
      },
      {
        heading: 'Guiding Questions',
        body: [
          'How should international financing prioritize retaining trained midwives in rural districts rather than building understaffed urban facilities?',
          'What safeguards keep cold-chain obstetric supplies moving across post-conflict or disrupted corridors?',
          'How can national ministries track maternal outcomes accurately without burdening small local clinics?'
        ]
      }
    ]
  },
  {
    id: 'guide-ip',
    committee: 'IP',
    title: 'Correspondent Handbook & Broadsheet Style Guide',
    topicSummary:
      'Reporting ethics, treaty citation verification, press-briefing protocol, and deadline standards for the conference closing broadsheet.',
    releaseStatus: 'Outline Ready',
    readTime: '10 min read',
    lastUpdated: 'TBD by Secretariat',
    pdfUrl: null,
    pdfNote: 'Sample broadsheet templates and press credentials will be attached prior to committee kickoff.',
    citation:
      'The Geneva MUN Secretariat. "Correspondent Handbook & Broadsheet Style Guide (IP)." Inaugural Session, Geneva.',
    checklist: {
      wordCount: '400–650 words per dispatch',
      citationStyle: 'AP / Archival Newsroom Style (primary source links)',
      deadline: 'Rolling during committee sessions'
    },
    sections: [
      {
        heading: 'Mandate',
        body: [
          'The International Press documents committee proceedings across DISEC, UNHRC, and UNCSW as independent correspondents, analysts, and fact-checkers.',
          'Press delegates do not vote on resolutions, but their published questions and dispatches directly test the factual accuracy and diplomatic credibility of floor statements.'
        ]
      },
      {
        heading: 'Historical Context',
        body: [
          'Geneva’s diplomatic press corps—operating out of the Palais des Nations since the League of Nations era—established the expectation that multilateral negotiations remain open to plain-language scrutiny.',
          'Our newsroom favors calm, exact reporting over sensationalism: quote exact wording, name the treaty article being cited, and note what delegates declined to answer.'
        ]
      },
      {
        heading: 'Key Blocs',
        body: [
          'Wire Agency Desk: fast, neutral session summaries and vote tallies.',
          'Broadsheet & Analysis Desks: contextual interviews, coalition profiles, and closing essays.',
          'Verification Desk: independent checking of treaty citations, historical dates, and figures spoken on the floor.'
        ]
      },
      {
        heading: 'Guiding Questions',
        body: [
          'Which procedural motions or quiet amendments actually changed the substance of a draft resolution?',
          'Did a delegate’s floor claim align with their country’s published voting record or treaty reservations?',
          'How can a dispatch stay readable to an outsider who has never attended a MUN session?'
        ]
      }
    ]
  }
];
