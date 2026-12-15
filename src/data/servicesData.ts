import { ServiceCategory, WhyChooseUsItem } from "../types";

export const companyDetails = {
  name: "Merydian Data Solution",
  division: "Grow Technologies Partner Network",
  tagline: "ADVANCED IT, SOFTWARE & COMPLIANCE ENGINEERING",
  slogan: "EMPOWERING DIGITAL GROWTH & DATA SECURITY",
  experienceYears: 11,
  aboutUs: "Merydian Data Solution, operating in strategic alignment with growtechnologies.in, is a premier IT services, software development, and compliance engineering powerhouse based in Salem, Tamil Nadu. We specialize in high-precision software development, web & mobile architectures, secure payment gateway integrations, and certified digital compliance operations (such as WCAG accessibility PDFs, automated network data zoning, and structural content matrix transformations).",
  vision: "To lead global businesses toward seamless digital transformation through pioneering software development, highly-secure integrations, and absolute data compliance standards.",
  mission: "To deliver elite, compliant, and scale-optimized digital services—ranging from custom web applications to automated data pipelines—enabling continuous enterprise growth.",
  contact: {
    address: "3/329/C, Thaneer Panthal Vattam, Enam Vadukathampatti, Salem - 636307, Tamil Nadu, India",
    operationalAddress: "3/329/C, Thaneer Panthal Vattam, Enam Vadukathampatti, Salem - 636307, Tamil Nadu, India",
    phones: ["8754016601", "7010659842"],
    emails: ["info.merydiandatasolution@gmail.com"],
    website: "www.merydiandatasolutions.com",
    mapUrl: "https://share.google/Dndwx2nMsp9IGlJpf"
  }
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "accessibility",
    title: "Accessibility Services",
    description: "Industry-standard formatting to make digital resources compliant, structured, and accessible for everyone.",
    icon: "Eye",
    services: [
      {
        id: "apdf",
        code: "01",
        title: "APDF",
        subtitle: "Accessibility PDF",
        description: "Leading-edge PDF processing designed to remove barriers and fulfill legal standards globally.",
        points: [
          "Converts normal PDFs into fully accessible, interactive formats",
          "Supports screen readers and assistive tech for visually impaired users",
          "Ensures global compliance with WCAG 2.1 & ADA standards",
          "Improves document structure, reading order, and navigation tags"
        ],
        icon: "FileText"
      }
    ]
  },
  {
    id: "digitalization",
    title: "Document & Digitalization",
    description: "Automated network systems, geographic data optimization, and advanced media flow edits.",
    icon: "Binary",
    services: [
      {
        id: "andp",
        code: "02A",
        title: "ANDP Zoning",
        subtitle: "Automated Network Data Processing",
        description: "Intelligent processing to partition and route data across large enterprise systems securely.",
        points: [
          "Optimizes large-scale, complex data networks",
          "Improves data transmission speed, overall performance, and reliability",
          "Provides efficient and intelligent data zoning and access control",
          "Ensures robust network security and data integrity"
        ],
        icon: "Network"
      },
      {
        id: "cog",
        code: "02B",
        title: "COG Zoning",
        subtitle: "Center of Gravity Zoning",
        description: "Optimizing operational vectors and data routing to reduce systemic friction.",
        points: [
          "Identifies key operational sectors and optimal geographic distribution",
          "Optimizes resource distribution and critical data stream movement",
          "Reduces administrative latency and overhead cost",
          "Enhances overall core business performance"
        ],
        icon: "MapPin"
      },
      {
        id: "nln",
        code: "02C",
        title: "NLN Editing",
        subtitle: "Non-Linear Editing",
        description: "Highly flexible video and audio editing with accurate control over timing and media arrays.",
        points: [
          "Enables flexible, high-precision video and audio editing workflows",
          "Supports real-time preview, multi-track editing, and seamless playback",
          "Delivers precise, itemized control over active media content",
          "Ideally suited for digital media and content production industries"
        ],
        icon: "Scissors"
      },
      {
        id: "lff",
        code: "02D",
        title: "LFF Editing",
        subtitle: "Linear Flow Editing",
        description: "Long-form editorial pipelines specialized for high-capacity media like documentaries and features.",
        points: [
          "Tailor-made for long-form content projects such as films and documentaries",
          "Ensures exceptionally smooth, coherent narrative and content flow",
          "Maintains absolute precision in chronological sequence and timing",
          "Enhances structural video and audio output quality"
        ],
        icon: "Film"
      },
      {
        id: "adaex",
        code: "02E",
        title: "ADAEX Zoning",
        subtitle: "Advanced Data Distribution",
        description: "Advanced architecture for secure and decentralized department-to-department data delivery.",
        points: [
          "Advanced secure data distribution system",
          "Optimizes cross-departmental data transfer pipelines",
          "Guarantees seamless architectural scalability and flexibility",
          "Provides enhanced corporate data security and encryption"
        ],
        icon: "ShieldAlert"
      },
      {
        id: "dnr",
        code: "02F",
        title: "DNR Editing & Zoning",
        subtitle: "Dynamic Media Editing",
        description: "On-the-fly dynamic media slicing and segmentation for rapid indexing and retrieval.",
        points: [
          "Delivers real-time dynamic multimedia editing",
          "Intelligently segments media content for enhanced indexing",
          "Enables swift modifications and instant revision handling",
          "Improves final multimedia export resolution and qualities"
        ],
        icon: "Cpu"
      }
    ]
  },
  {
    id: "voice",
    title: "Voice & Semi-Voice",
    description: "Multichannel support hubs combining high-performing human systems with automation.",
    icon: "PhoneCall",
    services: [
      {
        id: "vsv",
        code: "03",
        title: "Voice & Semi-Voice Process",
        subtitle: "Customer Communication Matrix",
        description: "High-quality, reliable support desks configured for multi-channel inbound and outbound activities.",
        points: [
          "Comprehensive customer support via telephone calls, professional email, and instant live chat",
          "Handles high-volume inbound and outbound support operations",
          "Combines experienced human personnel with intelligent automated workflows",
          "Provides robust, redundant multichannel communication infrastructure"
        ],
        icon: "Headphones"
      }
    ]
  },
  {
    id: "conversion",
    title: "Digital Publishing",
    description: "Interactive manuscript and layout conversions across reflowable and target digital book reader formats.",
    icon: "BookOpen",
    services: [
      {
        id: "epub",
        code: "04",
        title: "E-Pub, XML, HTML Conversion",
        subtitle: "Digital Publishing Solutions",
        description: "Seamless conversion processes to package manuscripts for top-tier digital publishing ecosystems.",
        points: [
          "Converts complex manuscripts into standardized EPUB and Amazon Kindle formats",
          "Supports immersive, interactive, and reflowable digital layouts",
          "Guarantees pixel-perfect cross-device compatibility for diverse e-readers",
          "Delivers clean, error-free markup (XML, XHTML, and CSS)"
        ],
        icon: "Codepen"
      }
    ]
  },
  {
    id: "medical-coding",
    title: "Medical Coding",
    description: "Translating healthcare diagnoses, treatments, and procedures into globally audited standardized codes.",
    icon: "HeartPulse",
    services: [
      {
        id: "medcode",
        code: "05",
        title: "Medical Coding Services",
        subtitle: "Clinical Classification Standards",
        description: "Ensure complete accuracy, regulatory compliance, and optimization of health records.",
        points: [
          "Converts clinical diagnoses, conditions, and procedures into precise codes",
          "Guarantees accurate and complete clinical documentation support",
          "Ensures flawless integration with insurance claims and direct reimbursement",
          "Maintains absolute compliance with standard codes: ICD-10, CPT, and HCPCS"
        ],
        icon: "ClipboardCheck"
      }
    ]
  },
  {
    id: "medical-billing",
    title: "Medical Billing",
    description: "Flawless claim lifecycle tracking, eligibility verification, and revenue cycle management.",
    icon: "Activity",
    services: [
      {
        id: "medbill",
        code: "06",
        title: "Medical Billing Operations",
        subtitle: "Revenue Cycle Assurance",
        description: "Streamlining cash flows for medical clinics and practitioners with maximum compliance.",
        points: [
          "Processes medical claims accurately and efficiently to reduce turnaround time",
          "Verifies real-time insurance eligibility and precise active coverage status",
          "Significantly reduces claim denial percentages and avoids payment delays",
          "Maximizes timely reimbursement and comprehensive revenue management"
        ],
        icon: "DollarSign"
      }
    ]
  },
  {
    id: "software",
    title: "Software Engineering",
    description: "High-performance bespoke development, enterprise-level CRM/ERP solutions, and custom mobile apps.",
    icon: "Code",
    services: [
      {
        id: "custom-soft",
        code: "DEV1",
        title: "Custom Software",
        subtitle: "Bespoke Solutions",
        description: "Building scalable and highly functional applications custom-designed around your business vectors.",
        points: [
          "Tailor-made software architectures explicitly designed for your workflows",
          "Significantly boosts operational throughput, efficiency, and team productivity",
          "Engineered using highly modern, future-proof, and secure stacks"
        ],
        icon: "Laptop"
      },
      {
        id: "enterprise-soft",
        code: "DEV2",
        title: "Enterprise Solutions",
        subtitle: "ERP & CRM Architectures",
        description: "Interlinking complex corporate departments into centralized, highly secure software nodes.",
        points: [
          "End-to-end design and deployment of robust ERP and CRM systems",
          "Streamlines supply chains, sales pipelines, and financial tracking",
          "Enhances company-wide collaborative document indexing and live analytics dashboards"
        ],
        icon: "Building2"
      },
      {
        id: "mobile-soft",
        code: "DEV3",
        title: "Mobile App Development",
        subtitle: "Android & iOS Applications",
        description: "Stellar customer-facing app builds that run flawlessly on both modern mobile platforms.",
        points: [
          "Native-grade Android and iOS application architectures",
          "User-centric design focusing on high performance, elegant UX, and offline capabilities",
          "Drives interactive engagement and increases brand customer loyalty"
        ],
        icon: "Smartphone"
      }
    ]
  }
];

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "10+ Years Experience",
    description: "A decade of delivering top-tier innovative and reliable data processing, medical billing, and software development solutions.",
    icon: "Clock",
    stat: "10+"
  },
  {
    title: "Skilled Professionals",
    description: "An elite, multidisciplinary team of systems engineers, accessibility encoders, medical coders, and support executives.",
    icon: "Users",
    stat: "50+"
  },
  {
    title: "Innovative Solutions",
    description: "Deploying the latest AI-driven zoning, responsive web standards, and secure automated pipelines to optimize overheads.",
    icon: "Lightbulb",
    stat: "100%"
  },
  {
    title: "Reliable Support",
    description: "Proactive communication, round-the-clock systems monitoring, and dedicated client feedback loops you can fully trust.",
    icon: "HeartHandshake",
    stat: "24/7"
  }
];

export const commitments = [
  {
    title: "Agile Development Methodology",
    description: "Adapting quickly, delivering in weekly increments, and allowing constant evolution based on client feedback."
  },
  {
    title: "Continuous Improvement Process",
    description: "Regularly auditing systems and upskilling talent to integrate modern digital accessibility and data standards."
  },
  {
    title: "High-Quality Testing (QA)",
    description: "Conducting robust unit tests, WCAG accessibility validations, code reviews, and integration runs at every project stage."
  },
  {
    title: "Customer-Centric Approach",
    description: "Treating clients as long-term strategic partners, styling every system and process around their unique business needs."
  }
];
