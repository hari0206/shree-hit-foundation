/**
 * ============================================================================
 * SHREE HIT FOUNDATION — CENTRALIZED WEBSITE CONTENT & CONFIGURATION
 * ============================================================================
 * Edit this single file to update all copy, statistics, initiatives,
 * stories, contact details, and donation instructions across the website.
 *
 * NOTE ON DATA INTEGRITY:
 * - Core Vision, Mission, Guiding Principles, and Nine Commitments are taken
 *   directly from "Shree Hit Foundation Vision and Mission.pdf" (Dec 2026)
 *   and "Mangal Hit Registration Form.pdf".
 * - Placeholder fields (marked with comments or "[...]") are intentionally
 *   kept free of fabricated achievements or registration credentials until
 *   official verified figures are entered by the Foundation.
 */

window.SHREE_HIT_CONTENT = {
  brand: {
    name: "Shree Hit Foundation",
    hindiName: "श्री हित",
    tagline: "Nine commitments. One purpose.",
    region: "Sitapur, Uttar Pradesh, India",
    logoPath: "assets/images/shree-hit-emblem.jpg",
    wordmarkPath: "assets/images/shree-hit-wordmark.jpg",
    // Replace with official registration / legal details once finalized
    registrationNote:
      "Registration & compliance details (e.g., Trust/Society/Section 8 Registration No., 12A & 80G status) — update in assets/js/content.js.",
    copyrightYear: "2026"
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Initiatives", href: "#initiatives" },
    { label: "Our Impact", href: "#impact" },
    { label: "Gallery & Stories", href: "#stories" },
    { label: "Contact Us", href: "#contact" }
  ],

  hero: {
    eyebrow: "Shree Hit Foundation · Uttar Pradesh",
    headline: "Lasting well-being, built patiently with every village.",
    description:
      "Working alongside communities and in step with public systems across Uttar Pradesh—beginning with education and preventive healthcare, and extending to every foundation a family needs to flourish.",
    primaryCta: "Donate Now",
    secondaryCta: "Explore Our Work",
    image: "assets/images/hero-learning.jpg",
    imageAlt:
      "Children reading together with a community educator in a sunlit rural Uttar Pradesh courtyard"
  },

  about: {
    eyebrow: "About Us",
    headline: "Depth first; breadth after. Presence where public scale meets the last mile.",
    overview: [
      "Uttar Pradesh is home to more people than any other state in India. While public programmes provide essential scale, lasting change requires presence in the village, time with the family, and attention to the person at the edge of a programme’s reach.",
      "Shree Hit Foundation exists to do that patient work—complementing public systems rather than duplicating them, and building capacity in local people and institutions so change endures."
    ],
    image: "assets/images/about-community.jpg",
    imageAlt:
      "A community health worker speaking with women on a village veranda in Uttar Pradesh",
    imageCaption:
      "Community dialogue and door-to-door follow-up—treating every person as a partner, never a beneficiary.",
    vision: {
      label: "Our Vision",
      text: "A Uttar Pradesh in which every person has the means to learn, to stay well and to earn a dignified living, and in which no one’s prospects are decided by the village or family they are born into."
    },
    mission: {
      label: "Our Mission",
      text: "To work with communities, and in step with the State, to build lasting well-being across Uttar Pradesh, beginning with education and health, and extending to every foundation a family needs to flourish."
    },
    missionPillars: [
      {
        title: "Reach",
        description:
          "Going where need is greatest, including the last mile that larger programmes find hardest to cover."
      },
      {
        title: "Partnership",
        description:
          "Working alongside public systems and district authorities—strengthening what the State is already building."
      },
      {
        title: "Permanence",
        description:
          "Building local capacity so that communities own the work and progress continues long after our presence recedes."
      }
    ],
    valuesHeadline: "Six Guiding Principles",
    values: [
      {
        number: "01",
        title: "Complement, never duplicate",
        description:
          "We align with public programmes and fill genuine gaps instead of building parallel systems."
      },
      {
        number: "02",
        title: "Begin where it matters most",
        description:
          "Education and health come first, because every other human and economic capability rests upon them."
      },
      {
        number: "03",
        title: "Community ownership",
        description:
          "Local people shape the work, lead it on the ground, and carry it forward."
      },
      {
        number: "04",
        title: "Results over activity",
        description:
          "We count measurable outcomes in lives changed—not events held or materials distributed."
      },
      {
        number: "05",
        title: "Openness",
        description:
          "Clear baselines, honest reporting, and accounts kept open to independent audit and public scrutiny."
      },
      {
        number: "06",
        title: "Dignity",
        description:
          "The people we work with are partners with agency and voice, never beneficiaries to be managed."
      }
    ]
  },

  initiatives: {
    eyebrow: "Our Initiatives",
    headline: "Nine commitments across three pillars—starting with education and health.",
    intro:
      "We widen our work deliberately and never hurriedly. Each initiative aligns with public frameworks and begins only when local teams, partnerships, and systems are firmly in place.",
    featuredPrograms: [
      {
        id: "education",
        pillar: "Pillar I · Foundations of Capability",
        pillarKey: "capability",
        tag: "Starting Focus",
        title: "Foundational Education & Child Welfare",
        summary:
          "Helping every child stay in school, read with understanding, reason with numbers, and grow up safe and well-nourished alongside Anganwadi and school systems.",
        alignsWith: "Complements NEP 2020, NIPUN Bharat Mission & Poshan 2.0",
        image: "assets/images/initiative-education.jpg",
        imageAlt:
          "A local teacher guiding children in a sunlit village classroom in Uttar Pradesh"
      },
      {
        id: "mangal-hit",
        pillar: "Pillar I · Foundations of Capability",
        pillarKey: "capability",
        tag: "Flagship Weekly Camp",
        title: "Mangal Hit — Free Health Camp (Every Tuesday)",
        summary:
          "Weekly village health camps offering free vitals screening (BP, pulse, temperature, SpO2, weight, blood sugar), doctor consultation, essential medicines, and confidential referral follow-up.",
        alignsWith: "Complements Ayushman Bharat & primary public health centres",
        image: "assets/images/initiative-mangal-hit.jpg",
        imageAlt:
          "Doctor checking blood pressure of an elderly villager at the Mangal Hit Tuesday free health camp"
      },
      {
        id: "livelihood",
        pillar: "Pillar II · Dignity and Livelihood",
        pillarKey: "livelihood",
        tag: "Phased Expansion",
        title: "Women’s Empowerment, Skills & Livelihoods",
        summary:
          "Equipping women and youth with demand-driven skills, collective enterprise support, and dependable income sources so families can plan beyond the next wage.",
        alignsWith: "Complements Mission Shakti, Skill India Mission & DAY-NRLM",
        image: "assets/images/initiative-livelihood.jpg",
        imageAlt:
          "Rural Indian women collaborating in a sunlit tailoring and craft enterprise collective"
      },
      {
        id: "land-life",
        pillar: "Pillar III · Land and Life",
        pillarKey: "land",
        tag: "Phased Expansion",
        title: "Farmer Education, Animal Care & Environment",
        summary:
          "Practical soil and water knowledge in the farmer’s own language, humane care for village animals, and protection of local trees, air, and water bodies.",
        alignsWith: "Complements Krishi Vigyan Kendras (ICAR) & Mission LiFE",
        image: "assets/images/initiative-land-life.jpg",
        imageAlt:
          "A farmer in Uttar Pradesh inspecting healthy crops and young saplings in morning light"
      }
    ],
    // Complete directory of all 9 commitments from Section 5 of the Vision & Mission document
    allNineCommitments: [
      {
        pillar: "Foundations of Capability",
        pillarKey: "capability",
        name: "Education",
        aim: "Every child in school and learning, reading with understanding, reasoning with numbers, and completing schooling that opens real choices.",
        complements: "NEP 2020 · NIPUN Bharat Mission"
      },
      {
        pillar: "Foundations of Capability",
        pillarKey: "capability",
        name: "Health (incl. Mangal Hit)",
        aim: "Preventive and primary care within reach of every family, so illness is caught early and does not drain a household.",
        complements: "Ayushman Bharat"
      },
      {
        pillar: "Foundations of Capability",
        pillarKey: "capability",
        name: "Child Welfare",
        aim: "Every child safe, well-nourished and protected, at home, in school and in the community.",
        complements: "Saksham Anganwadi & Poshan 2.0 · Mission Vatsalya"
      },
      {
        pillar: "Dignity and Livelihood",
        pillarKey: "livelihood",
        name: "Women’s Empowerment",
        aim: "Women with the confidence, voice and means to decide for themselves, in the household, community and economy.",
        complements: "Mission Shakti"
      },
      {
        pillar: "Dignity and Livelihood",
        pillarKey: "livelihood",
        name: "Skill Development",
        aim: "Training tied to real demand, so that a skill leads to a job or an enterprise and not only to a certificate.",
        complements: "Skill India Mission"
      },
      {
        pillar: "Dignity and Livelihood",
        pillarKey: "livelihood",
        name: "Livelihood",
        aim: "Dependable, diversified sources of income that let a family plan beyond the next harvest or the next wage.",
        complements: "DAY-NRLM"
      },
      {
        pillar: "Land and Life",
        pillarKey: "land",
        name: "Farmer Education",
        aim: "Sound, practical knowledge on soil, water, inputs and markets, delivered in the farmer’s own setting and language.",
        complements: "Agricultural extension & Krishi Vigyan Kendras"
      },
      {
        pillar: "Land and Life",
        pillarKey: "land",
        name: "Animal Welfare",
        aim: "Humane care for the animals on which village life depends, and for those left without an owner or shelter.",
        complements: "Prevention of Cruelty to Animals Act, 1960"
      },
      {
        pillar: "Land and Life",
        pillarKey: "land",
        name: "Environment",
        aim: "Clean air, clean water and healthy soil, and a living landscape of trees and water bodies, protected for the next generation.",
        complements: "Mission LiFE"
      }
    ]
  },

  impact: {
    eyebrow: "Our Impact & Accountability",
    headline: "Public trust is earned in the open.",
    intro:
      "As Shree Hit Foundation begins operations in Uttar Pradesh, we publish only verified baselines and commitments—never inflated numbers. Update the live counters below in assets/js/content.js as field totals are audited.",
    // Replace placeholder values below with verified programme totals from field records
    metrics: [
      {
        value: "Every Tuesday",
        label: "Mangal Hit Health Camp Cadence",
        detail: "Free consultation, vitals screening, medicines & referral tracking — zero fee charged."
      },
      {
        value: "9",
        label: "Long-Term Commitments",
        detail: "Structured across 3 pillars, beginning deliberately with Education and Health."
      },
      {
        value: "[000+]",
        label: "Patients Registered (Baseline Field Slot)",
        detail: "Replace with verified Overall Serial No. total from Mangal Hit camp records."
      },
      {
        value: "[00]",
        label: "Partner Villages & Blocks",
        detail: "Replace with active Uttar Pradesh districts and gram panchayats served."
      }
    ],
    accountabilityTitle: "Five Commitments to Open Governance",
    accountabilityPoints: [
      "A stated baseline and a measurable target for every programme, set before it begins.",
      "A public annual report covering field activities, verified outcomes, and audited accounts.",
      "Accounts open to independent audit and full compliance with applicable Indian law.",
      "Regular review with district authorities and public departments concerned.",
      "The intellectual honesty to adapt or discontinue whatever does not deliver real change."
    ],
    transparencyBanner: {
      badge: "100% Open Ledger Commitment",
      text: "Every programme tracks totals-only confidential records and independent financial audits. Annual reports and audited statements will be published right here as each year closes."
    }
  },

  stories: {
    eyebrow: "Gallery & Stories",
    headline: "Moments from the field, told with dignity.",
    intro:
      "Illustrative field dispatches representing our work across Navinagar, Laharpur, and surrounding villages of Sitapur district, Uttar Pradesh. Replace these sample entries with verified local photographs and camp logs in assets/js/content.js.",
    featuredStory: {
      tag: "Sample Field Dispatch · Mangal Hit",
      title: "Tuesday mornings under the shade canopy: catching silent illness early.",
      excerpt:
        "Before a fever or untreated blood pressure forces a family into debt at a distant clinic, a Tuesday Mangal Hit camp brings basic screening, a doctor’s unhurried attention, and confidential follow-up within walking distance.",
      meta: "Health Pillar · Navinagar & Laharpur, District Sitapur",
      image: "assets/images/initiative-mangal-hit.jpg",
      imageAlt: "Mangal Hit Tuesday free health camp checkup in a rural Uttar Pradesh village",
      fullStory:
        "This sample story slot illustrates how Shree Hit Foundation documents field work without sensationalism. Each Mangal Hit camp records an Overall Serial Number, vitals (BP, pulse, temperature, weight, SpO2, blood sugar), doctor’s advice, and follow-up consent—keeping personal data confidential while measuring community health outcomes."
    },
    galleryItems: [
      {
        id: "story-reading",
        category: "Education",
        title: "Morning Reading Circles",
        caption:
          "Helping early-grade learners read with understanding and build confidence in foundational numeracy.",
        location: "Laharpur, District Sitapur, UP",
        image: "assets/images/hero-learning.jpg",
        imageAlt: "Children reading storybooks together in a village courtyard"
      },
      {
        id: "story-camp-prep",
        category: "Health Camp",
        title: "Setting Up at Dawn",
        caption:
          "Community volunteers preparing patient registration logs and vitals kits before Tuesday clinic hours open.",
        location: "Navinagar, Laharpur Tehsil, Sitapur",
        image: "assets/images/story-village-camp.jpg",
        imageAlt: "Volunteers setting up a rural health camp registration table under a tree"
      },
      {
        id: "story-child-care",
        category: "Child Welfare",
        title: "Safe, Nourished Childhoods",
        caption:
          "Supporting hygiene habits, nutrition awareness, and joyful early learning alongside local Anganwadi centres.",
        location: "Akbarpur, Laharpur, Sitapur",
        image: "assets/images/story-child-welfare.jpg",
        imageAlt: "Children washing hands and smiling before a meal in a rural courtyard"
      },
      {
        id: "story-women-collective",
        category: "Livelihood",
        title: "Skills Built for Local Demand",
        caption:
          "Collective workshops connecting women’s craftsmanship and enterprise planning to reliable household income.",
        location: "Andesh Nagar, District Sitapur, UP",
        image: "assets/images/initiative-livelihood.jpg",
        imageAlt: "Women collaborating in a community tailoring and craft workspace"
      },
      {
        id: "story-soil-trees",
        category: "Land & Life",
        title: "Soil, Water & Living Trees",
        caption:
          "Practical farmer-to-farmer conversations on soil health, water conservation, and protecting village greenery.",
        location: "Ania Kalan, Laharpur, Sitapur",
        image: "assets/images/initiative-land-life.jpg",
        imageAlt: "Farmer inspecting crops and young trees in morning light"
      },
      {
        id: "story-doorstep-listen",
        category: "Community",
        title: "Listening First",
        caption:
          "Taking time on village verandas to understand family needs before designing any intervention.",
        location: "Basantpur, District Sitapur, UP",
        image: "assets/images/about-community.jpg",
        imageAlt: "Community health worker speaking with women on a village veranda"
      }
    ]
  },

  contact: {
    eyebrow: "Contact Us",
    headline: "Walk with us, partner with a district, or volunteer on the ground.",
    intro:
      "Whether you represent a public department, a medical volunteer team for Mangal Hit, a community organisation, or a supporter who wants to know where resources go—we welcome your message.",
    details: {
      addressLabel: "Field & Registered Office",
      address: "Vill. & Post Navinagar, Tehsil Laharpur, District Sitapur, Uttar Pradesh — 261135",
      emailLabel: "Email",
      email: "contact@shreehitfoundation.org",
      phoneLabel: "Phone",
      phone: "+91 94534 46318",
      phoneHref: "tel:+919453446318",
      campHoursLabel: "Mangal Hit Free Health Camp",
      campHours: "Every Tuesday · Morning Hours (Update exact venue & timings)"
    },
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/shree-hit-foundation",
        note: "Shree Hit Foundation on LinkedIn"
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/shreehitfoundationindia",
        note: "@shreehitfoundationindia on Instagram"
      }
      // Add more channels below when active (e.g., X / YouTube)
    ]
  },

  donateModal: {
    eyebrow: "Support Shree Hit Foundation",
    title: "Invest in quiet, measurable change in Uttar Pradesh.",
    subtitle:
      "We begin with education and Tuesday Mangal Hit health camps—and keep every rupee open to independent audit.",
    note: "Replace this pledge flow with your live payment gateway (Razorpay / UPI / Bank Transfer) and verified tax-exemption certificate details in assets/js/content.js.",
    causes: [
      { id: "general", label: "Where Need Is Greatest (Education & Health)" },
      { id: "mangal-hit", label: "Mangal Hit — Weekly Free Health Camps" },
      { id: "education", label: "Foundational Literacy & Child Welfare" },
      { id: "livelihood", label: "Women’s Empowerment & Land Initiatives" }
    ],
    suggestedAmounts: ["₹1,000", "₹2,500", "₹5,000", "₹10,000"]
  }
};
