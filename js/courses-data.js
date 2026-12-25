/* =========================================================
   SkillCore Institute — Official Course Prospectus Data
   Source: Quick Presentation Institute.pdf (Zafarwal Campus)
   All 16 Courses with exact fees, durations, and syllabus.
   ========================================================= */

const SKILLCORE_META = {
  brand: 'SkillCore Institute',
  parent: 'A Project of Usman Computer Academy',
  tagline: 'Master Skills. Build Your Future.',
  since: '2005',
  campus: 'Zafarwal Campus',
  address: 'Near VTI, Darman Chowk, Shakargarh Road, Zafarwal, District Narowal',
  phonePrimary: '0313-1484718',
  phonePrimaryIntl: '923131484718',
  phoneSecondary: '0300-6114299',
  phoneSecondaryIntl: '923006114299',
  emailPrimary: 'info@skillcoreinstitute.com',
  emailAlt: 'skillcore@gmail.com',
  website: 'https://skillcoreinstitute.online/',
  websiteDisplay: 'skillcoreinstitute.online',
  socialHandle: '@skillcore.institute',
  ceo: 'Usman Hameed Minhas',
  director: 'Muhaddas Ahmed Rana',
  mapsZafarwal: 'https://www.google.com/maps/search/?api=1&query=Near+VTI+Darman+Chowk+Shakargarh+Road+Zafarwal+Narowal'
};

const SKILLCORE_CATEGORIES = [
  { id: 'all', label: 'All Courses' },
  { id: 'typing-office', label: 'Typing & Office' },
  { id: 'graphic-design', label: 'Graphic Design' },
  { id: 'business-freelancing', label: 'Business & Freelancing' },
  { id: 'hardware-english', label: 'Hardware, English & Lab' }
];

const SKILLCORE_COURSES = [
  {
    id: 'typing-inpage',
    code: 'TYP',
    image: 'assets/courses/typing-inpage.svg',
    title: 'Typing (English) & InPage (Urdu)',
    category: 'typing-office',
    categoryLabel: 'Typing & Office',
    fee: 6000,
    feeLabel: 'Rs. 6,000',
    feeUnit: 'Full Course',
    duration: '1 Month',
    icon: 'fa-solid fa-keyboard',
    gradient: 'linear-gradient(135deg, #16364D 0%, #28b84b 100%)',
    shortDesc: 'Master 60–100+ WPM English touch typing and industry-standard Urdu & regional script layout in InPage.',
    overview: 'Typing is the foundational skill for every computer professional. Combined with InPage by Concept Software Pvt. Ltd., this program builds high-speed English touch typing alongside Urdu, Arabic, Punjabi, Pashto, Balochi, Persian, and Sindhi desktop publishing.',
    modules: [
      { title: 'Home Row & Starting Position', desc: 'Proper hand placement, posture, and muscle-memory drills without looking down.' },
      { title: 'Speed & Accuracy Mastery', desc: 'Progressive exercises targeting 60–100+ WPM with minimal error rates.' },
      { title: 'Computer-Based Test Readiness', desc: 'Timed typing drills designed for government and private sector job tests.' },
      { title: 'InPage Urdu Interface & Scripts', desc: 'Urdu, Arabic, Punjabi, Pashto, Sindhi, Balochi, and Persian script setup.' },
      { title: 'Page Layout & Publishing', desc: 'Formatting Urdu letters, applications, newspapers, and printable documents.' },
      { title: 'Ergonomics & Daily Practice', desc: 'Healthy wrist posture, fatigue reduction, and daily typing productivity habits.' }
    ],
    outcomes: [
      'Save significant time on office documentation and data entry',
      'Pass government and private computer-based typing tests with confidence',
      'Design professional Urdu documents on Windows and Mac workflows',
      'Free up cognitive energy to focus on content instead of finding keys'
    ],
    extraTitle: 'Tips for Speed & Benefits of Touch Typing',
    extraItems: [
      '<strong>Correct Starting Position:</strong> Anchor fingers on the home row before every session.',
      '<strong>Do Not Look Down:</strong> Train muscle memory to locate keys without visual aid.',
      '<strong>Maintain Good Posture:</strong> Sit upright with flat feet and relaxed wrists.',
      '<strong>High-Speed Output:</strong> Professional typists achieve 60–100+ WPM accurately.',
      '<strong>Health & Low Fatigue:</strong> Reduces strain and mental effort during long work.',
      '<strong>InPage Standard:</strong> Pakistan’s leading Urdu & regional script publishing tool.'
    ]
  },
  {
    id: 'ms-office',
    code: 'OFF',
    image: 'assets/courses/ms-office.jpg',
    title: 'MS Office (Word, Excel, PowerPoint)',
    category: 'typing-office',
    categoryLabel: 'Typing & Office',
    fee: 6000,
    feeLabel: 'Rs. 6,000',
    feeUnit: 'Full Course',
    duration: '1 Month',
    icon: 'fa-solid fa-file-excel',
    gradient: 'linear-gradient(135deg, #0f3a5d 0%, #0284c7 100%)',
    shortDesc: 'Complete office automation covering Word documents, Excel formulas & charts, PowerPoint decks, and print settings.',
    overview: 'Master the complete Microsoft Office Suite used across corporate offices, schools, government departments, and businesses worldwide. Includes Word (.docx), Excel Workbooks, PowerPoint presentations, and essential print settings.',
    modules: [
      { title: 'Microsoft Word Fundamentals', desc: 'Create professional letters, reports, resumes, tables, shapes, charts, and SmartArt.' },
      { title: 'Word Collaboration & Mail Merge', desc: 'Spelling & grammar checker, bulk Mail Merge, Track Changes, and comments.' },
      { title: 'Excel Workbooks & Calculations', desc: 'Data organization, auto-recalculation, charts, and graphs for reporting.' },
      { title: 'Core Excel Functions', desc: 'Hands-on mastery of Auto Sum, IF, LOOKUP, VLOOKUP, HLOOKUP, MATCH, CHOOSE, DATE.' },
      { title: 'Microsoft PowerPoint Decks', desc: 'Interactive slide decks with graphics, animations, audio, and video storytelling.' },
      { title: 'Printing & Page Setup (Ctrl + P)', desc: 'Orientation, paper size (A4/Letter), margins, pages per sheet, and copies.' }
    ],
    outcomes: [
      'Build polished business letters, CVs, school papers, and office reports',
      'Automate finance, HR, and inventory sheets using core Excel formulas',
      'Deliver engaging presentations for classrooms, conferences, and boardrooms',
      'Prepare error-free printouts with exact margins and layout settings'
    ],
    extraTitle: 'Most Frequently Used Excel Functions',
    extraItems: [
      '<strong>Auto Sum:</strong> Instant totals across rows and columns.',
      '<strong>IF Function:</strong> Automated conditional logic for results & grades.',
      '<strong>LOOKUP & VLOOKUP:</strong> Vertical table lookups for fast records.',
      '<strong>HLOOKUP:</strong> Horizontal lookups across summary headers.',
      '<strong>MATCH & CHOOSE:</strong> Dynamic indexing and value selection.',
      '<strong>DATE Function:</strong> Automated date calculations & schedules.'
    ]
  },
  {
    id: 'basic-course',
    code: 'BSC',
    image: 'assets/courses/basic-course.svg',
    title: 'Basic Course (Complete Foundation)',
    category: 'typing-office',
    categoryLabel: 'Typing & Office',
    fee: 12000,
    feeLabel: 'Rs. 12,000',
    feeUnit: 'Full Course',
    duration: '1 Month',
    icon: 'fa-solid fa-laptop-code',
    gradient: 'linear-gradient(135deg, #16364D 0%, #0ea5a4 100%)',
    shortDesc: 'All-in-one starter track: English Typing, Urdu InPage, MS Word, Excel, PowerPoint, and Devices Information.',
    overview: 'Built for beginners and students who want a strong, practical computer foundation in one compact month. Covers bilingual typing, the entire Microsoft Office Suite, and essential device literacy.',
    modules: [
      { title: 'Typing (English)', desc: 'Touch typing posture, accuracy drills, and steady speed building.' },
      { title: 'InPage (Urdu)', desc: 'Urdu typing, phonetic keyboard practice, and document formatting.' },
      { title: 'Microsoft Word', desc: 'Letters, applications, tables, page styling, and resume formatting.' },
      { title: 'Microsoft Excel', desc: 'Spreadsheets, arithmetic formulas, charts, and data lists.' },
      { title: 'Microsoft PowerPoint', desc: 'Slide design, transitions, visual storytelling, and presentations.' },
      { title: 'Devices Information', desc: 'Understanding core computer hardware, peripherals, and safe operation.' }
    ],
    outcomes: [
      'Become confident with everyday computer, office, and typing tasks',
      'Create bilingual Urdu and English documents effortlessly',
      'Prepare a strong foundation for the 2-Month Professional Course',
      'Earn an official SkillCore Institute completion certificate'
    ],
    extraTitle: 'Included Core Modules from Prospectus',
    extraItems: [
      '<strong>Typing (English):</strong> Home-row foundation & speed practice.',
      '<strong>InPage (Urdu):</strong> Regional script layout & official applications.',
      '<strong>MS Word:</strong> Professional documentation & formatting.',
      '<strong>MS Excel:</strong> Workbooks, formulas & charts.',
      '<strong>MS PowerPoint:</strong> Multimedia presentations & slides.',
      '<strong>Devices Information:</strong> Practical hardware & peripheral awareness.'
    ]
  },
  {
    id: 'professional-course',
    code: 'PRO',
    image: 'assets/courses/professional-course.jpg',
    title: 'Professional Course (Job-Ready Diploma)',
    category: 'typing-office',
    categoryLabel: 'Typing & Office',
    fee: 20000,
    feeLabel: 'Rs. 20,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-graduation-cap',
    gradient: 'linear-gradient(135deg, #0d2333 0%, #32CC56 100%)',
    shortDesc: 'Complete office + hardware + printing + official documentation + instructor practice for eligible graduates.',
    overview: 'Our flagship 2-month career diploma preparing graduates for government and private sector computer jobs across Pakistan. Includes full MS Office, bilingual typing, Windows installation, CPU device knowledge, printing, and real office/school document practice.',
    modules: [
      { title: 'Typing (English) & InPage (Urdu)', desc: 'Full bilingual typing mastery for rapid office & test productivity.' },
      { title: 'MS Word, Excel & PowerPoint', desc: 'Deep practical office automation, formulas, Mail Merge, and slide decks.' },
      { title: 'CPU & Devices Information', desc: 'Complete internal hardware overview, BIOS basics, and diagnostics.' },
      { title: 'Official School & Office Practice', desc: 'Real-world letters, result cards, vouchers, and official documentation.' },
      { title: 'Windows Installation & Setup', desc: 'Bootable USB installation, drivers, updates, and essential software.' },
      { title: 'Printing & Instructor Practice', desc: 'Professional print management plus teaching practice if eligible.' }
    ],
    outcomes: [
      'Job-ready skills for government & private sector computer operator roles',
      'Hands-on command of office documentation, hardware setup, and printing',
      'Opportunity for professional practice as a computer instructor if eligible',
      'Verified SkillCore Institute Professional Course diploma'
    ],
    extraTitle: 'Official Prospectus Inclusions',
    extraItems: [
      '<strong>Bilingual Typing:</strong> English Touch Typing + Urdu InPage.',
      '<strong>Office Suite:</strong> MS Word, MS Excel, and MS PowerPoint.',
      '<strong>CPU Devices Info:</strong> Full PC hardware understanding.',
      '<strong>Official Practice:</strong> School & office documentation workflows.',
      '<strong>Windows & Printing:</strong> Clean OS setup and print settings.',
      '<strong>Instructor Track:</strong> Professional teaching practice (if eligible).'
    ]
  },
  {
    id: 'adobe-photoshop',
    code: 'PSD',
    image: 'assets/courses/adobe-photoshop.jpg',
    title: 'Adobe Photoshop',
    category: 'graphic-design',
    categoryLabel: 'Graphic Design',
    fee: 20000,
    feeLabel: 'Rs. 20,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-image',
    gradient: 'linear-gradient(135deg, #162b4d 0%, #2563eb 100%)',
    shortDesc: 'Global standard for photo retouching, layers, masks, social media creatives, flyers, and InPage Urdu integration.',
    overview: 'Learn professional image editing, compositing, and digital artwork creation used across advertising, media, and e-commerce. Includes Urdu InPage integration and CorelDraw workflow synergy.',
    modules: [
      { title: 'Photoshop Complete Toolset', desc: 'Master selection tools, layers, layer masks, blending modes, and filters.' },
      { title: 'Photo Retouching & Restoration', desc: 'Skin cleanup, color correction, exposure balance, and image restoration.' },
      { title: 'Social Media & Ad Creatives', desc: 'Designing flyers, posters, Facebook/Instagram posts, and product visuals.' },
      { title: 'InPage Professional Integration', desc: 'Bringing crisp Urdu typography cleanly into Photoshop designs.' },
      { title: 'CorelDraw Workflow Integration', desc: 'Combining vector assets from CorelDraw inside Photoshop projects.' },
      { title: 'Web, Print & Social Exporting', desc: 'Color profiles, resolution, compression, and final client delivery.' }
    ],
    outcomes: [
      'Edit and retouch portraits and e-commerce product photography like a pro',
      'Create high-converting social media posts, thumbnails, and print flyers',
      'Integrate Urdu calligraphy and vector art seamlessly into PSD layouts',
      'Deliver client-ready assets for freelance and agency design projects'
    ]
  },
  {
    id: 'coreldraw',
    code: 'CDR',
    image: 'assets/courses/coreldraw.jpg',
    title: 'CorelDraw (Vector & Print Design)',
    category: 'graphic-design',
    categoryLabel: 'Graphic Design',
    fee: 20000,
    feeLabel: 'Rs. 20,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-pen-nib',
    gradient: 'linear-gradient(135deg, #144028 0%, #28b84b 100%)',
    shortDesc: 'Industry-leading vector editor for logos, flex banners, visiting cards, brochures, and Urdu InPage print workflows.',
    overview: 'CorelDraw is widely used across Pakistan for signage, branding, and commercial print shops. Students master the complete design workflow from concept to print-ready output.',
    modules: [
      { title: 'CorelDraw Vector Toolset', desc: 'Shapes, bezier curves, node editing, text tools, effects, and alignment.' },
      { title: 'InPage Urdu Integration', desc: 'Importing and styling sharp vector Urdu text for local commercial designs.' },
      { title: 'Color Management & CMYK', desc: 'Preparing accurate print colors for flex, offset, and digital printers.' },
      { title: 'Logos & Brand Collateral', desc: 'Designing clean logos, visiting cards, letterheads, and stamps.' },
      { title: 'Banners, Flyers & Brochures', desc: 'Large-format flex banners, panaflexes, brochures, and admission forms.' },
      { title: 'Portfolio & Print Output', desc: 'Bleeds, margins, curves conversion, and professional portfolio projects.' }
    ],
    outcomes: [
      'Work confidently in printing presses, advertising agencies, and sign shops',
      'Produce print-ready Urdu & English business stationery and flex banners',
      'Build a real portfolio of logos, brochures, and commercial designs',
      'Offer fast turnaround vector design services to local & online clients'
    ]
  },
  {
    id: 'adobe-illustrator',
    code: 'AI',
    image: 'assets/courses/adobe-illustrator.jpg',
    title: 'Adobe Illustrator',
    category: 'graphic-design',
    categoryLabel: 'Graphic Design',
    fee: 20000,
    feeLabel: 'Rs. 20,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-bezier-curve',
    gradient: 'linear-gradient(135deg, #431407 0%, #ea580c 100%)',
    shortDesc: 'Premier vector illustration software for scalable logos, brand identity, custom typography, icons, and packaging.',
    overview: 'Develop industry-ready vector skills applicable to branding, packaging, and digital media worldwide using Adobe Illustrator.',
    modules: [
      { title: 'Vector Illustration Fundamentals', desc: 'Master paths, anchor points, Pen Tool curves, and Pathfinder operations.' },
      { title: 'Logo & Brand Identity Design', desc: 'Construct geometric, minimalist, and scalable brand marks and guidelines.' },
      { title: 'Typography & Custom Typefaces', desc: 'Kerning, outlines, custom lettering, and expressive typographic posters.' },
      { title: 'Icons & Infographics', desc: 'Pixel-sharp UI icon sets, flat illustrations, and visual data infographics.' },
      { title: 'Packaging & Label Design', desc: 'Dielines, product labels, stickers, and print-ready vector mockups.' },
      { title: 'Exporting & Client Packages', desc: 'SVG, PDF, EPS, PNG export workflows for web and commercial print.' }
    ],
    outcomes: [
      'Create infinitely scalable logos and complete brand identity kits',
      'Design modern icons, packaging, and vector artwork for global marketplaces',
      'Prepare clean SVG/EPS/PDF deliverables for international freelance clients',
      'Build a standout vector design portfolio for Fiverr & Upwork'
    ]
  },
  {
    id: 'graphic-designing',
    code: 'GRD',
    image: 'assets/courses/graphic-designing.jpg',
    title: 'Graphic Designing (Complete Suite)',
    category: 'graphic-design',
    categoryLabel: 'Graphic Design',
    fee: 30000,
    feeLabel: 'Rs. 30,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-palette',
    gradient: 'linear-gradient(135deg, #16364D 0%, #7c3aed 100%)',
    shortDesc: 'All-in-one visual design diploma uniting Adobe Photoshop, CorelDraw, Adobe Illustrator, and Urdu InPage.',
    overview: 'Our complete commercial Graphic Designing program combining raster editing, vector branding, and print production so you can handle any studio, agency, or freelance client project from day one.',
    modules: [
      { title: 'Design Principles & Color Theory', desc: 'Typography, hierarchy, balance, contrast, and brand communication.' },
      { title: 'Adobe Photoshop Mastery', desc: 'Photo manipulation, retouching, flyers, thumbnails, and social ads.' },
      { title: 'CorelDraw Print Production', desc: 'Signage, visiting cards, brochures, panaflexes, and CMYK output.' },
      { title: 'Adobe Illustrator Branding', desc: 'Scalable logo design, icon systems, packaging, and custom typography.' },
      { title: 'InPage Urdu Integration', desc: 'Seamless Urdu headlines and copy across Photoshop and CorelDraw.' },
      { title: 'Portfolio & Client Presentation', desc: 'Curated real-world projects ready for agencies and online freelancing.' }
    ],
    outcomes: [
      'Command all three industry-standard design applications under one diploma',
      'Deliver complete branding, social media, and print campaigns',
      'Launch a freelance design career or join an agency/print house',
      'Graduate with a polished portfolio of client-grade visual work'
    ]
  },
  {
    id: 'digital-marketing',
    code: 'DMK',
    image: 'assets/courses/digital-marketing.jpg',
    title: 'Digital Marketing',
    category: 'business-freelancing',
    categoryLabel: 'Business & Freelancing',
    fee: 30000,
    feeLabel: 'Rs. 30,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-bullhorn',
    gradient: 'linear-gradient(135deg, #16364D 0%, #059669 100%)',
    shortDesc: 'Master all 8 pillars: SEO, PPC, Social Media Ads, Content, Email, Mobile, Analytics, and Affiliate Marketing.',
    overview: 'Digital Marketing uses electronic devices and online platforms to convey promotional messages and measure impact across the entire customer journey. Learn hands-on campaign strategy, ad creation, and analytics.',
    modules: [
      { title: 'Search Engine Optimization (SEO)', desc: 'Keyword research, on-page structure, and ranking websites organically.' },
      { title: 'Pay-Per-Click (PPC) Advertising', desc: 'Targeted search & display ad campaigns with budget optimization.' },
      { title: 'Social Media Marketing', desc: 'Facebook, Instagram, TikTok & LinkedIn growth plus Meta Ads management.' },
      { title: 'Content & Copywriting', desc: 'Brand storytelling, engaging posts, reels scripting, and value-driven copy.' },
      { title: 'Email & Mobile Marketing', desc: 'Direct audience nurturing, segmentation, and mobile-first promotions.' },
      { title: 'Analytics & Affiliate Marketing', desc: 'Measuring conversions, ROI tracking, reporting, and partner commissions.' }
    ],
    outcomes: [
      'Plan and run paid & organic social media campaigns for real businesses',
      'Analyze campaign metrics to optimize leads, sales, and ad spend',
      'Promote your own brand, e-commerce store, or institute online',
      'Serve local and international clients as a Digital Marketing Specialist'
    ],
    extraTitle: '8 Main Categories of Digital Marketing',
    extraItems: [
      '<strong>1. SEO:</strong> Search Engine Optimization for organic traffic.',
      '<strong>2. PPC Advertising:</strong> Paid search & display campaigns.',
      '<strong>3. Social Media Marketing:</strong> Organic & paid brand growth.',
      '<strong>4. Content Marketing:</strong> Blogs, video & storytelling.',
      '<strong>5. Email Marketing:</strong> Automated lead nurturing.',
      '<strong>6. Mobile Marketing:</strong> Reaching customers on phones & apps.',
      '<strong>7. Marketing Analytics:</strong> Tracking ROI & conversions.',
      '<strong>8. Affiliate Marketing:</strong> Performance-based partner sales.'
    ]
  },
  {
    id: 'ecommerce',
    code: 'ECM',
    image: 'assets/courses/ecommerce.svg',
    title: 'E-Commerce',
    category: 'business-freelancing',
    categoryLabel: 'Business & Freelancing',
    fee: 30000,
    feeLabel: 'Rs. 30,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-cart-shopping',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #0284c7 100%)',
    shortDesc: 'Launch and scale online stores with product research, supplier sourcing, storefront setup, and digital sales funnels.',
    overview: 'A practical business program guiding students through building, marketing, and managing profitable online retail stores for Pakistani and global markets.',
    modules: [
      { title: 'E-Commerce Business Models', desc: 'Understanding local cash-on-delivery, dropshipping, and private label models.' },
      { title: 'Winning Product Research', desc: 'Market demand validation, pricing, profit margins, and competitor checks.' },
      { title: 'Storefront & Catalog Setup', desc: 'Organizing product titles, images, descriptions, and checkout flow.' },
      { title: 'Sourcing & Order Fulfillment', desc: 'Vendor selection, inventory tracking, packaging, and courier logistics.' },
      { title: 'Digital Sales Funnels & Ads', desc: 'Driving buyers through social media ads and conversion-focused pages.' },
      { title: 'Customer Care & Scaling', desc: 'Handling returns, repeat customers, reviews, and scaling store revenue.' }
    ],
    outcomes: [
      'Set up and manage an online store from product idea to first order',
      'Calculate margins, shipping, and ad costs accurately before launching',
      'Apply social media marketing funnels to generate consistent sales',
      'Offer e-commerce store management services to brands'
    ]
  },
  {
    id: 'freelancing',
    code: 'FRL',
    image: 'assets/courses/freelancing.svg',
    title: 'Freelancing — Earn From Home',
    category: 'business-freelancing',
    categoryLabel: 'Business & Freelancing',
    fee: 30000,
    feeLabel: 'Rs. 30,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-briefcase',
    gradient: 'linear-gradient(135deg, #16364D 0%, #22c55e 100%)',
    shortDesc: 'Start earning online with Fiverr, Upwork, Freelancer, Toptal & Guru — niche selection, portfolio, and client proposals.',
    overview: 'A freelancer is an independent contractor who earns income on a project-by-project basis from home or anywhere. Learn the exact 5-step roadmap to land your first international clients with no prior experience.',
    modules: [
      { title: 'Step 1: Define Your Niche', desc: 'Select a high-demand skill like design, web dev, writing, VA, or marketing.' },
      { title: 'Step 2: Build Online Presence', desc: 'Optimize LinkedIn, Fiverr, Upwork, and Freelancer.com profiles.' },
      { title: 'Step 3: Develop Your Portfolio', desc: 'Create strong sample projects that prove your real capabilities.' },
      { title: 'Step 4: Network & Positioning', desc: 'Connect with peers and founders for referrals, feedback, and authority.' },
      { title: 'Step 5: Client Outreach & Proposals', desc: 'Write winning custom proposals, price projects, and handle negotiations.' },
      { title: 'Delivery & Long-Term Retainers', desc: 'Communication etiquette, revisions, 5-star reviews, and repeat income.' }
    ],
    outcomes: [
      'Launch complete, client-ready profiles on top freelance marketplaces',
      'Craft persuasive proposals that stand out from generic bids',
      'Build flexible home-based income with healthy work-life balance',
      'Turn one-time gigs into recurring monthly client retainers'
    ],
    extraTitle: 'Top Freelancing Platforms & High-Paying Roles',
    extraItems: [
      '<strong>Platforms:</strong> Fiverr, Upwork, Freelancer.com, Toptal, Guru, SimplyHired.',
      '<strong>Web Developer:</strong> Websites & landing pages for every business.',
      '<strong>Graphic Designer:</strong> Logos, branding & social media graphics.',
      '<strong>Virtual Assistant:</strong> Admin, data entry & scheduling support.',
      '<strong>Content & SEO Writer:</strong> Blogs, articles & sales copywriting.',
      '<strong>Social Media Specialist:</strong> Instagram, Facebook & TikTok management.'
    ]
  },
  {
    id: 'amazon-va',
    code: 'AMZ',
    image: 'assets/courses/amazon-va.svg',
    title: 'Amazon Virtual Assistant (VA)',
    category: 'business-freelancing',
    categoryLabel: 'Business & Freelancing',
    fee: 10000,
    feeLabel: 'Rs. 10,000 / M',
    feeUnit: 'Monthly Fee',
    duration: '6 Months',
    icon: 'fa-brands fa-amazon',
    gradient: 'linear-gradient(135deg, #1e293b 0%, #f59e0b 100%)',
    shortDesc: '6-month in-depth training to manage Amazon Seller Central stores, product hunting, sourcing, listings, and PPC.',
    overview: 'Comprehensive 6-month hands-on mentorship preparing you to work as a full-stack Amazon Virtual Assistant for international sellers or launch your own FBA/FBM brand.',
    modules: [
      { title: 'Seller Central Fundamentals', desc: 'Account setup, navigation, Amazon policies, and brand registry basics.' },
      { title: 'Product Hunting & Validation', desc: 'Researching high-demand, low-competition products with profit viability.' },
      { title: 'Supplier Sourcing & Logistics', desc: 'Finding verified suppliers, negotiating MOQs, and freight planning.' },
      { title: 'Listing Creation & Optimization', desc: 'Keyword-rich titles, bullet points, descriptions, and A+ visual guidance.' },
      { title: 'PPC Campaigns & Ranking', desc: 'Sponsored Ads structure, keyword bidding, ACOS tracking, and optimization.' },
      { title: 'Account Health & Freelance VA Clients', desc: 'Inventory management, reporting, and pitching Amazon store owners.' }
    ],
    outcomes: [
      'Confidently handle end-to-end Amazon Seller Central client accounts',
      'Conduct reliable product hunting and competitor analysis',
      'Optimize listings and PPC campaigns to improve conversions',
      'Offer monthly VA retainer services internationally via Upwork & Fiverr'
    ]
  },
  {
    id: 'installations',
    code: 'INS',
    image: 'assets/courses/installations.svg',
    title: 'Installations (Windows & Software)',
    category: 'hardware-english',
    categoryLabel: 'Hardware, English & Lab',
    fee: 6000,
    feeLabel: 'Rs. 6,000',
    feeUnit: 'Full Course',
    duration: '1 Month',
    icon: 'fa-solid fa-compact-disc',
    gradient: 'linear-gradient(135deg, #16364D 0%, #0ea5e9 100%)',
    shortDesc: 'Hands-on Windows OS installation (bootable USB/DVD), drivers, software setup, antivirus, and system speedup.',
    overview: 'Learn practical operating system installation, partitioning, driver setup, essential productivity software installation, virus removal, and everyday computer optimization.',
    modules: [
      { title: 'Bootable USB & BIOS Boot Order', desc: 'Creating bootable installation media and setting UEFI/BIOS priority.' },
      { title: 'Fresh Windows Installation', desc: 'Disk partitioning, formatting, installation, and initial user setup.' },
      { title: 'Drivers & System Updates', desc: 'Installing chipset, GPU, audio, Wi-Fi drivers, and Windows updates.' },
      { title: 'Productivity & Essential Software', desc: 'MS Office, browsers, PDF tools, Urdu fonts, InPage, and utilities.' },
      { title: 'Antivirus & Malware Protection', desc: 'Full system scans, threat removal, and safe browsing practices.' },
      { title: 'System Speedup & Maintenance', desc: 'Disk Cleanup, Task Manager startup control, and SFC system file checks.' }
    ],
    outcomes: [
      'Format and reinstall Windows safely without losing important data',
      'Configure any home or office PC with complete drivers and software',
      'Speed up slow computers systematically using built-in tools',
      'Provide reliable PC installation & setup services independently'
    ]
  },
  {
    id: 'general-english',
    code: 'ENG',
    image: 'assets/courses/general-english.svg',
    title: 'General English-Speaking Course',
    category: 'hardware-english',
    categoryLabel: 'Hardware, English & Lab',
    fee: 12000,
    feeLabel: 'Rs. 12,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-comments',
    gradient: 'linear-gradient(135deg, #16364D 0%, #10b981 100%)',
    shortDesc: 'Build spoken fluency, clear pronunciation, practical grammar, interview confidence, and client communication skills.',
    overview: 'Designed for students, job seekers, and freelancers who want to speak English naturally and confidently in interviews, offices, classrooms, and international client meetings.',
    modules: [
      { title: 'Daily Conversation Foundations', desc: 'Greetings, introductions, everyday dialogues, and confidence drills.' },
      { title: 'Pronunciation & Vocabulary', desc: 'Clear articulation, commonly mispronounced words, and active vocabulary.' },
      { title: 'Functional Grammar in Use', desc: 'Tenses, sentence structure, questions, and natural phrasing.' },
      { title: 'Public Speaking & Presentations', desc: 'Overcoming hesitation through short speeches and group discussions.' },
      { title: 'Interview & Workplace English', desc: 'Self-introductions, professional emails, and formal office communication.' },
      { title: 'Freelance Client Communication', desc: 'Handling calls, clarifying requirements, and updating global clients.' }
    ],
    outcomes: [
      'Speak English with greater fluency, clarity, and self-confidence',
      'Perform stronger in academic, government, and private job interviews',
      'Communicate professionally with international freelance & business clients',
      'Build lasting speaking habits through interactive classroom practice'
    ]
  },
  {
    id: 'computer-hardware',
    code: 'HRD',
    image: 'assets/courses/computer-hardware.svg',
    title: 'Computer Hardware Course',
    category: 'hardware-english',
    categoryLabel: 'Hardware, English & Lab',
    fee: 20000,
    feeLabel: 'Rs. 20,000',
    feeUnit: 'Full Course',
    duration: '2 Months',
    icon: 'fa-solid fa-microchip',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #16364D 60%, #32CC56 100%)',
    shortDesc: 'Hands-on PC assembly, disassembly, BIOS/UEFI, Windows setup, display diagnostics, and systematic troubleshooting.',
    overview: 'This hands-on course gives students a thorough understanding of computer components, assembly, display problem fixes, and system maintenance — essential for IT support, repair, and technician careers.',
    modules: [
      { title: 'PC Components & Devices', desc: 'Identify motherboards, CPUs, RAM, storage, PSUs, GPUs, and peripherals.' },
      { title: 'Full CPU Assembly & Disassembly', desc: 'Hands-on teardown, cleaning, reseating RAM, and proper cable routing.' },
      { title: 'BIOS/UEFI Configuration', desc: 'Boot order, hardware detection, POST beep codes, and system settings.' },
      { title: 'Windows & Driver Installation', desc: 'Clean OS deployment from USB/DVD media with complete driver setup.' },
      { title: 'Display Problem Diagnosis', desc: 'Blank screens, HDMI/VGA/DP inputs, resolution, refresh rate, and panel tests.' },
      { title: 'Systematic PC Troubleshooting', desc: 'Isolating slowdowns, malware, disk errors, loose cables, and updates.' }
    ],
    outcomes: [
      'Assemble, upgrade, and maintain desktop computers independently',
      'Diagnose display, boot, power, and performance issues methodically',
      'Prepare for IT technician, computer lab assistant, and support roles',
      'Launch a local PC repair and hardware maintenance service'
    ],
    extraTitle: 'Speedup & Display Diagnostics Highlights',
    extraItems: [
      '<strong>Close Background Apps:</strong> Manage startup tasks via Ctrl + Shift + Esc.',
      '<strong>Disk & Antivirus Care:</strong> Weekly scans, Disk Cleanup, and SFC checks.',
      '<strong>Check Signal Cables:</strong> Verify HDMI/VGA/DisplayPort and input source.',
      '<strong>Listen for POST Beeps:</strong> Identify RAM or hardware faults quickly.',
      '<strong>Reseat RAM Modules:</strong> Clean motherboard slots for stable booting.',
      '<strong>Test Another Monitor:</strong> Isolate GPU vs. display panel issues.'
    ]
  },
  {
    id: 'practice-course',
    code: 'LAB',
    image: 'assets/courses/practice-course.svg',
    title: 'Practice for Each Course (Lab Access)',
    category: 'hardware-english',
    categoryLabel: 'Hardware, English & Lab',
    fee: 10000,
    feeLabel: 'Rs. 10,000',
    feeUnit: 'Monthly Lab',
    duration: '1 Month',
    icon: 'fa-solid fa-computer',
    gradient: 'linear-gradient(135deg, #0b3a2d 0%, #28b84b 100%)',
    shortDesc: 'Dedicated supervised 1-month lab practice on individual PCs to polish speed, assignments, portfolio, and mastery.',
    overview: 'Already completed theory or want extra guided lab time? Reserve an individual workstation with instructor supervision to practice typing, MS Office, InPage, Graphic Design, Hardware, or Freelancing projects.',
    modules: [
      { title: 'Dedicated Individual PC', desc: 'Uninterrupted hands-on practice time on your own workstation.' },
      { title: 'Guided Speed & Accuracy Drills', desc: 'Push English typing and Urdu InPage output for test deadlines.' },
      { title: 'Real Document & Design Tasks', desc: 'Complete office files, Excel sheets, banners, logos, and client briefs.' },
      { title: 'Troubleshooting Assistance', desc: 'On-spot guidance from SkillCore instructors whenever you get stuck.' },
      { title: 'Portfolio Refinement', desc: 'Organize and polish your finished work for jobs and freelance profiles.' },
      { title: 'Mock Assessments', desc: 'Practice under real exam and client deadline conditions.' }
    ],
    outcomes: [
      'Turn learned concepts into fast, confident muscle memory',
      'Finish job-test prep or portfolio deliverables ahead of deadlines',
      'Receive direct feedback from experienced campus instructors',
      'Flexible daily shift timing aligned with SkillCore batches'
    ]
  }
];

function getCourseById(id) {
  return SKILLCORE_COURSES.find(c => c.id === id) || SKILLCORE_COURSES[0];
}

function formatPKR(amount) {
  return 'Rs. ' + Number(amount).toLocaleString('en-PK');
}
