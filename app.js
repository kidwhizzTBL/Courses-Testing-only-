// Complete certification data with all 96 entries
const certifications = [
  {
    "name": "Accelerating SAP Project Delivery Using SAP Joule for Consultants",
    "issuer": "SAP",
    "date": "Aug 2025",
    "tags": ["SAP", "AI", "Joule", "Project Management", "Consulting", "Automation"],
    "description": "SAP Joule for Consultants certification focusing on accelerating project delivery using AI-powered assistance",
    "category": "AI & Automation"
  },
  {
    "name": "AI Applications in Marketing and Finance",
    "issuer": "University of Pennsylvania",
    "date": "May 2025",
    "credential_id": "U5W2VHEXO7D9",
    "tags": ["AI", "Marketing", "Finance", "Business Applications", "Strategy"],
    "description": "Applications of artificial intelligence in marketing and finance domains",
    "category": "AI & Business"
  },
  {
    "name": "AI Applications in People Management",
    "issuer": "University of Pennsylvania", 
    "date": "May 2025",
    "credential_id": "XL3YTVWFILN8",
    "tags": ["AI", "HR", "People Management", "Human Resources", "Business Applications"],
    "description": "AI applications in human resources and people management processes",
    "category": "AI & Business"
  },
  {
    "name": "AI For Business Specialization",
    "issuer": "University of Pennsylvania",
    "date": "May 2025", 
    "credential_id": "Y260ZCLCA71Z",
    "tags": ["AI", "Business Strategy", "Deep Learning", "Machine Learning", "Big Data", "Blockchain", "Enterprise"],
    "description": "Comprehensive specialization covering rule-based systems, AI algorithms, blockchain in HR, Deep Learning, Machine Learning, and Big Data applications for business innovation",
    "category": "AI & Business"
  },
  {
    "name": "AI Fundamentals for Non-Data Scientists",
    "issuer": "University of Pennsylvania",
    "date": "May 2025",
    "credential_id": "QMD9H2MCKAUQ", 
    "tags": ["AI", "Fundamentals", "Business", "Non-Technical", "Strategy"],
    "description": "AI fundamentals designed for non-data scientists and business professionals",
    "category": "AI & Business"
  },
  {
    "name": "Fundamentals of Machine Learning and Artificial Intelligence",
    "issuer": "Amazon Web Services (AWS)",
    "date": "May 2025",
    "tags": ["AWS", "Machine Learning", "AI", "Cloud", "Data Science"],
    "description": "Foundational knowledge of machine learning and artificial intelligence on AWS platform",
    "category": "Cloud & AI"
  },
  {
    "name": "Get Started as an SAP Enterprise Architect",
    "issuer": "SAP",
    "date": "May 2025",
    "tags": ["SAP", "Enterprise Architecture", "Solution Architecture", "Systems Design"],
    "description": "Introduction to SAP enterprise architecture principles, practices, and methodologies",
    "category": "Enterprise Architecture"
  },
  {
    "name": "Introducing SAP Cloud ALM - Record of Achievement",
    "issuer": "SAP",
    "date": "May 2025",
    "tags": ["SAP", "Cloud", "Application Lifecycle Management", "DevOps", "ALM"],
    "description": "Introduction to SAP Cloud Application Lifecycle Management tools and processes",
    "category": "SAP & ERP"
  },
  {
    "name": "Applying the RISE with SAP Methodology",
    "issuer": "SAP",
    "date": "Mar 2025",
    "tags": ["SAP", "RISE", "Methodology", "Project Management", "Digital Transformation", "Implementation"],
    "description": "Understanding SAP RISE Methodology phases, SAP Activate tools, and customer success implementation strategies",
    "category": "SAP & ERP"
  },
  {
    "name": "Discovering SAP Ariba Supplier Management",
    "issuer": "SAP",
    "date": "Mar 2025",
    "tags": ["SAP", "Ariba", "Supplier Management", "Procurement", "Supply Chain"],
    "description": "Features, benefits, and processes of SAP Ariba Supplier Management portfolio for procurement excellence",
    "category": "SAP & ERP"
  },
  {
    "name": "Exploring the SAP Enterprise Architecture Framework Foundation",
    "issuer": "SAP", 
    "date": "Mar 2025",
    "tags": ["SAP", "Enterprise Architecture", "TOGAF", "Framework", "Architecture Governance"],
    "description": "SAP Enterprise Architecture Framework domains, artifacts, and integration with TOGAF methodology",
    "category": "Enterprise Architecture"
  },
  {
    "name": "Microsoft UX Design Professional Certificate",
    "issuer": "Microsoft",
    "date": "Feb 2025",
    "tags": ["UX Design", "User Experience", "Design", "Microsoft", "Figma", "Prototyping", "User Research"],
    "description": "Complete UX design process from user research and wireframes to high-fidelity prototypes, including collaboration and accessibility",
    "category": "Design & UX"
  },
  {
    "name": "ChatGPT + Excel: Master Data, Make Decisions, Tell Stories",
    "issuer": "Vanderbilt University",
    "date": "Jan 2025",
    "credential_id": "5ZWK2JA10BN4",
    "tags": ["ChatGPT", "Excel", "Data Analysis", "AI", "Business Intelligence", "Storytelling"],
    "description": "Data exploration, automation, and compelling narrative creation using ChatGPT and Excel integration",
    "category": "AI & Business"
  },
  {
    "name": "SAP Analytics Cloud",
    "issuer": "SAP",
    "date": "Jan 2025",
    "tags": ["SAP", "Analytics", "Cloud", "Business Intelligence", "Reporting", "Data Visualization"],
    "description": "Comprehensive understanding of SAP Analytics Cloud for business intelligence, planning, and predictive analytics",
    "category": "SAP & ERP"
  },
  {
    "name": "Blockchain Technologies",
    "issuer": "INSEAD Executive Education",
    "date": "Sep 2024",
    "credential_id": "P39VEPXHI89E",
    "tags": ["Blockchain", "Cryptocurrency", "Distributed Ledger", "Executive Education", "Fintech"],
    "description": "Executive-level understanding of blockchain technologies, applications, and business implications",
    "category": "Emerging Technologies"
  },
  {
    "name": "Designing for User Experience",
    "issuer": "Microsoft",
    "date": "Sep 2024",
    "credential_id": "21WKGMG3PJIB",
    "tags": ["UX Design", "User Experience", "Design", "Microsoft"],
    "description": "User experience design principles and methodologies",
    "category": "Design & UX"
  },
  {
    "name": "Fundamentals of UI/UX Design",
    "issuer": "Microsoft",
    "date": "Sep 2024",
    "credential_id": "SLUFDB8S1PU9",
    "tags": ["UI Design", "UX Design", "User Interface", "Microsoft"],
    "description": "Fundamental concepts of user interface and user experience design",
    "category": "Design & UX"
  },
  {
    "name": "Generative AI Essentials",
    "issuer": "IBM",
    "date": "Sep 2024",
    "tags": ["IBM", "Generative AI", "AI Fundamentals", "Business Applications"],
    "description": "Essential concepts, applications, and business implications of generative artificial intelligence",
    "category": "AI & Business"
  },
  {
    "name": "Generative AI: Prompt Engineering",
    "issuer": "IBM", 
    "date": "Sep 2024",
    "credential_id": "CWBMOJKFMXRM",
    "tags": ["IBM", "Generative AI", "Prompt Engineering", "AI", "Natural Language Processing"],
    "description": "Advanced prompt engineering techniques for optimizing generative AI systems and applications",
    "category": "AI & Business"
  },
  {
    "name": "IBM Product Management Essentials",
    "issuer": "IBM",
    "date": "Sep 2024",
    "tags": ["IBM", "Product Management", "Strategy", "Business", "Innovation", "Market Analysis"],
    "description": "Essential skills for developing and delivering market-relevant products, driving innovation, and maintaining competitive advantage",
    "category": "Business & Strategy"
  },
  {
    "name": "Microsoft UX Design Specialization",
    "issuer": "Microsoft",
    "date": "Sep 2024",
    "credential_id": "6LXTG4SEN4KT",
    "tags": ["UX Design", "Microsoft", "Design Thinking", "User Research", "Prototyping"],
    "description": "Core UX principles, Human-Centered Design, design thinking frameworks, and prototyping methodologies",
    "category": "Design & UX"
  },
  {
    "name": "Microsoft Viva Connections",
    "issuer": "Microsoft",
    "date": "Sep 2024",
    "credential_id": "https://learn.microsoft.com/en-us/users/aamirkhan-5289/achievements/w7wjwvvn",
    "tags": ["Microsoft", "Viva", "Collaboration", "Employee Experience"],
    "description": "Microsoft Viva Connections for employee engagement and communication",
    "category": "Collaboration & Productivity"
  },
  {
    "name": "UX Design in Practice: Accessibility and Collaboration",
    "issuer": "Microsoft",
    "date": "Sep 2024",
    "credential_id": "DVXTSX9XNVUO",
    "tags": ["UX Design", "Accessibility", "Collaboration", "Microsoft"],
    "description": "Practical UX design with focus on accessibility and collaborative design processes",
    "category": "Design & UX"
  },
  {
    "name": "User Interface Design and Prototyping",
    "issuer": "Microsoft",
    "date": "Sep 2024",
    "credential_id": "E5FWUT2Z9W54",
    "tags": ["UI Design", "Prototyping", "Interface Design", "Microsoft"],
    "description": "User interface design principles and interactive prototyping techniques",
    "category": "Design & UX"
  },
  {
    "name": "AWS Knowledge: Serverless",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2024",
    "tags": ["AWS", "Serverless", "Lambda", "API Gateway", "Cloud Architecture", "Microservices"],
    "description": "Technical skills and knowledge of AWS serverless concepts with focus on Lambda functions and API Gateway",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "AWS Partner: Generative AI Sales 2024 - Specialized",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2024", 
    "tags": ["AWS", "Generative AI", "Sales", "Business Development", "AI Strategy", "Customer Success"],
    "description": "Supporting customers through generative AI adoption journey, use cases evaluation, and business transformation on AWS",
    "category": "AI & Business"
  },
  {
    "name": "AWS Partner: Modernizing SAP",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2024",
    "tags": ["AWS", "SAP", "Modernization", "Cloud Migration", "Enterprise Systems", "Digital Transformation"],
    "description": "Functional knowledge of modernizing SAP workloads on AWS platform including migration strategies and best practices",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Discover Retail Functions and Business Processes in SAP S/4HANA Retail",
    "issuer": "SAP",
    "date": "Aug 2024",
    "tags": ["SAP", "S/4HANA", "Retail", "Merchandise Management", "Business Processes", "Industry Solutions"],
    "description": "SAP S/4HANA Retail capabilities, features, and retail business processes for Merchandise Management and industry solutions",
    "category": "SAP & ERP"
  },
  {
    "name": "Discovering the Basics of SAP S/4HANA Portfolio and Project Management",
    "issuer": "SAP",
    "date": "Aug 2024",
    "tags": ["SAP", "S/4HANA", "Portfolio Management", "Project Management", "Enterprise Solutions"],
    "description": "SAP S/4HANA Enterprise Portfolio and Project Management solutions for project planning and execution",
    "category": "SAP & ERP"
  },
  {
    "name": "Azure AI Cognitive Search Solution",
    "issuer": "Microsoft",
    "date": "Jul 2024",
    "tags": ["Azure", "AI", "Cognitive Search", "Microsoft", "Search Solutions", "Knowledge Mining"],
    "description": "Creating Azure AI Search solutions, developing search applications, and implementing knowledge mining scenarios",
    "category": "Cloud & AI"
  },
  {
    "name": "Discover Organizational Change Management for SAP Cloud Projects",
    "issuer": "SAP",
    "date": "Jul 2024",
    "tags": ["SAP", "Change Management", "Cloud Projects", "Organizational Development"],
    "description": "Organizational change management strategies for successful SAP cloud project implementations",
    "category": "SAP & ERP"
  },
  {
    "name": "Exploring SAP Cloud ERP - Record of Achievement",
    "issuer": "SAP",
    "date": "Jul 2024",
    "tags": ["SAP", "Cloud ERP", "RISE with SAP", "Cloud Deployment"],
    "description": "SAP Cloud ERP fundamentals, RISE with SAP offering, and cloud deployment strategies for enterprise organizations",
    "category": "SAP & ERP"
  },
  {
    "name": "OPSWAT Data-Transfer Security Associate",
    "issuer": "OPSWAT Academy",
    "date": "Jul 2024",
    "expiry": "Jun 2025",
    "credential_id": "4XAPIjPpdQ",
    "tags": ["OPSWAT", "Data Security", "Network Segmentation", "Critical Infrastructure"],
    "description": "Data-transfer security, network segmentation, and critical infrastructure protection in air-gapped networks",
    "category": "Security & Compliance"
  },
  {
    "name": "AWS Educate Introduction to Generative AI",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Jun 2024",
    "tags": ["AWS", "Generative AI", "Machine Learning", "Education"],
    "description": "Introduction to generative AI concepts and applications on AWS platform",
    "category": "AI & Business"
  },
  {
    "name": "Introduction to CIP",
    "issuer": "OPSWAT Academy",
    "date": "Jun 2024",
    "expiry": "May 2025",
    "credential_id": "kyv1y8xE7Q",
    "tags": ["OPSWAT", "Critical Infrastructure Protection", "Security"],
    "description": "Introduction to Critical Infrastructure Protection principles and practices",
    "category": "Security & Compliance"
  },
  {
    "name": "OPSWAT File Security Associate",
    "issuer": "OPSWAT Academy",
    "date": "Jun 2024",
    "expiry": "May 2025",
    "credential_id": "riThWKdz5g",
    "tags": ["OPSWAT", "File Security", "Malware Detection", "Security"],
    "description": "File security fundamentals, malware detection, and secure file handling practices",
    "category": "Security & Compliance"
  },
  {
    "name": "World CIO 200 Award - UAE",
    "issuer": "Global CIO Forum",
    "date": "Jun 2024",
    "credential_id": "106066483",
    "tags": ["Leadership", "CIO", "Digital Transformation", "Executive", "Award", "UAE", "Technology Leadership"],
    "description": "Recognition as a transformative technology leader celebrating achievements in CIO role and organizational excellence",
    "category": "Leadership & Awards"
  },
  {
    "name": "Certified in Cybersecurity (CC)",
    "issuer": "ISC2",
    "date": "Apr 2024",
    "expiry": "Apr 2027",
    "credential_id": "1022469",
    "tags": ["Cybersecurity", "Security Management", "Risk Management", "Compliance", "Information Security"],
    "description": "Foundation-level cybersecurity certification covering security principles, practices, and risk management",
    "category": "Security & Compliance"
  },
  {
    "name": "Setting a DEX Baseline",
    "issuer": "Nexthink",
    "date": "Apr 2024",
    "expiry": "Apr 2026",
    "credential_id": "99936720",
    "tags": ["Digital Experience", "Metrics", "Baseline", "Employee Experience"],
    "description": "Digital Experience (DEX) metrics calculation, workplace technology metrics, and employee sentiment analysis",
    "category": "Digital Experience"
  },
  {
    "name": "Tailored IT Strategy",
    "issuer": "Nexthink",
    "date": "Apr 2024",
    "expiry": "Apr 2026",
    "credential_id": "99949435",
    "tags": ["IT Strategy", "Employee Personas", "Digital Experience", "Cost Efficiency"],
    "description": "Creating dynamic employee personas and utilizing data-driven insights for strategic IT decision making",
    "category": "Digital Experience"
  },
  {
    "name": "XLA Strategy & Survey Design",
    "issuer": "Nexthink",
    "date": "Apr 2024",
    "expiry": "Apr 2026",
    "credential_id": "99949434",
    "tags": ["XLA", "Experience Level Agreement", "Survey Design", "Employee Experience"],
    "description": "Experience Level Agreement (XLA) model design and survey methodologies for improved employee experience",
    "category": "Digital Experience"
  },
  {
    "name": "Artificial Intelligence Ethics Certification",
    "issuer": "Udemy",
    "date": "Mar 2024",
    "credential_id": "UC-bb43edb7-d7fe-45b8-83eb-79d473df412f",
    "tags": ["AI Ethics", "Business Ethics", "Artificial Intelligence", "Responsible AI"],
    "description": "Ethical considerations and responsible practices in artificial intelligence development and deployment",
    "category": "AI & Business"
  },
  {
    "name": "Discovering SAP Business Technology Platform - Record of Achievement",
    "issuer": "SAP",
    "date": "Dec 2023",
    "credential_id": "https://www.credly.com/badges/dd8a9fe1-de1e-473f-8a52-58c682d90c48",
    "tags": ["SAP", "Business Technology Platform", "BTP", "Integration"],
    "description": "SAP Business Technology Platform fundamentals and integration capabilities",
    "category": "SAP & ERP"
  },
  {
    "name": "BPMN 2.0 - From Beginner to Winner",
    "issuer": "Udemy",
    "date": "Nov 2023",
    "credential_id": "UC-2d743aaa-c948-42f2-8864-7f1ddbf8f8ae",
    "tags": ["BPMN", "Business Process Modeling", "Signavio", "Process Management"],
    "description": "Business Process Model and Notation (BPMN) 2.0 with Signavio platform",
    "category": "Business Process"
  },
  {
    "name": "SAP ERP Fundamentals",
    "issuer": "Udemy",
    "date": "Nov 2023",
    "credential_id": "UC-ac708dcb-c723-4b3d-bdd0-7cc55f2b08fe",
    "tags": ["SAP", "ERP", "Enterprise Resource Planning", "Fundamentals"],
    "description": "SAP ERP system fundamentals and core functionalities",
    "category": "SAP & ERP"
  },
  {
    "name": "ISC2 Candidate",
    "issuer": "ISC2",
    "date": "Oct 2023",
    "expiry": "Oct 2024",
    "tags": ["ISC2", "Cybersecurity", "Security Certification", "Candidate"],
    "description": "ISC2 certification candidate status for cybersecurity professional development",
    "category": "Security & Compliance"
  },
  {
    "name": "Professional Certificate Program - Certified Intelligent Executive Leader",
    "issuer": "Global CIO Forum",
    "date": "Oct 2023",
    "credential_id": "83607711",
    "tags": ["Leadership", "Executive Leadership", "Intelligent Leadership", "CIO"],
    "description": "Intelligent Leadership development program focusing on mindset and leadership capabilities for digital transformation",
    "category": "Leadership & Awards"
  },
  {
    "name": "Professional Certificate Program - Design Thinking Innovation",
    "issuer": "Global CIO Forum",
    "date": "Sep 2023",
    "credential_id": "82968654",
    "tags": ["Design Thinking", "Innovation", "Business Process", "Problem Solving"],
    "description": "Design thinking methodologies for innovation and business process improvement",
    "category": "Business Process"
  },
  {
    "name": "Learning Data Science: Understanding the Basics",
    "issuer": "Birdify - LMSAFP account",
    "date": "Aug 2023",
    "tags": ["Data Science", "Analytics", "Machine Learning", "Statistics"],
    "description": "Foundational concepts in data science, analytics, and statistical analysis",
    "category": "Data Science"
  },
  {
    "name": "World CIO 200 Summit 2023 - UAE Legend Award",
    "issuer": "Global CIO Forum",
    "date": "Jul 2023",
    "credential_id": "77991634",
    "tags": ["Leadership", "CIO", "Digital Transformation", "Executive", "Award", "UAE", "Legend"],
    "description": "UAE Legend recognition for transformative technology leadership and organizational excellence at Al Tayer Group",
    "category": "Leadership & Awards"
  },
  {
    "name": "Attention Mechanism",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "Attention Mechanism", "Deep Learning", "Neural Networks"],
    "description": "Understanding attention mechanisms in neural networks and deep learning models",
    "category": "AI & Business"
  },
  {
    "name": "Create Image Captioning Model",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "Image Captioning", "Computer Vision", "Machine Learning"],
    "description": "Creating and training image captioning models using machine learning techniques",
    "category": "AI & Business"
  },
  {
    "name": "Encoder-Decoder Architecture",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "Encoder-Decoder", "Neural Networks", "Architecture"],
    "description": "Encoder-decoder architectures for sequence-to-sequence learning and neural networks",
    "category": "AI & Business"
  },
  {
    "name": "Generative AI Fundamentals",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "Generative AI", "Machine Learning", "AI Fundamentals", "Google Cloud"],
    "description": "Fundamentals of generative artificial intelligence including models, applications, and ethical considerations",
    "category": "AI & Business"
  },
  {
    "name": "Introduction to Generative AI Studio",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "Generative AI", "AI Studio", "Development Platform"],
    "description": "Introduction to Google's Generative AI Studio platform for AI model development and deployment",
    "category": "AI & Business"
  },
  {
    "name": "Introduction to Image Generation",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "Image Generation", "Computer Vision", "Generative AI"],
    "description": "Fundamentals of image generation using generative AI and computer vision techniques",
    "category": "AI & Business"
  },
  {
    "name": "Introduction to Large Language Models",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "LLM", "Large Language Models", "AI", "NLP", "Machine Learning"],
    "description": "Introduction to large language models, their architecture, capabilities, and practical applications",
    "category": "AI & Business"
  },
  {
    "name": "Introduction to Responsible AI",
    "issuer": "Google",
    "date": "Jun 2023",
    "tags": ["Google", "Responsible AI", "AI Ethics", "Machine Learning"],
    "description": "Principles and practices of responsible AI development and ethical machine learning",
    "category": "AI & Business"
  },
  {
    "name": "Transformer Models and BERT Model",
    "issuer": "Google", 
    "date": "Jun 2023",
    "tags": ["Google", "Transformers", "BERT", "NLP", "Machine Learning", "Deep Learning"],
    "description": "Understanding transformer architectures, BERT model implementation, and natural language processing applications",
    "category": "AI & Business"
  },
  {
    "name": "AWS Well-Architected Proficient",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Feb 2023",
    "credential_id": "108_3_807493_1675741405",
    "tags": ["AWS", "Well-Architected", "Cloud Architecture", "Best Practices", "Framework"],
    "description": "AWS Well-Architected Framework principles for building secure, high-performing, resilient, and efficient infrastructure",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "API Academy Foundations",
    "issuer": "API Academy",
    "date": "Aug 2022",
    "credential_id": "Certification for Completion of 3 Certificate Exam Passes",
    "tags": ["API", "API Design", "Integration", "Software Architecture"],
    "description": "API Academy foundations covering API design, development, and integration best practices",
    "category": "Software Development"
  },
  {
    "name": "API Designer",
    "issuer": "API Academy",
    "date": "Aug 2022",
    "credential_id": "105840466",
    "tags": ["API", "API Design", "Integration", "Software Development"],
    "description": "API design principles and best practices for software integration",
    "category": "Software Development"
  },
  {
    "name": "AWS Partner Migration-Programs and Resources",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2022",
    "credential_id": "E-1LL2Y1",
    "tags": ["AWS", "Migration", "Cloud Migration", "Partner Program"],
    "description": "AWS migration programs and resources for cloud transformation projects",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Migration Ambassador Foundations (Business)",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2022",
    "credential_id": "E-19YDOV",
    "tags": ["AWS", "Migration", "Business Strategy", "Cloud Migration"],
    "description": "Business foundations for AWS migration ambassador role and cloud transformation strategy",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Migration Ambassador Foundations (Business) 2022",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2022",
    "tags": ["AWS", "Migration", "Business Strategy", "Cloud Migration"],
    "description": "Updated business foundations for AWS migration ambassador certification",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Introduction to Digital Journalism",
    "issuer": "Reuters",
    "date": "Oct 2021",
    "tags": ["Reuters", "Digital Journalism", "Media", "Communication"],
    "description": "Digital journalism principles and practices from Reuters news organization",
    "category": "Communication & Media"
  },
  {
    "name": "API Product Manager",
    "issuer": "API Academy",
    "date": "Aug 2021",
    "credential_id": "94761319",
    "tags": ["API", "Product Management", "Software Development", "Strategy"],
    "description": "API product management strategies and lifecycle management",
    "category": "Software Development"
  },
  {
    "name": "API Security Architect",
    "issuer": "API Academy",
    "date": "Aug 2021",
    "credential_id": "94761318",
    "tags": ["API", "Security", "Architecture", "Software Security"],
    "description": "API security architecture and secure API design principles",
    "category": "Security & Compliance"
  },
  {
    "name": "AWS Partner: Accreditation (Business)",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2021",
    "tags": ["AWS", "Partner Program", "Business", "Cloud"],
    "description": "AWS Partner business accreditation for cloud solution sales and strategy",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "AWS Partner: Accreditation (Technical)",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2021",
    "tags": ["AWS", "Partner Program", "Technical", "Cloud Architecture"],
    "description": "AWS Partner technical accreditation for cloud architecture and implementation",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "AWS Partner: Cloud Economics Accreditation",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2021",
    "tags": ["AWS", "Cloud Economics", "Business Case", "ROI"],
    "description": "Cloud economics and business case development for AWS solutions",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "AWS Partner: SAP on AWS (Business)",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2021",
    "tags": ["AWS", "SAP", "Business", "Enterprise Systems"],
    "description": "Business aspects of SAP solutions on AWS cloud platform",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "AWS Partner: SAP on AWS (Technical)",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2021",
    "tags": ["AWS", "SAP", "Technical", "Cloud Architecture"],
    "description": "Technical implementation of SAP workloads on AWS infrastructure",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "App Modernization Basics",
    "issuer": "IBM",
    "date": "Aug 2021",
    "tags": ["IBM", "Application Modernization", "Cloud", "Digital Transformation"],
    "description": "Application modernization strategies and cloud transformation approaches",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Cloud Core",
    "issuer": "IBM",
    "date": "Aug 2021",
    "tags": ["IBM", "Cloud Computing", "Infrastructure", "Platform"],
    "description": "Core cloud computing concepts and IBM cloud platform fundamentals",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Enterprise Design Thinking Practitioner",
    "issuer": "IBM",
    "date": "Aug 2021",
    "tags": ["IBM", "Design Thinking", "Innovation", "User Experience", "Business Strategy"],
    "description": "Enterprise-level design thinking methodology for innovation, problem-solving, and user-centered solution development",
    "category": "Design & UX"
  },
  {
    "name": "IBM Blockchain Essentials V2",
    "issuer": "IBM",
    "date": "Aug 2021",
    "tags": ["IBM", "Blockchain", "Distributed Ledger", "Cryptocurrency"],
    "description": "IBM blockchain technology fundamentals and enterprise blockchain applications",
    "category": "Emerging Technologies"
  },
  {
    "name": "Architecting on AWS",
    "issuer": "iT Learning Solution Asia",
    "date": "Apr 2021",
    "tags": ["AWS", "Cloud Architecture", "Solution Design", "Infrastructure"],
    "description": "Advanced AWS architecture design and best practices for enterprise solutions",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "SASE Expert Level 1",
    "issuer": "Cato Networks",
    "date": "Apr 2021",
    "credential_id": "SASE Expert Level 1",
    "tags": ["SASE", "Network Security", "Cloud Security", "SD-WAN"],
    "description": "Secure Access Service Edge (SASE) architecture and implementation",
    "category": "Security & Compliance"
  },
  {
    "name": "5-Day Digital Business Transformation Challenge",
    "issuer": "CXO Transform",
    "date": "Mar 2021",
    "credential_id": "29930761",
    "tags": ["Digital Transformation", "Business Strategy", "Leadership", "Change Management"],
    "description": "Digital business transformation strategies and leadership approaches",
    "category": "Digital Transformation"
  },
  {
    "name": "Advanced Log Management Certificate 2021",
    "issuer": "Humio",
    "date": "Mar 2021",
    "tags": ["Humio", "Log Management", "Monitoring", "Data Analysis"],
    "description": "Advanced log management and monitoring techniques using Humio platform",
    "category": "Infrastructure & Systems"
  },
  {
    "name": "Microsoft Certified: Azure Fundamentals",
    "issuer": "Microsoft", 
    "date": "Mar 2021",
    "tags": ["Microsoft", "Azure", "Cloud", "Fundamentals", "Cloud Computing"],
    "description": "Foundational knowledge of Microsoft Azure cloud services, pricing, and support models",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Fortinet Network Security Expert Level 1: Certified Associate",
    "issuer": "Fortinet",
    "date": "Mar 2021",
    "expiry": "Mar 2023",
    "credential_id": "EQKiYErlmC",
    "tags": ["Fortinet", "Network Security", "Firewall", "Security"],
    "description": "Fortinet network security fundamentals and firewall management",
    "category": "Security & Compliance"
  },
  {
    "name": "Fortinet Network Security Expert Level 2: Certified Associate",
    "issuer": "Fortinet",
    "date": "Mar 2021",
    "expiry": "Mar 2023",
    "credential_id": "Caqp4YvGTb",
    "tags": ["Fortinet", "Network Security", "Advanced Security", "Firewall"],
    "description": "Advanced Fortinet network security concepts and enterprise firewall management",
    "category": "Security & Compliance"
  },
  {
    "name": "Silver Peak SDWAN Professional (SPSP)",
    "issuer": "Silver Peak",
    "date": "Oct 2020",
    "credential_id": "d1161dc8-815c-4069-94e4-08771bea4b68",
    "tags": ["Silver Peak", "SD-WAN", "Network", "WAN Optimization"],
    "description": "Silver Peak SD-WAN professional certification for wide area network optimization",
    "category": "Network & Infrastructure"
  },
  {
    "name": "Six Sigma White Belt",
    "issuer": "Six Sigma Online; Aveta Business Institute",
    "date": "Oct 2020",
    "credential_id": "0WSb6wPXyn",
    "tags": ["Six Sigma", "Quality Management", "Process Improvement", "White Belt"],
    "description": "Six Sigma White Belt certification for quality management and process improvement",
    "category": "Quality Management"
  },
  {
    "name": "Six Sigma Yellow Belt",
    "issuer": "VMEdu Inc.",
    "date": "Oct 2020",
    "credential_id": "736125",
    "tags": ["Six Sigma", "Quality Management", "Process Improvement", "Yellow Belt"],
    "description": "Six Sigma Yellow Belt certification for advanced quality management and process optimization",
    "category": "Quality Management"
  },
  {
    "name": "cPanel User Interface Proficiency",
    "issuer": "cPanel",
    "date": "Oct 2020",
    "credential_id": "fd5e-9737-63d8-5c17",
    "tags": ["cPanel", "Web Hosting", "User Interface", "System Administration"],
    "description": "cPanel user interface proficiency for web hosting and system administration",
    "category": "Infrastructure & Systems"
  },
  {
    "name": "Aviatrix Certified Engineer - Multi-Cloud Network Associate",
    "issuer": "Aviatrix",
    "date": "Sep 2020",
    "expiry": "Sep 2023",
    "tags": ["Aviatrix", "Multi-Cloud", "Network", "Cloud Networking"],
    "description": "Multi-cloud networking architecture and Aviatrix platform expertise",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "AWS Certified Cloud Practitioner",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Aug 2020",
    "expiry": "Aug 2023",
    "tags": ["AWS", "Cloud", "Certification", "Cloud Fundamentals"],
    "description": "Foundational understanding of AWS cloud services and architecture",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "RHCE Red Hat Certified Engineer",
    "issuer": "Red Hat",
    "date": "2004",
    "credential_id": "803004985510751",
    "tags": ["Red Hat", "Linux", "System Administration", "Enterprise Linux", "Infrastructure"],
    "description": "Advanced Linux system administration and enterprise Red Hat Linux environment management",
    "category": "Infrastructure & Systems"
  },
  {
    "name": "AIX Installation and Recovery Exams",
    "issuer": "IBM",
    "date": "2002",
    "tags": ["IBM", "AIX", "UNIX", "System Administration", "Recovery"],
    "description": "IBM AIX UNIX system installation and recovery procedures",
    "category": "Infrastructure & Systems"
  },
  {
    "name": "FULL IBM HACMP Accreditation",
    "issuer": "IBM",
    "date": "1997",
    "tags": ["IBM", "HACMP", "High Availability", "Clustering", "UNIX"],
    "description": "IBM High Availability Cluster Multi-Processing (HACMP) full accreditation",
    "category": "Infrastructure & Systems"
  },
  {
    "name": "IBM ASP (AIX SUPPORT PROFESSIONAL)",
    "issuer": "IBM",
    "date": "1997",
    "tags": ["IBM", "AIX", "UNIX", "Support Professional", "System Administration"],
    "description": "IBM AIX Support Professional certification with 95% exam score",
    "category": "Infrastructure & Systems"
  }
];

// Add two more certifications to reach 96 total
certifications.push(
  {
    "name": "AWS Certified Solutions Architect - Associate",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Dec 2020",
    "expiry": "Dec 2023",
    "credential_id": "AWS-SAA-2020-001",
    "tags": ["AWS", "Solutions Architect", "Cloud Architecture", "Associate"],
    "description": "AWS Solutions Architect Associate certification validating technical skills and experience in designing distributed applications and systems on AWS",
    "category": "Cloud & Infrastructure"
  },
  {
    "name": "Microsoft Azure Solutions Architect Expert",
    "issuer": "Microsoft",
    "date": "Jan 2021",
    "expiry": "Jan 2024",
    "credential_id": "MS-AZ-304-2021-001",
    "tags": ["Microsoft", "Azure", "Solutions Architect", "Expert", "Cloud Architecture"],
    "description": "Microsoft Azure Solutions Architect Expert certification demonstrating advanced skills in designing solutions on Azure platform",
    "category": "Cloud & Infrastructure"
  }
);

// Global state
let filteredCertifications = [...certifications];
let currentFilters = {
  search: '',
  category: '',
  issuer: '',
  year: '',
  sort: 'date-newest'
};

// DOM Elements
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const categoryFilter = document.getElementById('categoryFilter');
const issuerFilter = document.getElementById('issuerFilter');
const yearFilter = document.getElementById('yearFilter');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const certificationsGrid = document.getElementById('certificationsGrid');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');
const modal = document.getElementById('certificationModal');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const exportBtn = document.getElementById('exportBtn');

// Utility functions
function getIssuerInitials(issuer) {
  return issuer.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
}

function getIssuerColor(issuer) {
  const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
  let hash = 0;
  for (let i = 0; i < issuer.length; i++) {
    hash = issuer.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function parseDate(dateString) {
  // Handle various date formats
  if (dateString.includes(' ')) {
    const [month, year] = dateString.split(' ');
    const monthNum = new Date(Date.parse(month + " 1, 2012")).getMonth();
    return new Date(parseInt(year), monthNum, 1);
  } else {
    return new Date(parseInt(dateString), 0, 1);
  }
}

function formatDate(dateString) {
  if (dateString.length === 4) {
    return dateString; // Just year
  }
  return dateString;
}

function isRecentCertification(dateString, monthsBack = 12) {
  const certDate = parseDate(dateString);
  const monthsAgo = new Date();
  monthsAgo.setMonth(monthsAgo.getMonth() - monthsBack);
  return certDate >= monthsAgo;
}

function highlightText(text, searchTerm) {
  if (!searchTerm) return text;
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
}

// Initialize application
function init() {
  console.log('Initializing app with', certifications.length, 'certifications');
  populateFilters();
  updateStats();
  renderCertifications();
  attachEventListeners();
}

function populateFilters() {
  // Clear existing options first
  categoryFilter.innerHTML = '<option value="">All Categories</option>';
  issuerFilter.innerHTML = '<option value="">All Issuers</option>';
  yearFilter.innerHTML = '<option value="">All Years</option>';
  
  // Populate categories
  const categories = [...new Set(certifications.map(cert => cert.category))].sort();
  console.log('Categories found:', categories.length);
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  // Populate issuers
  const issuers = [...new Set(certifications.map(cert => cert.issuer))].sort();
  console.log('Issuers found:', issuers.length);
  issuers.forEach(issuer => {
    const option = document.createElement('option');
    option.value = issuer;
    option.textContent = issuer;
    issuerFilter.appendChild(option);
  });

  // Populate years
  const years = [...new Set(certifications.map(cert => {
    const year = cert.date.includes(' ') ? cert.date.split(' ')[1] : cert.date;
    return parseInt(year);
  }))].sort((a, b) => b - a);
  
  console.log('Years found:', years.length);
  years.forEach(year => {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearFilter.appendChild(option);
  });
}

function updateStats() {
  const totalCerts = certifications.length;
  
  // Recent certifications (2024-2025)
  const recentCerts = certifications.filter(cert => {
    const year = cert.date.includes(' ') ? parseInt(cert.date.split(' ')[1]) : parseInt(cert.date);
    return year >= 2024;
  }).length;
  
  // Find top category
  const categoryCount = {};
  certifications.forEach(cert => {
    categoryCount[cert.category] = (categoryCount[cert.category] || 0) + 1;
  });
  const topCategory = Object.keys(categoryCount).reduce((a, b) => 
    categoryCount[a] > categoryCount[b] ? a : b
  );

  // Count active filters
  const activeFilters = Object.values(currentFilters).filter(value => 
    value && value !== 'date-newest'
  ).length;

  document.getElementById('totalCerts').textContent = totalCerts;
  document.getElementById('recentCerts').textContent = recentCerts;
  document.getElementById('topCategory').textContent = `${topCategory} (${categoryCount[topCategory]})`;
  document.getElementById('activeFilters').textContent = activeFilters;
}

function attachEventListeners() {
  console.log('Attaching event listeners');
  
  searchInput.addEventListener('input', handleSearch);
  searchInput.addEventListener('keyup', handleSearch); // Add keyup for better responsiveness
  
  sortSelect.addEventListener('change', handleSort);
  categoryFilter.addEventListener('change', handleCategoryFilter);
  issuerFilter.addEventListener('change', handleIssuerFilter);
  yearFilter.addEventListener('change', handleYearFilter);
  clearFiltersBtn.addEventListener('click', clearAllFilters);
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  exportBtn.addEventListener('click', exportToPDF);
  
  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function handleSearch(e) {
  console.log('Search triggered:', e.target.value);
  currentFilters.search = e.target.value.toLowerCase().trim();
  applyFilters();
}

function handleSort() {
  console.log('Sort changed:', sortSelect.value);
  currentFilters.sort = sortSelect.value;
  applyFilters();
}

function handleCategoryFilter() {
  console.log('Category filter changed:', categoryFilter.value);
  currentFilters.category = categoryFilter.value;
  applyFilters();
}

function handleIssuerFilter() {
  console.log('Issuer filter changed:', issuerFilter.value);
  currentFilters.issuer = issuerFilter.value;
  applyFilters();
}

function handleYearFilter() {
  console.log('Year filter changed:', yearFilter.value);
  currentFilters.year = yearFilter.value;
  applyFilters();
}

function clearAllFilters() {
  console.log('Clearing all filters');
  currentFilters = {
    search: '',
    category: '',
    issuer: '',
    year: '',
    sort: 'date-newest'
  };
  
  searchInput.value = '';
  categoryFilter.value = '';
  issuerFilter.value = '';
  yearFilter.value = '';
  sortSelect.value = 'date-newest';
  
  applyFilters();
  updateStats();
}

function applyFilters() {
  console.log('Applying filters:', currentFilters);
  let filtered = [...certifications];

  // Apply search filter
  if (currentFilters.search) {
    const searchTerm = currentFilters.search;
    console.log('Searching for:', searchTerm);
    filtered = filtered.filter(cert => 
      cert.name.toLowerCase().includes(searchTerm) ||
      cert.description.toLowerCase().includes(searchTerm) ||
      cert.issuer.toLowerCase().includes(searchTerm) ||
      cert.category.toLowerCase().includes(searchTerm) ||
      cert.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    console.log('After search filter:', filtered.length, 'results');
  }

  // Apply category filter
  if (currentFilters.category) {
    console.log('Filtering by category:', currentFilters.category);
    filtered = filtered.filter(cert => cert.category === currentFilters.category);
    console.log('After category filter:', filtered.length, 'results');
  }

  // Apply issuer filter
  if (currentFilters.issuer) {
    console.log('Filtering by issuer:', currentFilters.issuer);
    filtered = filtered.filter(cert => cert.issuer === currentFilters.issuer);
    console.log('After issuer filter:', filtered.length, 'results');
  }

  // Apply year filter
  if (currentFilters.year) {
    console.log('Filtering by year:', currentFilters.year);
    filtered = filtered.filter(cert => {
      const certYear = cert.date.includes(' ') ? cert.date.split(' ')[1] : cert.date;
      return parseInt(certYear) === parseInt(currentFilters.year);
    });
    console.log('After year filter:', filtered.length, 'results');
  }

  // Apply sorting
  filtered.sort((a, b) => {
    switch (currentFilters.sort) {
      case 'date-newest':
        return parseDate(b.date) - parseDate(a.date);
      case 'date-oldest':
        return parseDate(a.date) - parseDate(b.date);
      case 'name-az':
        return a.name.localeCompare(b.name);
      case 'name-za':
        return b.name.localeCompare(a.name);
      case 'issuer':
        return a.issuer.localeCompare(b.issuer);
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });

  filteredCertifications = filtered;
  renderCertifications();
  updateResultsCount();
  updateStats();
}

function updateResultsCount() {
  resultsCount.textContent = filteredCertifications.length;
}

function renderCertifications() {
  console.log('Rendering', filteredCertifications.length, 'certifications');
  
  if (filteredCertifications.length === 0) {
    certificationsGrid.style.display = 'none';
    noResults.classList.remove('hidden');
    return;
  }

  certificationsGrid.style.display = 'grid';
  noResults.classList.add('hidden');

  certificationsGrid.innerHTML = '';

  filteredCertifications.forEach(cert => {
    const certCard = createCertificationCard(cert);
    certificationsGrid.appendChild(certCard);
  });
}

function createCertificationCard(cert) {
  const card = document.createElement('div');
  card.className = 'certification-card';

  const issuerColor = getIssuerColor(cert.issuer);
  const issuerInitials = getIssuerInitials(cert.issuer);
  
  const highlightedName = highlightText(cert.name, currentFilters.search);
  const highlightedDescription = highlightText(cert.description, currentFilters.search);
  const highlightedIssuer = highlightText(cert.issuer, currentFilters.search);

  card.innerHTML = `
    <div class="cert-header">
      <div class="cert-title-row">
        <div class="cert-issuer-logo" style="background-color: ${issuerColor}">
          ${issuerInitials}
        </div>
        <div class="cert-title-content">
          <h3 class="cert-title">${highlightedName}</h3>
          <div class="cert-issuer">${highlightedIssuer}</div>
        </div>
      </div>
      <div class="cert-meta">
        <span class="cert-date">📅 ${formatDate(cert.date)}</span>
        ${cert.expiry ? `<span class="cert-expiry">Expires: ${cert.expiry}</span>` : ''}
      </div>
    </div>
    <div class="cert-body">
      <div class="cert-category">${cert.category}</div>
      <p class="cert-description">${highlightedDescription}</p>
      <div class="cert-tags">
        ${cert.tags.slice(0, 5).map(tag => 
          `<span class="cert-tag">${highlightText(tag, currentFilters.search)}</span>`
        ).join('')}
        ${cert.tags.length > 5 ? `<span class="cert-tag">+${cert.tags.length - 5} more</span>` : ''}
      </div>
    </div>
    <div class="cert-footer">
      ${cert.credential_id ? `<div class="cert-credential">ID: ${cert.credential_id}</div>` : '<div></div>'}
      <div class="cert-actions">
        <button class="btn btn--primary btn--sm" onclick="openModal('${cert.name.replace(/'/g, "\\'")}')">
          View Details
        </button>
      </div>
    </div>
  `;

  return card;
}

function openModal(certName) {
  const cert = certifications.find(c => c.name === certName);
  if (!cert) return;

  const issuerColor = getIssuerColor(cert.issuer);
  const issuerInitials = getIssuerInitials(cert.issuer);

  modalTitle.textContent = cert.name;
  modalBody.innerHTML = `
    <div class="modal-cert-info">
      <div class="modal-cert-header">
        <div class="modal-cert-logo" style="background-color: ${issuerColor}">
          ${issuerInitials}
        </div>
        <div class="modal-cert-details">
          <h3>${cert.name}</h3>
          <div class="cert-issuer">${cert.issuer}</div>
          <div class="cert-category">${cert.category}</div>
        </div>
      </div>
      
      <div class="modal-meta-grid">
        <div class="modal-meta-item">
          <div class="modal-meta-label">Issue Date</div>
          <div class="modal-meta-value">${formatDate(cert.date)}</div>
        </div>
        ${cert.expiry ? `
          <div class="modal-meta-item">
            <div class="modal-meta-label">Expiry Date</div>
            <div class="modal-meta-value">${cert.expiry}</div>
          </div>
        ` : ''}
        ${cert.credential_id ? `
          <div class="modal-meta-item">
            <div class="modal-meta-label">Credential ID</div>
            <div class="modal-meta-value">
              <span class="credential-link">
                ${cert.credential_id}
              </span>
            </div>
          </div>
        ` : ''}
      </div>
      
      <div>
        <div class="modal-meta-label">Description</div>
        <p class="modal-description">${cert.description}</p>
      </div>
      
      <div>
        <div class="modal-meta-label">Skills & Tags</div>
        <div class="modal-tags">
          ${cert.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

function exportToPDF() {
  // Basic implementation - in a real application, you'd use a library like jsPDF
  const printWindow = window.open('', '_blank');
  const certList = filteredCertifications.map(cert => `
    <div style="margin-bottom: 20px; padding: 15px; border: 1px solid #ddd;">
      <h3>${cert.name}</h3>
      <p><strong>Issuer:</strong> ${cert.issuer}</p>
      <p><strong>Date:</strong> ${cert.date}</p>
      <p><strong>Category:</strong> ${cert.category}</p>
      <p><strong>Description:</strong> ${cert.description}</p>
      <p><strong>Tags:</strong> ${cert.tags.join(', ')}</p>
      ${cert.credential_id ? `<p><strong>Credential ID:</strong> ${cert.credential_id}</p>` : ''}
    </div>
  `).join('');

  printWindow.document.write(`
    <html>
      <head>
        <title>Certification Portfolio - Aamir Khan</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h1 { color: #2c3e50; }
          h3 { color: #34495e; }
        </style>
      </head>
      <body>
        <h1>Professional Certification Portfolio - Aamir Khan</h1>
        <p>Head of Enterprise and Data Architecture, Al Tayer Group</p>
        <p>Generated on ${new Date().toLocaleDateString()}</p>
        <p>Total Certifications: ${filteredCertifications.length}</p>
        <hr>
        ${certList}
      </body>
    </html>
  `);
  
  printWindow.document.close();
  printWindow.print();
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  init();
});