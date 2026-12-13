export const resumeData = {
    personalDetails: {
        name: "Akshay E",
        title: "Backend Developer | Python, Django, Node.js, TypeScript",
        title2: "Backend Developer & Multi-Tenant SaaS Specialist",
        location: "Calicut, Kerala, India",
        phone: "+91 8075951964",
        email: "akshay.e.elayadath@gmail.com",
        github: "https://github.com/akshay55518",
        linkedin: "https://linkedin.com/in/akshay55518",
        instagram: "https://instagram.com/akshay55518",
        resumeLink: "/resume.pdf",
        profileImage: "/profile.png"
    },
    professionalSummary: "Backend Developer building production multi-tenant SaaS platforms in hospitality, CRM, e-commerce, and HR. Strong in REST API design, authentication and RBAC, MongoDB and PostgreSQL, payment and messaging integrations, and AWS cloud infrastructure.",
    skills: [
        {
            category: "Languages & Frameworks",
            items: ["Python", "TypeScript", "JavaScript (Node.js)", "SQL", "Django", "Django REST Framework", "Flask", "API Maker"]
        },
        {
            category: "Databases & Async",
            items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Celery", "WebSockets", "Django Channels"]
        },
        {
            category: "Cloud, DevOps & Tools",
            items: ["AWS (EC2, S3, RDS, SES, Translate)", "Docker", "Nginx", "PM2", "Git", "Postman", "Swagger"]
        },
        {
            category: "Auth & Architecture",
            items: ["JWT", "OAuth2 (UAE Pass)", "OTP", "Scope-Aware RBAC", "Multi-Tenant Design", "REST API Design"]
        },
        {
            category: "Integrations & APIs",
            items: ["Stripe", "WhatsApp Cloud API", "Firebase", "Amazon Translate", "Payment Gateways"]
        },
        {
            category: "Frontend & Additional",
            items: ["React", "Tailwind CSS", "Vite", "OpenCV", "MediaPipe", "NumPy"]
        }
    ],
    experience: [
        {
            role: "Backend Developer (Python and Node.js)",
            company: "Brandmagics",
            duration: "Nov 2025 – Present",
            achievements: [
                "Hotel guest-services SaaS (TypeScript, MongoDB): Built 100+ APIs for orders, bookings, staff, SLA escalation and analytics (PDF/Excel export); added passwordless OTP login via WhatsApp and Firebase.",
                "Translation pipeline: Built an async Amazon Translate pipeline with a SHA-256 cache, auto-translating content into 18 languages.",
                "QR/NFC tag platform: Migrated a Django backend to TypeScript (150+ APIs, 34 schemas); built tag generation, QR/barcode printing to S3, Stripe purchasing and WhatsApp OTP registration.",
                "CRM and campaign platform: Owned the backend for contacts, email campaigns with open/click tracking and opportunity pipelines; Celery/Redis delivery, S3 storage, bulk import.",
                "Multi-module SaaS and sales-ops platform: Designed scope-aware RBAC with Redis-cached permissions and active-unit switching; rebuilt a sales-ops backend (29+ tables, 100+ endpoints) with staff, storefront and API-key auth.",
                "Certificate platform (Django, DRF): Built UAE Pass OAuth2 login, Stripe cycle billing and a multi-level commission engine.",
                "HR and task platforms (Django, Channels): Built tenant-isolated HR APIs, real-time WebSocket chat and PDF reporting."
            ]
        },
        {
            role: "Python Developer",
            company: "Protec",
            duration: "Jul 2025 – Oct 2025",
            achievements: [
                "Built Django/DRF APIs with pagination, filtering and role-based permissions, plus admin analytics.",
                "Created admin-side APIs for monitoring, user management, and operational dashboards.",
                "Optimized database queries and refactored backend logic to significantly improve response times."
            ]
        },
        {
            role: "Python Developer Trainee",
            company: "Quest Innovative Solutions",
            duration: "Jun 2023 – Feb 2024",
            achievements: [
                "Built Django and Flask applications with authentication, CRUD operations and REST APIs on SQL databases.",
                "Acquired strong foundations in Python programming, object-oriented concepts, and relational schema design.",
                "Implemented secure authentication flows and integrated third-party RESTful APIs."
            ]
        }
    ],
    projects: [
        {
            title: "Hotel Guest-Services SaaS Platform",
            description: "High-performance production SaaS managing orders, bookings, guest requests, and automated SLA escalations across hospitality properties.",
            category: "Production SaaS",
            highlights: [
                "Engineered 100+ REST APIs for guest orders, reservations, staff assignment, and SLA escalation tracking.",
                "Implemented passwordless OTP authentication using WhatsApp Cloud API and Firebase auth.",
                "Built real-time operational analytics with automated PDF and Excel reporting export pipelines.",
                "Designed multi-tenant MongoDB schemas ensuring isolated, low-latency guest operations."
            ],
            frameworks: ["TypeScript", "Node.js", "MongoDB", "WhatsApp Cloud API", "Firebase", "AWS S3", "REST APIs"]
        },
        {
            title: "QR / NFC Smart Tag Platform",
            description: "End-to-end platform for automated QR and NFC tag provisioning, digital asset rendering, Stripe checkouts, and customer onboarding.",
            category: "SaaS & IoT",
            highlights: [
                "Migrated legacy Django backend to TypeScript architecture spanning 150+ APIs and 34 schemas.",
                "Built automated tag generation engine rendering dynamic QR and barcodes with streaming to AWS S3.",
                "Integrated Stripe checkout and recurring purchasing workflows alongside WhatsApp OTP customer registration."
            ],
            frameworks: ["TypeScript", "Node.js", "AWS S3", "Stripe", "WhatsApp Cloud API", "Docker", "Nginx"]
        },
        {
            title: "Multi-Module SaaS & Sales-Ops Architecture",
            description: "Scalable sales-operations backend featuring dynamic unit switching, scope-aware permission caching, and unified storefront APIs.",
            category: "Enterprise Backend",
            highlights: [
                "Designed scope-aware RBAC with Redis-cached permissions and active-unit context switching.",
                "Rebuilt sales-ops backend spanning 29+ relational tables and 100+ secure endpoints.",
                "Architected multi-credential security supporting internal staff, storefront customers, and API-key access."
            ],
            frameworks: ["Python", "Django", "Django REST Framework", "Redis", "PostgreSQL", "RBAC", "API Security"]
        },
        {
            title: "CRM & Multi-Channel Campaign Engine",
            description: "Data-driven marketing and CRM backend handling contact management, async email delivery, telemetry tracking, and bulk data imports.",
            category: "Distributed Systems",
            highlights: [
                "Owned backend systems for contacts, opportunity pipelines, and segmented email campaigns.",
                "Engineered async message distribution using Celery and Redis to handle bulk delivery efficiently.",
                "Integrated real-time email open and click telemetry with Amazon S3 storage and bulk CSV/Excel imports."
            ],
            frameworks: ["Python", "Django", "Celery", "Redis", "AWS S3", "AWS SES", "PostgreSQL"]
        },
        {
            title: "Automated Multi-Lingual Translation Pipeline",
            description: "High-throughput asynchronous content localization pipeline translating platform data into 18 languages with SHA-256 caching.",
            category: "Cloud & Async",
            highlights: [
                "Engineered an async translation worker leveraging Amazon Translate for real-time localization in 18 languages.",
                "Constructed an intelligent SHA-256 caching layer to eliminate redundant API calls and optimize cloud costs.",
                "Seamlessly integrated with multi-tenant microservices with fault-tolerant retry strategies."
            ],
            frameworks: ["Python", "Amazon Translate", "AWS S3", "SHA-256 Caching", "Redis", "Asyncio"]
        },
        {
            title: "Certificate & Licensing Platform",
            description: "Digital compliance and certification engine with national identity verification, automated subscription billing, and commission logic.",
            category: "FinTech & GovTech",
            highlights: [
                "Integrated UAE Pass OAuth2 authentication for secure government-grade digital identity verification.",
                "Implemented Stripe cycle billing subscription workflows with automated invoice generation.",
                "Engineered a multi-level commission calculation engine distributing affiliate earnings accurately."
            ],
            frameworks: ["Django", "Django REST Framework", "UAE Pass OAuth2", "Stripe", "PostgreSQL", "Celery"]
        },
        {
            title: "Tenant-Isolated HR & Real-time Task System",
            description: "Human resources and collaboration platform providing strict tenant data isolation, live team messaging, and automated audit reporting.",
            category: "Real-time SaaS",
            highlights: [
                "Built tenant-isolated HR and task management REST APIs ensuring strict data segregation.",
                "Implemented real-time bidirectional messaging and notifications using Django Channels and WebSockets.",
                "Automated PDF document and performance report generation pipelines."
            ],
            frameworks: ["Django", "Django Channels", "WebSockets", "Redis", "PostgreSQL", "PDF Reporting"]
        },
        {
            title: "AirBooking Platform",
            description: "Full-stack flight booking platform with JWT authentication, admin approval workflows, flight search, and background queues.",
            category: "Full Stack",
            highlights: [
                "Built Django/DRF APIs for authentication, flight search, and booking workflows.",
                "Implemented an admin approval workflow for user registration and role-based permissions.",
                "Added asynchronous background processing with Celery + Redis and React/Tailwind frontend."
            ],
            frameworks: ["Django", "Django REST Framework", "SimpleJWT", "Celery", "Redis", "React", "Tailwind CSS"]
        }
    ],
    education: [
        {
            degree: "B.Tech in Mechanical Engineering",
            institution: "Ponnaiyah Ramajayam Institute of Science and Technology, Tamil Nadu",
            year: "Graduated 2023"
        },
        {
            degree: "Higher Secondary Certificate (HSC)",
            institution: "St. Pauls Higher Secondary School, Calicut University",
            year: "Completed"
        },
        {
            degree: "Secondary School Leaving Certificate (SSLC)",
            institution: "St Francis English Medium School, Kozhikode",
            year: "Completed"
        }
    ]
};
