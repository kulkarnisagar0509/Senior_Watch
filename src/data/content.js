/**
 * SeniorWatch Canada — structured site content
 * ----------------------------------------------
 * All editable copy lives here so non-developers can update the site
 * without touching component code. Image paths are placeholders meant
 * to be swapped for the current SeniorWatch photo assets.
 */

import {
  FiPhone,
  FiMapPin,
  FiHeart,
  FiBookOpen,
  FiShoppingBag,
  FiPlayCircle,
  FiCalendar,
  FiArrowRight,
  FiScissors,
  FiClock,
  FiShield,
  FiAward,
  FiUsers,
  FiHome,
  FiCheckCircle,
  FiClipboard,
  FiRefreshCw,
  FiStar,
  FiActivity,
  FiZap,
  FiDroplet,
  FiMessageSquare,
  FiNavigation,
  FiWind,
  FiGift,
  FiAlertTriangle,
  FiCoffee,
  FiBriefcase,
  FiMic,
  FiGlobe,
  FiSmile,
  FiBell,
  FiTool,
  FiTruck,
  FiPlusSquare,
} from 'react-icons/fi'

/* ------------------------------------------------------------------ */
/* Imagery helpers                                                      */
/* Real free-license Unsplash photos used as high-quality placeholders.
 * Replace these with licensed SeniorWatch photo assets before launch.
 * Each <img> falls back to a branded SVG (/images/*.svg) if a remote
 * image fails to load (see ImageReveal / onError handlers).           */
const ux = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

// Curated photo IDs (free Unsplash License — senior care / caregivers)
// Each ID is used by exactly ONE section so no image is ever reused.
const PHOTOS = {
  walker: '1773227055624-07b515ba87c5', // HERO — caregiver helping senior with walker (outdoor)
  wheelchair: '1773227054236-5b7dcf5f12df', // ABOUT — helping senior stand from wheelchair (home)
  couple: '1773227054058-afd18b554e8f', // ABOUT secondary — elderly couple, companionship
  visiting: '1773227054096-2857c73ef2da', // SERVICES card — caregiver visiting senior, medicine
  footcare: '1662132092975-b7ee2eabe377', // VIDEO 2 — foot / toenail care
  instruments: '1690306815542-3c0e7b85e996', // VIDEO 1 — scissors & instruments on tray
  team: '1652787545245-5e39748cdf97', // CAREERS — healthcare team forming a heart
  bookStethoscope: '1758691463384-771db2f192b3', // CARE-ED feature — open book + stethoscope
  educationClass: '1758270704602-9d4103704ad4', // SERVICES "Our Education" — instructor lecturing adult students
  careKit: '1563213126-a4273aed2016', // SERVICES "Our Store" — caregiver products (medicine organizer / pill box)
}

/* ------------------------------------------------------------------ */
/* Company / contact                                                    */
/* ------------------------------------------------------------------ */
export const company = {
  name: 'SeniorWatch',
  registered: 'Senior Watch®',
  addressLine: '5 Duke Street',
  addressLine2: 'Saint John, New Brunswick (NB) E2L 1M8',
  footerAddressLine: '5 Duke Street',
  phoneLocal: '(506) 634-8906',
  phoneLocalHref: 'tel:+15066348906',
  fax: '(506) 633-2992',
  email: 'care@seniorwatch.com',
  emailHref: 'mailto:care@seniorwatch.com',
  mapsHref: 'https://maps.google.com/?q=5+Duke+Street+Saint+John+NB+E2L+1M8',
  // Office locations — first entry is the head office
  branches: [
    {
      region: 'New Brunswick',
      addressLine: '5 Duke Street',
      addressLine2: 'Saint John, New Brunswick (NB) E2L 1M8',
      cityLine: 'Saint John, NB E2L 1M8',
      headOffice: true,
      short: '5 Duke Street, Saint John, NB',
      mapsHref: 'https://maps.google.com/?q=5+Duke+Street+Saint+John+NB+E2L+1M8',
    },
    {
      region: 'Nova Scotia',
      addressLine: '99 Wyse Road',
      addressLine2: 'Dartmouth, Nova Scotia (NS) B3A 4S5',
      cityLine: 'Dartmouth, NS B3A 4S5',
      short: '99 Wyse Road, Dartmouth, NS',
      mapsHref: 'https://maps.google.com/?q=99+Wyse+Road+Dartmouth+NS+B3A+4S5',
    },
    {
      region: 'Prince Edward Island',
      addressLine: '7094 Main Street',
      addressLine2: 'North Rustico, Prince Edward Island (PE) C0A 1N0',
      cityLine: 'North Rustico, PE C0A 1N0',
      short: '7094 Main Street, North Rustico, PE',
      mapsHref: 'https://maps.google.com/?q=7094+Main+Street+North+Rustico+PE+C0A+1N0',
    },
    {
      region: 'Newfoundland and Labrador',
      addressLine: '495 Water Street',
      addressLine2: "St. John's, Newfoundland and Labrador (NL)",
      cityLine: "St. John's, NL",
      short: "495 Water St., St. John's, NL",
      mapsHref: "https://maps.google.com/?q=495+Water+Street+St.+John's+NL",
    },
  ],
  yearsServing: 38,
  // Branded mark + SVG fallbacks
  logo: '/logo_Transperant.png',
  heroFallback: '/images/hero.svg',
  aboutFallback: '/images/about.svg',
  careerFallback: '/images/career.svg',
  // Real placeholder photography (swap before launch) — one unique image per section
  heroImage: ux(PHOTOS.walker, 1920),
  aboutImage: ux(PHOTOS.wheelchair, 1200),
  aboutImageSecondary: ux(PHOTOS.couple, 800),
  careerImage: ux(PHOTOS.team, 1920),
  educationImage: ux(PHOTOS.bookStethoscope, 1200),
}

/* ------------------------------------------------------------------ */
/* Primary navigation                                                  */
/* ------------------------------------------------------------------ */
export const navigation = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Careers', to: '/careers' },
      { label: 'Job Openings', to: '/careers/job-openings' },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Service', to: '/services' },
      { label: 'Resource', to: '/services/resource' },
      { label: 'Products', to: '/products' },
    ],
  },
  {
    label: 'Care-ED',
    to: '/care-ed',
    children: [
      { label: 'Care-Ed', to: '/care-ed' },
      { label: 'Approved PSW Program', to: '/care-ed/psw-program' },
      { label: 'CPR / First Aid Training', to: '/care-ed/cpr-first-aid' },
      { label: 'Foot Care Management', to: '/care-ed/foot-care-management' },
      { label: 'PSW Intern Program', to: '/care-ed/psw-intern-program' },
    ],
  },
  { label: 'GPS Medical Alert', to: '/gps-medical-alert' },
]

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: 'Atlantic Canada · 38 Years of Care',
  headlinePre: 'Compassionate',
  headlineHighlight: 'Senior Care',
  headline: 'Compassionate Senior Care',
  subheading:
    'Senior Watch® provides compassionate, personalized in-home and in-hospital Senior Care, 24/7 across New Brunswick, Nova Scotia, Prince Edward Island and Newfoundland and Labrador. We are committed to meeting the physical and emotional needs of clients and families ensuring the highest level of care.',
  primaryButton: { label: 'Contact Us', to: '/contact' },
  secondaryButton: { label: 'Our Services', to: '/services' },
  stats: [
    { value: '38', label: 'Years of Care' },
    { value: '24/7', label: 'In-Home Support' },
    { value: '4', label: 'Provinces Served' },
  ],
  floatingCard: {
    badge: 'Available 24/7',
    title: 'Trusted by families for 38 years',
    meta: 'Serving NB · NS · PEI · NL',
  },
}

/* ------------------------------------------------------------------ */
/* Trust bar (derived from existing company facts)                      */
/* ------------------------------------------------------------------ */
export const trustBar = [
  { icon: FiClock, label: '24/7 In-Home Care' },
  { icon: FiShield, label: 'Insured & Trusted' },
  { icon: FiAward, label: '38 Years of Excellence' },
  { icon: FiUsers, label: 'Dedicated Caregivers' },
  { icon: FiHome, label: '4 Provinces Served' },
]

/* ------------------------------------------------------------------ */
/* Services preview cards                                              */
/* ------------------------------------------------------------------ */
export const servicesPreview = {
  heading: 'How We Help Families',
  subheading: 'A full continuum of care, education and products — all under one trusted roof.',
  cards: [
    {
      icon: FiHeart,
      title: 'Our Services',
      description:
        'Senior Watch provides a full range of home health care services to meet the needs of families coping with aging adults and their families.',
      button: { label: 'Take a Look', to: '/services' },
      image: ux(PHOTOS.visiting, 900),
      fallback: '/images/hero.svg',
    },
    {
      icon: FiBookOpen,
      title: 'Our Education',
      description:
        'The goal of Care-Ed is to provide research-based knowledge and skill-building opportunities for both career and family caregivers.',
      button: { label: 'Take a Look', to: '/care-ed' },
      image: ux(PHOTOS.educationClass, 900),
      fallback: '/images/about.svg',
    },
    {
      icon: FiShoppingBag,
      title: 'Our Store',
      description:
        'We offer products and a range of instructional videos for anyone who would like to be equipped to provide a better senior care service.',
      button: { label: 'Take a Look', to: '/products' },
      image: ux(PHOTOS.careKit, 900),
      fallback: '/images/about.svg',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* About                                                                */
/* ------------------------------------------------------------------ */
export const about = {
  eyebrow: 'About SeniorWatch',
  heading: 'Committed to Senior Care for 38 Years',
  content:
    'Senior Watch Inc. provides customized, client-sensitive support services (Home Care 24/7, Foot Care Clinics and Education Programs) resulting in improved standards, attitudes and services to communities across New Brunswick, Nova Scotia, Prince Edward Island and Newfoundland and Labrador.',
  button: { label: 'About Us', to: '/about' },
  highlights: [
    { icon: FiClock, label: '24/7 Home Care' },
    { icon: FiShield, label: 'Trusted & Insured' },
    { icon: FiAward, label: '38 Years of Excellence' },
  ],
}

/* ------------------------------------------------------------------ */
/* About page (full /about route)                                       */
/* ------------------------------------------------------------------ */
export const aboutPage = {
  hero: {
    eyebrow: 'About SeniorWatch',
    title: 'About Us',
    lead: 'We constantly listen, evaluate, and upgrade our caregivers as we review the service improvement sessions with staff and clients. Raising standards will improve in-home care for all vulnerable persons in our communities.',
    credentials: [
      { value: '38', label: 'Years of Care' },
      { value: '24/7', label: 'In-Home Support' },
      { value: '4', label: 'Provinces Served' },
    ],
  },
  mission: {
    quote:
      '“To provide customized, client-sensitive support services and education programs resulting in improved standards, attitudes and services.”',
  },
  dedication: {
    heading: 'Dedicated exclusively to Compassionate Senior Care',
    body:
      'New services are being developed as seniors and their families present complex requirements for home-based services. We encourage your comments as we develop the relationship between service and education. We provide a reliable, trained caregiver workforce. At Senior Watch, the Personal Support Worker is required to have mandatory training in Back in Form (manual handling), in-service programs yearly, and First Aid and CPR annually.',
    training: [
      'Back in Form (manual handling)',
      'In-service programs yearly',
      'First Aid & CPR annually',
    ],
  },
  differentiators: {
    heading: 'Why Senior Watch?',
    subheading: 'Senior Watch® is Different',
    items: [
      {
        icon: FiHeart,
        title: 'Gerontology Based',
        body: 'We dedicate ourselves exclusively to compassionate senior care.',
      },
      {
        icon: FiClock,
        title: 'Truly 24/7',
        body: 'Our senior care services are required 24/7 and we are there to accommodate the need.',
      },
      {
        icon: FiShield,
        title: 'Compassionate & Professional',
        body: 'From day one, we have built Senior Watch based on the philosophy of compassionate, high quality care. We don’t settle for less. It’s in our mission statement and we live by it every single day.',
      },
      {
        icon: FiBookOpen,
        title: 'Quality of Care & Depth of Training',
        body: 'We developed our Learning Centre, Care-Ed, to ensure the highest quality of care for our clients.',
      },
      {
        icon: FiClipboard,
        title: 'Rigorous Checks & Balances',
        body: 'We constantly check-in with our caregivers, our clients and the teachers at Care-Ed to ensure we constantly and consistently improve our service and training.',
      },
      {
        icon: FiUsers,
        title: 'Shaped by the Community',
        body: 'We spent the first 10 years LISTENING then we responded to the market with services and training to meet the needs of the market.',
      },
      {
        icon: FiRefreshCw,
        title: 'Constant Evaluation',
        body: 'We keep current and respond to constant change in the industry by evaluating teachers and staff.',
      },
    ],
  },
  history: {
    heading: 'Our History',
    timeline: [
      {
        year: '1987',
        body: 'Senior Watch Inc was founded by Jean E. Porter Mowatt, an organizational specialist, and Sharon A. O’Brien, SC; RN, PG; BSW, and CG — a nursing instructor and social worker with many years of experience in the care of the elderly. Mowatt and O’Brien strategized a gerontology-based approach to foster an independent lifestyle for seniors. Senior Watch has steadily grown since 1987 to include a shift in emphasis toward formal caregiver training and a work term PSW apprentice program.',
      },
      {
        year: '1993',
        body: 'Senior Watch founded an Educational Endowment Fund to ensure quality care for the elderly, assisting students in their studies in the field of caregiving. The Senior Watch Bursary Fund is managed by thecommunityfoundationsj.com. In memory of Sharon’s 37 years of teaching, we thank her for the gifts of wisdom she gave to all her students. As a result of the efforts of Senior Watch staff, several awards were bestowed upon this young company.',
      },
      {
        year: '2001',
        body: 'With a new direction in human resources and a long-desired employee retention program, Senior Watch entered into a full-time Employee in Action – Learn While You Earn Program. Using the benchmarks of aptitude, performance and attitude as its basis, Senior Watch became a leader in home care services to its clients, focusing on both client and employee needs.',
      },
      {
        year: '2003',
        body: 'Jean’s vision brought the training centre, Care-Ed Learning, to Senior Watch® to ensure comprehensive training for the caregivers at Senior Watch and beyond. The Care-Ed Learning College manages the program, which allows students to study to be certified Personal Support Workers while being employed throughout their apprenticeship at Senior Watch Home Care Services. Public students can participate in the 12 Modules, gaining the required skills and knowledge to become a PSW.',
      },
    ],
    closing:
      'Senior Watch employs full-time professionals and paraprofessionals as well as highly effective support staff, all devoted to finding ways to improve the in-home care process. We proudly welcome you to the Senior Watch team. We are confident that through our joint efforts and dedication, Senior Watch will continue to make advances in finding new services for our senior community.',
  },
  executives: {
    heading: 'Executive Profile',
    people: [
      {
        name: 'Jean E. Porter Mowatt',
        initials: 'JM',
        title: 'President and CEO',
        email: 'jean@seniorwatch.com',
        bio: [
          'Jean is a communications specialist, with many years of experience in developing and managing new and innovative programs. Her business experience spans 39 years in the cablevision and print media in Nova Scotia and New Brunswick. Jean was the first recipient of the Omer Girard Award presented by the Canadian Cable Television Association recognizing her innovative programming in cable television.',
          'From 1981–85 Jean was a Committee Coordinator and Assistant General Manager of the very successful Jeux Canada Games ’85 held in Saint John, New Brunswick.',
          'It was Jean’s vision that brought the training centre, Care-Ed Learning, to Senior Watch® in 2003 to ensure comprehensive training for the caregivers at Senior Watch and beyond.',
        ],
      },
      {
        name: 'Sharon A. O’Brien',
        years: '1938–2024',
        initials: 'SO',
        title: 'Executive Vice-President, Chief Learning Officer',
        subtitle: 'SC; RN; PG; BSW, RSW; CG',
        inMemory: true,
        bio: [
          'Sharon earned her Registered Nurse diploma from Saint John General Hospital School of Nursing, and completed post graduate studies in teaching and administration at McGill University followed by her Bachelor of Social Work degree and Certificate in Gerontology from St. Thomas University. She completed the Instructor Development Program through the NB Association of Career Colleges and post graduate studies in Foot Care Management at the Kingston Pedorthic Clinic.',
          'In 1998, she developed a multi-disciplinary Foot Care Management Course for nurses. Sharon provided consultations with health care regions assessing their current practices in Foot Care Management and setting goals for development of future service delivery.',
          'Sharon was the author and designer of instructor guidelines for the Home Support Services at Care-Ed Learning, a division of Senior Watch. This is now known as the Personal Support Worker Program. It has expanded to 1750 hours. This PSW course gives graduates their certificate and a PSW Journey Person card.',
          'In 2012 Sharon O’Brien received the George Wakeling Award from the St Thomas Third Age Centre for her work with seniors in New Brunswick. In 2021, Sharon received the CAFCN Award of Excellence in Foot Care Nursing. We are honored to have worked with Sharon during her active years.',
        ],
      },
    ],
  },
  awards: {
    heading: 'Awards & Recognition',
    featured: {
      year: '2023',
      title: 'Chamber of Commerce Passion for Change Award',
      note: 'Jean Porter Mowatt and Sharon O’Brien — 38 years of Passion for Change in Business.',
    },
    items: [
      'Nursing Foot Care Award of Excellence — CAFCN',
      'George Wakeling Award',
      'Certificate of Recognition, Workforce Training for Excellence Awards',
      'Entrepreneurial Achievement Award — Saint John Board of Trade',
      'Atlantic Regional Finalist, Canadian Women Entrepreneur of the Year — BMO',
      'Women Entrepreneur of the Year — Fundy Region Development',
      'First recipient of the Canadian Omer Girard Award for Innovation',
    ],
  },
  community: {
    heading: 'In the Community',
    intro:
      'Senior Watch® has been a valued organization in the New Brunswick communities that it serves. Here are a few of the activities that have benefited our community…',
    freeFootCare: {
      title: 'Free Foot Care for Seniors!',
      body: 'During the two Foot Care Management and the Foot Care Refresher courses each year, the Care-Ed Foot Care Management Program provides free foot assessments and care to approximately 300 seniors in our community.',
    },
    sessions: {
      title: 'Free ½-hour sessions for seniors & church groups',
      items: [
        'Wellness',
        'Safety in the Home',
        'Elder Abuse',
        'Safe Medication Practices',
        'Taking Care of the Caregiver',
        'Rights & Responsibilities of Older Persons',
        'Taking Care of Those Feet!',
        'Late Adulthood – Planning for the Future',
        'Being an Outrageous Senior',
      ],
    },
  },
  endowment: {
    heading: 'Educational Endowment Fund',
    body: [
      'Established in 1987, the Senior Watch Education Endowment Fund has been building a capital resource which will be maintained as an endowment fund to provide bursaries and other recognitions to individuals who seek training in the gerontology field.',
      'Senior Watch® has a strong belief that life-long learning is an integral part of who we become. In the field of caring for an aging society, it is an investment in self for the caregiver to learn about the aging process and to continually strive to maintain skills in preparation for that task.',
      'We are grateful to those who have given gifts in memory of loved ones to this fund. It has become part of a greater gift to all those who will seek education and commitment to elder care. Thank you. We will continue to be committed to the communities we serve.',
      'In 2012, the fund initiated the “Pennies for Care Training” as a means of building endowment capital.',
    ],
  },
  standards: {
    heading: 'Standards',
    intro:
      'We are committed to the challenge of meeting national, provincial, and community standards of the following organizations:',
    training: 'PSW Course meets the New Brunswick Home Support Association training',
    serviceLabel: 'Service acceptance with…',
    services: [
      'Department of Social Development NB',
      'Veterans Affairs Canada',
      'Madavie – Blue Cross',
      'NBHSA (New Brunswick Home Support Association)',
    ],
  },
  memberships: {
    heading: 'Memberships',
    intro: 'Senior Watch® is a member of the following organizations:',
    items: [
      'Canadian Association for Community Care',
      'NB Home Support Association',
      'Saint John Human Development Council',
      'NB Association of Career Colleges (NBACC) and NACC',
      'Registered: with the NB Private Occupational Training Act',
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Educational videos                                                   */
/* ------------------------------------------------------------------ */
export const educationalVideos = {
  heading: 'Our “How-To” Videos',
  cards: [
    {
      lesson: 'Lesson 1',
      title: 'How to Use Ingrow Scissors',
      image: ux(PHOTOS.instruments, 900),
      poster: ux(PHOTOS.instruments, 900),
      fallback: '/images/video-1.svg',
      button: { label: 'Take a Look', to: '/products' },
    },
    {
      lesson: 'Lesson 2',
      title: 'Removing an Ingrown Toe Nail',
      image: ux(PHOTOS.footcare, 900),
      poster: ux(PHOTOS.footcare, 900),
      fallback: '/images/video-2.svg',
      button: { label: 'Take a Look', to: '/products' },
    },
  ],
  bottomCta: { label: 'Visit Our Products Section', to: '/products' },
}

/* ------------------------------------------------------------------ */
/* Courses & workshops                                                  */
/* ------------------------------------------------------------------ */
export const coursesWorkshops = {
  heading: 'Courses & Workshops',
  subheading: 'Care-Ed Learning Center',
  items: [
    {
      icon: FiCalendar,
      title: 'PSW Program',
      meta: 'Call 506-634-8906',
      href: 'tel:+15066348906',
      tag: 'Program',
      blurb:
        '1,800-hour apprenticeship — earn your PSW Journeyperson certificate while you learn on the job.',
    },
    {
      icon: FiCalendar,
      title: 'Foot Care Management Course',
      meta: 'October 27–31, 2025',
      date: '2025-10-27',
      tag: 'Course',
      blurb: '5-day intensive for RNs/LPNs with a supervised clinic practicum.',
    },
    {
      icon: FiCalendar,
      title: 'Foot Care Management Course',
      meta: 'April 20–24, 2026',
      date: '2026-04-20',
      tag: 'Course',
      blurb: '5-day intensive for RNs/LPNs with a supervised clinic practicum.',
    },
    {
      icon: FiCalendar,
      title: 'Foot Care Refresher',
      meta: 'June 10–11, 2025',
      date: '2025-06-10',
      tag: 'Refresher',
      blurb: 'Stay current on foot care technique, tool cleaning and autoclave process.',
    },
    {
      icon: FiShield,
      title: 'First Aid / CPR',
      meta: 'Call 506-634-8906',
      href: 'tel:+15066348906',
      tag: 'Certification',
      blurb: 'Annual certification required for every Senior Watch caregiver.',
    },
    {
      icon: FiScissors,
      title: 'WHMIS Workshop',
      meta: 'Call 506-634-8906',
      href: 'tel:+15066348906',
      tag: 'Workshop',
      blurb: '3-hour Canada-wide hazardous materials information system training.',
    },
    {
      icon: FiHeart,
      title: 'Safe Food Handling',
      meta: 'Call 506-634-8906',
      href: 'tel:+15066348906',
      tag: 'Workshop',
      blurb: '3-hour sanitation and food-borne disease prevention course.',
    },
    {
      icon: FiBookOpen,
      title: 'SafeTalk 2025',
      meta: 'Call 506-634-8906',
      href: 'tel:+15066348906',
      tag: 'Workshop',
      blurb: '3-hour suicide-alertness training with a certificate on completion.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Career CTA                                                           */
/* ------------------------------------------------------------------ */
export const careerCta = {
  heading: 'Interested in Joining our Team of Dedicated Caregivers?',
  description:
    'As a member of the Senior Watch team, you can look forward to a rewarding career helping seniors achieve their best possible quality of life, knowing you are fully supported.',
  additional:
    'Your PSW Apprenticeship Certificate is earned during your classroom and on-the-job coaching and training.',
  button: { label: 'Learn More', to: '/careers' },
}

/* ------------------------------------------------------------------ */
/* Footer                                                               */
/* ------------------------------------------------------------------ */
export const footer = {
  columns: [
    {
      title: 'Company',
      links: [
        { label: 'About', to: '/about' },
        { label: 'Services', to: '/services' },
        { label: 'Care-ED', to: '/care-ed' },
        { label: 'GPS Medical Alert', to: '/gps-medical-alert' },
        { label: 'PSW Job Posting', to: '/careers/job-openings' },
      ],
    },
  ],
  bottom: 'SeniorWatch © All Rights Reserved.',
}

/* ------------------------------------------------------------------ */
/* Icons re-exported for convenience                                    */
/* ------------------------------------------------------------------ */
export const icons = {
  FiPhone,
  FiMapPin,
  FiArrowRight,
  FiCheckCircle,
  FiStar,
}

/* ------------------------------------------------------------------ */
/* Contact page (/contact route)                                        */
/* ------------------------------------------------------------------ */
export const contactPage = {
  hero: {
    eyebrow: 'Contact Us',
    title: "We'd Love To Hear From You",
    lead: 'Reach out to the Senior Watch care team — we provide compassionate in-home and in-hospital senior care, 24 hours a day, 7 days a week across New Brunswick, Nova Scotia, Prince Edward Island and Newfoundland and Labrador.',
  },
  // Region / office label shown above the address card
  // Provinces served by Senior Watch offices
  serviceAreas: ['New Brunswick', 'Nova Scotia', 'Prince Edward Island', 'Newfoundland and Labrador'],
  availability: 'Our services are available in-home or hospital 24 hours a day, 7 days a week.',
  // Contact form section
  form: {
    heading: 'Take the first step, we will take care of the rest',
    subheading:
      'Tell us a little about your situation and a member of our care team will get back to you shortly.',
    fields: [
      { name: 'firstName', label: 'First Name', placeholder: 'First Name', type: 'text', required: true },
      { name: 'phone', label: 'Phone Number', placeholder: 'Phone Number', type: 'tel', required: true },
      { name: 'email', label: 'Email', placeholder: 'Email Address', type: 'email', required: true },
      { name: 'comments', label: 'Comments', placeholder: 'Comments', type: 'textarea', required: false },
    ],
    submitLabel: 'Send Message',
    successTitle: 'Thank you — your message is on its way.',
    successBody:
      'A member of the Senior Watch care team will reach out to you shortly. For anything urgent, please call us — we’re available 24/7.',
  },
}

/* ------------------------------------------------------------------ */
/* Careers page (/careers route)                                        */
/* ------------------------------------------------------------------ */
export const careersPage = {
  hero: {
    eyebrow: 'Careers',
    title: 'You have always known how to care, now is your time to be a caregiver',
    lead: 'Caregiving for an aging population requires knowledge and skills to deal with complex senior needs. Together, the caregivers, SWI Management, the family and the client make a care team that can provide seamless coordinated care.',
  },
  intro: {
    body: 'As a member of the Senior Watch® team, you can look forward to a rewarding career helping seniors achieve their best possible quality of life, knowing you are fully supported by an organization dedicated exclusively to caring compassionately for the elderly.',
    fullTime: {
      heading: 'Full-Time Employment',
      body: 'Full-time employment is available for those who qualify. You must have current CPR and First Aid Certification and a PSW Certificate (training available through our Care-Ed Learning Program), be willing to work 30–44 hours a week and have access to a car.',
      requirements: [
        'Current CPR and First Aid Certification',
        'PSW Certificate (training available through Care-Ed)',
        'Willing to work 30–44 hours a week',
        'Access to a car',
      ],
    },
    partTime:
      'Part-time and weekend work is available at an entry level with the same requirements.',
    intern:
      'As an Intern you will sit in a classroom with other members of the public, Special Care Home employees, or family caregivers.',
  },
  offer: {
    heading: 'We offer you',
    items: [
      {
        title: 'Flexible Employment',
        body: 'Part time or full time employment in a team atmosphere.',
      },
      {
        title: 'Caregiver Internship',
        body: 'Learn at your own pace, upgrade your qualifications and improve your earning power.',
      },
      {
        title: 'Benefits Package',
        body: 'Employer cost-sharing plan in Single Health Insurance including prescriptions, dental and vision for full time employees. Family plan available.',
      },
      {
        title: 'RRSP Savings Plan',
        body: 'A retirement savings plan to help you plan confidently for the future.',
      },
    ],
    conditional:
      'Employment is conditional upon a DSD Record Check, Vulnerable Sector Check, Criminal Record Check, and current CPR & First Aid Certification.',
  },
  caringForEmployees: {
    heading: 'Caring for our Employees',
    tagline: 'You take care of our clients, we take care of you!',
    intro:
      'The Senior Watch team is a family that cares. As a Senior Watch® employee, you will be part of a team of RN’s, LPN’s and Personal Support Workers (PSW) who work together to ensure client well-being at all times.',
    policiesNote:
      'To protect our staff, we have set up several policies to protect you when you become an employee.',
    policies: [
      {
        title: 'Abuse',
        body: 'It is Senior Watch policy to immediately remove an employee from any situation where a client is abusive – verbally, physically or psychologically.',
      },
      {
        title: 'Safe Medication Practices',
        body: 'For the protection of our staff, families/clients are advised that bubble-wrapped packaging by the dispensing pharmacy is required for those who are unable to take medication on their own.',
      },
      {
        title: "Safety in the Client's Home",
        body: 'Client premises are inspected by Senior Watch personnel to ensure there are no obvious hazards which might be a danger to you or to the client. Material Safety Data Sheets are placed in each home alerting the caregiver to the presence of hazardous materials and the emergency care required.',
      },
      {
        title: 'Personal Safety',
        body: 'A yearly refresher course in Back in Form is compulsory.',
      },
    ],
    closing:
      'To protect our clients, all Senior Watch staff are carefully screened, trained, and insured.',
    cta: { label: 'Take a look at our Job Postings', to: '/careers/job-openings' },
  },
  benefits: {
    heading: 'The Benefits of joining the Senior Watch family',
    items: [
      'Single Group Health Insurance: employee cost sharing includes prescriptions, dental, and vision care for full time employees. Family Plan is available.',
      'RRSP Savings Plan.',
      'Internship Program. PSW Course, “Earn and Learn” Program.',
      'Home Care Teams meet the policy standards of the Department of Social Development, New Brunswick.',
      'We meet the standards and expectations of families.',
      'We manage our client’s schedules for consistency, commitment and service quality.',
    ],
    note:
      'We accept individuals who are available to work weekends. We hire potential applicants with a current PSW certificate. If you need training, register for the PSW course. The Personal Support Worker Program has 12 Modules. The PSW Internship Program will give you hands-on experience while taking the course.',
  },
  connect: {
    heading: 'Connect with us to inquire about a career at Senior Watch!',
    body: 'Senior Watch is always looking for compassionate, qualified, reliable, and trustworthy employees for a career in health care.',
    instructions:
      'If you are interested in joining our team of talented, dedicated professionals please e-mail your résumé and cover letter (in MS Word or PDF format) to:',
    email: 'care@seniorwatch.com',
  },
}

/* ------------------------------------------------------------------ */
/* Job Postings page (/careers/job-openings route)                      */
/* ------------------------------------------------------------------ */
export const jobOpeningsPage = {
  hero: {
    eyebrow: 'Job Postings',
    title: 'Job Postings',
    lead: 'Senior Watch is always looking for compassionate, qualified, reliable, and trustworthy employees for a career in health care. Here are the jobs presently available at Senior Watch Home Care…',
  },
  postings: [
    { title: 'Personal Support Worker', location: 'Greater Saint John' },
    { title: 'Schedule Manager', location: 'Greater Saint John' },
    { title: 'Foot Care Nurse', location: 'Greater Saint John' },
    { title: 'Trained Medical Internationals', location: 'Greater Saint John' },
    { title: 'PSW on-the-job Training for Internationals', location: 'Greater Saint John' },
  ],
  jobBankLabel: 'Search all jobs in the New Brunswick Job Bank',
  jobBankHref: 'https://www.jobbank.gc.ca/jobsearch/jobsearch?fnm=21&loc=New+Brunswick',
  applyInstructions:
    'If you are interested in joining our team of talented, dedicated professionals please e-mail your résumé and cover letter (in MS Word or PDF format) to:',
  email: 'care@seniorwatch.com',
  training: {
    eyebrow: 'Need Training?',
    heading: 'Turn your passion for elderly care into a rewarding profession',
    body: 'If you are passionate for elderly care and community giving, turn your passion into a rewarding profession. Care-Ed will give you the knowledge and skills you need to become a Personal Care Aide or Personal Support Worker.',
    prompt: 'Interested in a Personal Care Worker career and need the training?',
    cta: { label: 'Visit our learning center, Care-Ed', to: '/care-ed' },
  },
  helpfulLinks: {
    heading: 'Helpful Links',
    items: [
      {
        label: 'NB Home Support Association — Members and Employees',
        note: 'NBHSA · info@nbhsa.ca · 1-800-562-8333 · P.O. Box 30055, Fredericton, NB E3B 0H8',
        href: 'mailto:info@nbhsa.ca',
      },
      { label: 'New Brunswick Association of Private Colleges and Universities', href: '#' },
      { label: 'Canadian Home Care Association', href: 'https://www.cacc-accag.ca/' },
      { label: 'WorkSafeNB', href: 'https://www.worksafenb.ca/' },
      { label: 'CSA Standards (Occupational Health and Safety Act)', href: 'https://www.csagroup.org/' },
      { label: 'Carers Canada', href: 'https://carerscanada.ca/' },
      {
        label: 'Questioning a food alert? — Canadian Food Inspection Agency',
        note: 'Please use this site if you are questioning a food alert.',
        href: 'http://www.inspection.gc.ca/eng/1297964599443/1297965645317',
      },
      { label: 'Privacy Act information and guidelines', href: '#' },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Services page (/services route)                                      */
/* ------------------------------------------------------------------ */
export const servicesPage = {
  hero: {
    eyebrow: 'Services',
    title: 'Home Care Services',
    lead: 'Senior Watch® provides a full range of home health care services to meet the needs of families caring for aging adults — available 24/7, from a minimum of 1 hour to round-the-clock coverage.',
  },
  intro: {
    paragraphs: [
      'Senior Watch® provides a full range of home health care services to meet the needs of families caring for aging adults. Services are delivered through scheduled visits by qualified personnel; and services are available with a minimum of 1-hour to 24/7 coverage. The 1-hour service is for light housekeeping only.',
      'Services provided by Personal Support Workers are supervised by a health professional who develops a Care Plan designed to address identified needs of the client.',
      'Home care services provide seniors and their families with customized home management and support services based on their assessed needs. Each client receives compassionate care by screened, trained, bonded, and insured staff.',
    ],
    note: 'Our caregivers receive training and continuous skill upgrades at our Learning Centre, Care-Ed. Our facilitators are qualified health professionals with knowledge of the principles of adult learning.',
    careEdCta: { label: 'Visit our learning centre, Care-Ed', to: '/care-ed' },
  },
  servicesBand: {
    eyebrow: 'Our Services',
    title: 'Let us help you',
    sub: 'Services are delivered through scheduled visits by qualified personnel; and services are available 24/7 with a minimum of 3 hours per visit.',
  },
  services: [
    {
      icon: FiClock,
      title: '24/7 Care Services',
      body: 'Providing round-the-clock care and support to seniors, ensuring assistance is available whenever they need it, day or night.',
    },
    {
      icon: FiZap,
      title: 'Emergency RN/LPN/PSW Services',
      body: 'Providing emergency nursing and personal support services to seniors who require immediate care and assistance.',
    },
    {
      icon: FiUsers,
      title: 'Licensed Registered Nurses, Licensed Practical Nurses and Personal Support Workers',
      body: 'Providing professional nursing and personal support services through licensed Registered Nurses (RNs), Licensed Practical Nurses (LPNs), and Personal Support Workers (PSWs) to meet seniors’ individual care needs.',
    },
    {
      icon: FiActivity,
      title: 'Certified Foot Care Services',
      body: 'Providing professional foot care services, including corn and callus treatment, delivered by a certified foot care nurse to help seniors maintain healthy feet and proper foot hygiene.',
    },
    {
      icon: FiMessageSquare,
      title: 'Companionship Services',
      body: 'Offering friendly companionship, conversation, and social interaction to reduce loneliness and support seniors’ emotional well-being.',
    },
    {
      icon: FiSmile,
      title: 'In-Hospital Companionship',
      body: 'Providing companionship and support to seniors during hospital stays, helping them maintain their self-worth and decrease anxiety.',
    },
    {
      icon: FiCoffee,
      title: 'Meal Preparation',
      body: 'Assisting seniors with meal planning and preparation to ensure they have nutritious meals in accordance with Canada’s Food Guide.',
    },
    {
      icon: FiHome,
      title: 'Light Housekeeping',
      body: 'Helping seniors maintain a clean, comfortable, and organized living environment through everyday household cleaning and assistance.',
    },
    {
      icon: FiDroplet,
      title: 'Bathing and Dressing Assistance',
      body: 'Providing personal care assistance with bathing, grooming, dressing, and daily hygiene while maintaining dignity and privacy.',
    },
    {
      icon: FiRefreshCw,
      title: 'Respite Care',
      body: 'Offering temporary care and support for seniors, giving family members and primary caregivers time to rest and attend to their personal needs.',
    },
    {
      icon: FiBell,
      title: 'Medical Alert System',
      body: 'Providing access to medical alert solutions that help seniors request assistance during emergencies and improve their safety and independence.',
    },
    {
      icon: FiAlertTriangle,
      title: 'Fall Risk Assessment',
      body: 'Assessing fall risks and identifying safety concerns to help seniors maintain a safe living environment and reduce the risk of falls.',
    },
    {
      icon: FiTool,
      title: 'Adaptive Tool Assessment',
      body: 'Evaluating seniors’ daily living needs and recommending suitable adaptive tools and equipment to support mobility, comfort, and independence.',
    },
    {
      icon: FiTruck,
      title: 'Transportation Services',
      body: 'Assisting seniors with transportation needs, helping them travel to appointments, errands, and other essential destinations.',
    },
    {
      icon: FiPlusSquare,
      title: 'In-Home Professional Medical Services',
      body: 'Offering professional medical services at home through the assistance of a multidisciplinary healthcare team to help seniors maintain and manage their healthcare needs.',
    },
    {
      icon: FiHeart,
      title: 'Palliative Care',
      body: 'Providing compassionate care to seniors on their end-of-life journey while supporting their families during this difficult time.',
    },
  ],
  consultations: {
    heading: 'Senior Care Consultations',
    items: [
      'Assessment for Services',
      "Family Planning in a Senior's Life",
      'Resources & Referrals',
      'Care Management',
      'Monitoring of Environmental Safety',
    ],
  },
  swift: {
    eyebrow: 'SWIFT',
    title: 'SWIFT is the next generation in Care Planning — Pre-Planning',
    scenario:
      'Imagine you find yourself in a hospital bed after slipping in a stairway. You are told that you will be discharged in the next day. “Do you have someone to come and take you home?”, the doctor asks. “You will need someone to help you for a few days”, she instructs. Then you realize that you did not think of this situation happening to you. Where do you turn? SWIFT is a pre-planning service.',
    audiences: [
      {
        title: 'For adult children of seniors',
        body: 'SWIFT is also there for adult children of seniors who have responsibilities out of town, at work, or with family and need support for a senior relative. SWIFT comes in various stages. It can be a conference call with a social worker, nurse, or other certified health care worker.',
      },
      {
        title: 'For employers',
        body: 'SWIFT is there for Employers. SWIFT can improve productivity in the workplace. Just a call away, SWIFT brings your employee’s attention back to the task at hand fast!',
      },
    ],
    closing: 'We are SWIFT!',
    email: 'services@seniorwatch.com',
    emailNote: 'For further information about how you can subscribe to SWIFT, e-mail us at',
  },
  workshops: {
    eyebrow: 'SWIFT Services',
    heading: 'Workshops & Community Presentations',
    intro:
      'We offer workshops on topics relevant for family caregivers such as…',
    topics: [
      'Caregivers & Elder Abuse',
      'Caring for the Family Caregiver',
      'Depression & Caregivers',
      'Understanding Alzheimer Disease',
      'Dementia & Family Caregivers',
      'And many more topics…',
    ],
    contactNote: 'Contact us to bring these workshops to your workplace or organization.',
  },
  community: {
    eyebrow: 'Community Presentations',
    label: 'Church Groups / Senior Groups',
    title: 'Planning for the Years Ahead',
    body: 'A ½ hour presentation and discussion around the reality and challenges of aging and our personal responsibility to maximize our ability to remain active, healthy, contributing members of our community. Acceptance of impairments, accepting help, adjusting to health issues, safe medication practices, legal responsibilities, family expectations, reducing risks of falls, maintaining foot health, managing arthritis and other health problems — these are some of the issues that may be addressed!',
  },
  endOfLife: {
    eyebrow: 'Care-Ed Learning',
    label: 'Open to family Caregivers',
    title: 'End-of-Life Care — National Palliative Care Certificate Program',
    intro:
      'Care-Ed Learning is proud to offer a 5-part National Palliative Care Certificate Program. This course is designed specifically for paraprofessionals and family caregivers involved in providing end of life care.',
    quote:
      '“As caregivers end-of-life care in the community, we must always be acutely sensitive to the needs of those for whom we care.”',
    cite: 'Sharon O’Brien (1938–2024)',
    reflection:
      'Ms. O’Brien believes that culture, belief systems and personal values affect the way life is lived, and death is faced. In addition, she states, these same elements determine the “quality of care” that is given.',
    questions: [
      'Is health a possible part of illness?',
      'As caregivers, do we see this person as a normal person with an illness or just an illness?',
      'Are we able to allow people to learn from their mistakes?',
      'Can we genuinely accept a dying person’s feelings without judging or correcting?',
      'Can we incorporate “health” into the “death” process?',
    ],
    contactNote:
      'To sign up for this course or if you would like additional information, please feel free to contact us at:',
    email: 'care@seniorwatch.com',
  },
}

/* ------------------------------------------------------------------ */
/* Resource page (/services/resource route)                             */
/* ------------------------------------------------------------------ */
export const resourcePage = {
  hero: {
    eyebrow: 'Resources',
    title: 'Guiding principles for seniors & their families',
    lead: 'Follow our blog to read articles on successful aging & caregiver challenges, learn guiding principles for seniors and their families and stay up-to-date on senior topics & themes. Aging is a family affair. We help you reach for the right comfort level in caring for your family member.',
  },
  blogCta: { label: 'Look at our blog', href: '#' },
  sharon: {
    eyebrow: 'Our Primary Contributor',
    name: 'Sharon A. O’Brien',
    years: '1938–2024',
    initials: 'SO',
    title: 'SC; RN, PG; BSW, CG',
    tagline:
      'A legacy of teaching, coaching, and mentoring — which became the 1800-hour Personal Support Worker Trade Program.',
    paragraphs: [
      'Sharon A. O’Brien (1938–2024), SC; RN, PG; BSW, CG left her legacy of teaching, coaching, and mentoring which became the 1800 hour Personal Support Worker Trade Program.',
      'Her love for teaching has taken her to nursing schools in the United States and Canada. She has authored many documents on senior care and published 500 articles on various themes as guiding principles for seniors and their families and she is our primary contributor to our blog.',
      'For the past 30 years Sharon has placed a greater emphasis on quality training methods for home care in an effort to effect change in attitudes and services for the elderly.',
    ],
  },
  archive: {
    heading: 'Email Archive',
    subheading: 'Read Sharon O’Brien’s previous newsletter articles on aging, care, and family.',
    items: [
      { date: 'January 2014', title: 'Reaching Out to Extend Your Life…' },
      { date: 'November 2013', title: 'All I have are my yesterdays' },
      { date: 'September 2013', title: 'The Six Principles of Care' },
      { date: 'July 2013', title: 'Aging is a Family Affair' },
      { date: 'May 2013', title: 'Alzheimer Disease, Caregiver Training and more' },
      { date: 'January 2013', title: 'How to Choose Home Care Services for your Senior' },
    ],
  },
  links: {
    heading: 'Links',
    subheading: 'Trusted organizations and resources for seniors and their families.',
    items: [
      { label: 'Advocacy Centre for the Elderly', href: 'https://www.advocacycentreelderly.org/' },
      { label: 'Alzheimer Society', href: 'https://alzheimer.ca/' },
      {
        label: 'Senior & Healthy Aging Secretariat, New Brunswick',
        href: 'https://www2.gnb.ca/content/gnb/en/departments/sd-ds/happy_healthy_aging.html',
      },
      { label: 'Veterans Affairs Canada', href: 'https://www.veterans.gc.ca/eng' },
    ],
    veteransNote:
      'Veterans Affairs Canada — Senior Watch is committed to providing exemplary, client-sensitive services and benefits that respond to the needs of Veterans, and their families, in recognition of their services to Canada; and to keep the memory of their achievements and sacrifices alive for all Canadians.',
  },
}

/* ------------------------------------------------------------------ */
/* Products page (/products route)                                      */
/* ------------------------------------------------------------------ */
export const productsPage = {
  hero: {
    eyebrow: 'Shop',
    title: 'Products & Books',
    lead: 'Senior Watch offers a curated range of foot care products, instructional videos, books & manuals, and gift certificates — equipping families and caregivers with the tools to provide better senior care.',
  },
  categories: [
    {
      icon: FiShoppingBag,
      title: 'Foot Care Products',
      body: 'Professional-grade foot care supplies and tools — the same products our Foot Care Nurses trust in clinic. Care for calluses, corns, and thickened nails at home with confidence.',
      ctaLabel: 'Browse products',
    },
    {
      icon: FiPlayCircle,
      title: 'Foot Care Videos',
      body: 'Step-by-step “how-to” instructional videos that walk caregivers and families through safe, effective foot care techniques — learn at your own pace, on your own schedule.',
      ctaLabel: 'Watch videos',
    },
    {
      icon: FiBookOpen,
      title: 'Books & Manuals',
      body: 'Guiding-principle books and caregiver manuals authored by Senior Watch’s educators — practical references for aging well, caregiving, and home care best practices.',
      ctaLabel: 'Explore books',
    },
    {
      icon: FiGift,
      title: 'Gift Certificates',
      body: 'Give the gift of care. Senior Watch gift certificates can be applied toward foot care services, products, and Care-Ed workshops — a meaningful way to support a loved one.',
      ctaLabel: 'Purchase a gift card',
    },
  ],
  videosNote:
    'Many of our Foot Care Videos complement the Care-Ed Learning curriculum — visit Care-Ed to go deeper into the Personal Support Worker Program and Foot Care Management courses.',
  careEdCta: { label: 'Visit our learning centre, Care-Ed', to: '/care-ed' },
  closing: {
    heading: 'Not sure which product is right for your family?',
    body: 'Our care team is happy to help you choose the right foot care products, videos, or books for your situation — available 24/7 across Atlantic Canada.',
  },
}

/* ------------------------------------------------------------------ */
/* Care-Ed page (/care-ed route)                                        */
/* ------------------------------------------------------------------ */
export const careEdPage = {
  hero: {
    eyebrow: 'Care-ED Learning Center',
    title: 'Care-Ed Learning Center',
    lead: "As the population ages, caring for seniors is fast becoming a major component of Canada's health care system.",
    tagline: 'Personal Support Worker Program',
  },
  goal: {
    heading: 'The Goal of Care-Ed',
    body: 'The goal of Care-Ed, the Learning Centre of Senior Watch is to provide research-based knowledge and skill-building opportunities for both career and family caregivers.',
  },
  consider: {
    heading: 'Consider a Caregiver Career',
    tagline: 'Be Part of the Family… Consider a rewarding career with Senior Watch®.',
  },
  about: {
    heading: 'About our Education',
    paragraphs: [
      'Care-Ed Learning, officially established in 2007, is the educational division of Senior Watch Inc. The Learning Centre values life-long learning through student engagement and considers prior learning experiences when assessing caregivers. We offer great options for training and gaining experience as a caregiver. Earn your certificate through hands-on practicums, peer-to-peer learning opportunities, classroom lectures and mentoring.',
      'The commitment to education began when Senior Watch® was established in 1987. The focus continues to be in the preparation of persons seeking a caregiving career as well as support for family caregivers.',
    ],
    features: [
      { icon: FiHeart, title: 'First Aid & CPR' },
      { icon: FiActivity, title: 'Foot Care Management & Refresher' },
    ],
    extraNote:
      'We also offer courses for First Aid and CPR, Back in Form, Foot Care Management and Foot Care Management Refresher, and Train the Trainer Programs.',
  },
  memberships: {
    intro:
      'Senior Watch Inc. is a member of the NB Association of Private Colleges and Universities (NBAPCU), the National Association of Regulated Career Colleges (NACC), and the NB Home Support Association (NBHSA). The organization is registered under the NB Private Occupational Training Act, and all instructors hold current licenses as RNs or LPNs.',
    items: [
      'NB Association of Private Colleges and Universities (NBAPCU)',
      'National Association of Regulated Career Colleges (NACC)',
      'NB Home Support Association (NBHSA)',
      'Registered under the NB Private Occupational Training Act',
      'Instructors hold current RN or LPN licenses',
    ],
  },
  founders: {
    body: "Jean E. Porter Mowatt and Sharon A. O’Brien, SC; RN, PG; BSW, CG founded Senior Watch Inc. in 1987. After on-going research and development including hands-on experience in personal and home support care of the elderly, the Care-Ed Learning Centre was formed. The curriculum of the programs was developed and continues to be adjusted based on the ever-changing requirements of the families that we serve.",
  },
  prerequisites: {
    heading: 'Pre-requisites',
    intro: 'In order to begin our Personal Support Worker (PSW) Program, the following criteria must be met:',
    psw: [
      'High School or Approved GED Certificate',
      'Current CPR/First Aid Certificate',
      'Criminal Record Check',
      'Vulnerable Sector Check',
      'Dept. of Social Development Record Check',
      'Registration Fees Applicable',
    ],
    footCareLabel: 'The Foot Care Management course requires:',
    footCare: ['Current nursing registration'],
  },
  getStarted: {
    heading: 'Get Started with your Care Giving Career',
    quote:
      'As an approved trainer of Personal Care Aides and Personal Support Workers Care-Ed Learning will provide to people holding past home care certificates the ability to upgrade to meet the Department of Social Development, NBHSA, and Post Secondary Education, Training, and Labour standards effective April 1, 2015.',
    cta: { label: 'Get started with your career', to: '/careers' },
  },
  workshops: {
    heading: 'Workshops',
    subheading: 'On-site courses presented by Care-Ed instructors — certificates awarded on completion.',
    items: [
      {
        icon: FiAlertTriangle,
        title: 'WHMIS (Workplace Hazardous Materials Information System)',
        duration: '3 hours',
        body: 'This 3 hour presentation is a Canada-wide information system providing specific vital information about hazardous materials in the workplace (called “controlled products” in the legislation).',
      },
      {
        icon: FiCoffee,
        title: 'Safe Food Handling',
        duration: '3 hours',
        body: 'A course on general sanitation and safe food handling practices, food-borne disease and prevention. The 3 hour course is presented by a Care-Ed instructor on-site, utilizing a PowerPoint approved by the New Brunswick Home Support Association and material from the Department of Health.',
      },
      {
        icon: FiHeart,
        title: 'safeTalk',
        duration: '3 hours',
        body: 'A 3 hour presentation that alerts one to the warning signs indicating risks of suicide. The workshop emphasizes the importance of recognizing the signs, communicating with the person at risk and getting help or resources for the person at risk. A certificate is awarded at the conclusion of the workshop.',
      },
    ],
    contactLabel: 'Contact Heidi for further details',
    ctaNote: 'Email us for more details or schedules.',
    email: 'care@seniorwatch.com',
  },
}

/* ------------------------------------------------------------------ */
/* Approved PSW Program page (/care-ed/psw-program route)              */
/* ------------------------------------------------------------------ */
export const pswProgramPage = {
  hero: {
    eyebrow: 'Care-ED Learning Center',
    title: 'Approved Personal Support Worker Program',
    lead: 'Care-Ed Learning Center follows the newly designed “made in New Brunswick” standardized curriculum — sensitive to the realities of the home support sector and preparing caregivers with the knowledge and skills necessary to provide quality support care in the community.',
  },
  overview: {
    paragraphs: [
      'The PSW program offers students the knowledge and know-how in home care. We offer Foundational Training of 350 hours of the 1800-hour Personal Support Worker Apprenticeship Program.',
      'Care-Ed Learning has received approval to deliver 1,800 hours of training for the PSW Trade Certificate from the Apprenticeship Occupational Certification (AOC) branch at Post-Secondary Education, Training and Labor.',
    ],
    passLine: 'Students must pass all tests and Practicum Rating Skills Criteria of 70%.',
    stats: [
      { value: '1,800', label: 'Hour PSW Apprenticeship' },
      { value: '350', label: 'Hours Foundational Training' },
      { value: '70%', label: 'Practicum Pass Criteria' },
    ],
    cta: { label: 'Register in our program', to: '/contact' },
  },
  gettingStarted: {
    heading: 'Getting Started',
    prompt: 'Do you meet our prerequisites?',
    intro: 'In order to begin the program, the following criteria must be met:',
    prerequisites: [
      'High School or Approved GED Certificate',
      'Current CPR/First Aid Certificate',
      'Criminal Record Check',
      'Vulnerable Sector Check',
      'Dept. of Social Development Record Check',
      'Registration Fee, and textbook (non-refundable)',
    ],
    cprNote: 'CPR/First Aid Certificate Information',
  },
  offers: {
    heading: 'What the Personal Support Worker Offers',
    pswBody:
      'Personal Support Worker prepares students to work in private homes and special care homes where there is a need for in-depth solutions for more complex care challenges experienced in the care of aging clients with chronic diseases and limited abilities. The 12-module program involves classroom presentations, student projects, mentorship and practicum. Students may earn a Care-Ed Seal to acknowledge their merits within the PSW program.',
    internship: {
      heading: 'The PSW Internship Program',
      body: 'The PSW Internship Program provides the option to participate in regular weekly work schedules while attending class one or two evenings per week until all course requirements are completed. They will earn a certificate for PSW. Regular payroll deductions are made, and the student is debt free at the end of the program.',
      readMore: { label: 'Read more about the program', to: '/care-ed/psw-intern-program' },
      contact: { label: 'Contact us', to: '/contact' },
    },
    internationals: {
      body: 'We are also seeking Trained Medical Internationals who want to come to Canada.',
      cta: { label: 'Learn about Trained Medical Internationals', to: '/careers/job-openings' },
    },
  },
  details: {
    heading: 'Course Schedule & Tuition',
    intro: 'For further details, current course schedule and tuition costs, contact Heidi at the Care-Ed Learning Centre.',
    passLine: 'Students must pass all tests and Practicum Rating Skills Criteria of 70%.',
  },
  cancellation: {
    heading: 'Cancellation Policy',
    body: 'Cancellations received in advance of the program start date will be subject to a 15% administration fee. Non-attendance will incur full seminar fee. Substitutions are acceptable. We reserve the right to cancel a program due to insufficient registration.',
  },
}

/* ------------------------------------------------------------------ */
/* CPR / First Aid Training page (/care-ed/cpr-first-aid route)        */
/* ------------------------------------------------------------------ */
export const cprFirstAidPage = {
  hero: {
    eyebrow: 'Care-ED Learning Center',
    title: 'CPR / First Aid Training',
    lead: 'Current CPR and First Aid certification is required for all Senior Watch caregivers. Go to the following approved providers to receive your training.',
  },
  intro: 'Go to the following to receive training:',
  providers: [
    {
      name: 'LifeStart Training',
      website: 'lifestarttraining.com',
      href: 'https://lifestarttraining.com',
      phone: '1 (800) 591-5784',
      phoneHref: 'tel:+18005915784',
    },
    {
      name: 'St. John Ambulance',
      website: 'sja.ca',
      href: 'https://www.sja.ca',
      phone: '1 (800) 563-9998',
      phoneHref: 'tel:+18005639998',
    },
  ],
  furtherTraining: {
    prompt: 'For further training, call:',
    emailNote: 'Or email us for more details or schedules:',
  },
  cancellation: {
    heading: 'Cancellation Policy',
    body: 'Cancellations received in advance of the program start date will be subject to a 15% administration fee. Non-attendance will incur full seminar fee. Substitutions are acceptable. We reserve the right to cancel a program due to insufficient registration.',
  },
}

/* ------------------------------------------------------------------ */
/* Foot Care Management page (/care-ed/foot-care-management route)     */
/* ------------------------------------------------------------------ */
export const footCarePage = {
  hero: {
    eyebrow: 'Care-ED Learning Center',
    title: 'Foot Care Management',
    lead: 'Foot Care Training Options for Nurses — with hands-on practicum certificate programs now available.',
  },
  intro: {
    newBadge: 'NEW!',
    newLine:
      'Foot Care Training Options for Nurses. You will have access to options in tool cleaning, processes with Autoclave, PreEmpt, and drying methods.',
    paragraphs: [
      'Senior Watch Foot Care Management (FCM) and Foot Care Refresher courses require a current nursing registration. The FCM course will offer choices for nurses who have received Canadian online Foot Care Theory certificates.',
      'Hands-On practicum certificate programs are now available. Foot Care Sessions offer nurses the choice of One-on-One instructor teaching and coaching, or join a class.',
    ],
  },
  basicAdvanced: {
    heading: 'Basic & Advanced Foot Care Management',
    body: 'We offer Basic & Advanced Foot Care Management and our Foot Care Refresher. This training is for Nurses that hold a current and active license. Early registration reserves a seat. We reserve the right to limit number of participants for best classroom interaction and learning. Register early ~ these courses are popular, and seating is limited.',
    storeCta: { label: 'Visit our store for foot care products', to: '/products' },
  },
  practicum: {
    heading: 'Practicums',
    sessionLabel: 'Sessions',
    sessionTitle: 'One-on-One Coaching Practicum',
    body: 'Student must hold a 110-hour online Theory Course Certificate from a Canadian institution. We offer Practicum Sessions by a senior Foot Care Nurse Instructor — please contact 506-634-8906 for dates.',
    price: '$1575.00 + 15% tax for 3.5 day session',
  },
  nextCourse: {
    eyebrow: 'Next Course',
    heading: 'Course Sessions',
    sessions: [
      { dates: 'Oct 27 – 31, 2025', seats: '5 seats left' },
      { dates: 'April 20 – 24, 2026', seats: '10 seats left' },
    ],
    locationLine: 'Five-day course held in Saint John, New Brunswick, Canada',
    priceLabel: 'Course Registration Price',
    price: '$2200.00 cdn + 15% tax',
    location: {
      name: 'Holiday Inn Express',
      address: '400 Main Street, Saint John, NB',
      phone: '(506) 642-2622',
      phoneHref: 'tel:+15066422622',
      tollFree: '(800) 475-4656',
      tollFreeHref: 'tel:+18004754656',
      website: 'www.hiexpress.com/saintjohn',
      href: 'https://www.hiexpress.com/saintjohn',
    },
    presenters: [
      { name: 'Paula Whitman', title: 'RN — Neurological Nurse' },
      { name: 'Christina O’Brien', title: 'RN, BN, CDE — Saint John Zone 2, Horizon Health Network' },
    ],
    includesLabel: 'Registration includes:',
    includes: [
      'Foot Care Management Study Manual',
      'Demonstration products',
      'Three days of classroom',
      'Two days of supervised Clinic Experience',
      '2 Guest Lecturers and 2 Faculty',
    ],
    practicumNote:
      'The practicum with supervised assessment will see approximately 10 clients per student. There will be opportunities to be involved in assessment, use of all foot care instruments, performance of routine and preventive care of nails, corns, calluses, and client teaching of foot management. This course has trained 1,010 nurses.',
    accommodationsLabel: 'Accommodations:',
    accommodationsNote:
      'Please book your accommodations with Holiday Inn Express, 400 Main Street, Saint John, NB.',
  },
  cancellation: {
    heading: 'Cancellation Policy',
    body: 'Cancellations received in advance of the program start date will be subject to a 15% administration fee. Non-attendance will incur full seminar fee. Substitutions are acceptable. We reserve the right to cancel a program due to insufficient registration.',
  },
  register: {
    heading: 'To REGISTER or for more information, contact',
    who: 'Heidi at the Care-Ed Learning Centre',
    email: 'care@seniorwatch.com',
  },
  comments: {
    heading: 'Participants Comments',
    placeholder:
      'Coming soon — comments from nurses who have completed our Foot Care Management courses.',
  },
}

/* ------------------------------------------------------------------ */
/* PSW Intern Program page (/care-ed/psw-intern-program route)          */
/* ------------------------------------------------------------------ */
export const pswInternPage = {
  hero: {
    eyebrow: 'Care-ED Learning Center',
    title: 'PSW Intern Program',
    lead: 'Knowledge is the single most important key to your success.',
    tagline: 'Learn While You Earn',
  },
  intro: {
    paragraphs: [
      'Caring for the frail elderly requires knowledge and skills designed for an in-home setting. Senior Watch Home Care agencies hire full-time employees as a preference. However, there are special situations where weekend work only is required. In those circumstances part-time employment may be available — with the possibility of increasing those hours toward full-time employment.',
      'Part-time employees can also work toward increasing their education modules in caring for the elderly by taking the courses offered by the Senior Watch Care-Ed Learning Centre. All Personal Care Aides can increase their wage rate by completing modules and other acceptable courses that relate to the care of the elderly.',
      'The Internship Program is an employment offer to qualified students who want to gain advanced experience, gaining more responsibility while working in the Senior Watch Home Care Services. The student is evaluated throughout the modules attained. Workshops like First Aid and CPR from the Care-Ed Learning will be maintained. Qualifications to enter the Intern Program are judged by the Chief Learning Officer, the PSW Instructor, and the mentors who saw the hands-on actions of the student during the Mentoring Program. Care-Ed provides the student with certificates of achievement, transcripts, and work hours accomplished during this session.',
      'Senior Watch offers unique programs on the leading edge of human resource training in the home care sector. Upon program completion, you will earn the NB Apprenticeship and Occupational Certification, Personal Support Worker, Journeyperson ID Card. Additional courses are gerontology-based programs for nurses in Foot Care Management and Home Care Management. All training is supervised by a Registered Nurse with specialized training in Gerontology and Social Work.',
    ],
    highlights: [
      'Earn while you learn — paid employment while taking modules',
      'NB Apprenticeship & Occupational Certification, Journeyperson ID Card',
      'Certificates, transcripts & work hours documented',
      'Supervised by an RN with Gerontology & Social Work training',
    ],
  },
  modules: {
    heading: 'Modules include',
    subheading: 'A gerontology-based curriculum spanning classroom, practicum and mentorship.',
    items: [
      'Introduction to Caregiving',
      'Caring for Persons with Alzheimer Disease',
      'End of Life Care (Palliative Care)',
      'Caring for the Caregiver',
      'Caring for Persons with Chronic Conditions',
      'Role of the Caregiver in the 21st Century',
      'Caring for Persons with Mental Health Issues',
      'In-Home Practicum & Mentorship',
      'The Challenge of Holistic Caregiving',
      'Chronic Conditions and Special Procedures / Vital Signs',
      'Special Care Home / Nursing Home Practicum',
    ],
  },
  register: {
    heading: 'For more information & to register',
    who: 'Contact Heidi',
    email: 'care@seniorwatch.com',
  },
}

/* ------------------------------------------------------------------ */
/* GPS Medical Alert page (/gps-medical-alert route)                    */
/* ------------------------------------------------------------------ */
export const gpsMedicalAlertPage = {
  hero: {
    eyebrow: 'GPS Medical Alert',
    title: 'Life Assure™ Medical Alert',
    lead: 'Life Assure™ Medical Alert is the foremost provider of medical alert devices for seniors for Canada and the USA.',
  },
  recommendation: {
    badge: 'Recommended by Senior Watch',
    name: 'Premium Mobile Plus',
    intro:
      'Senior Watch recommends the Premium Mobile Plus plan for its two-way voice communication, fall detection capability and pinpoint GPS accuracy.',
    features: [
      {
        icon: FiMic,
        title: 'Two-Way Voice Communication',
        body: 'Speak directly with a trained response operator the moment you need help — no phone dialing required.',
      },
      {
        icon: FiActivity,
        title: 'Fall Detection',
        body: 'Automatic fall detection alerts the response centre even if you are unable to press the button yourself.',
      },
      {
        icon: FiMapPin,
        title: 'Pinpoint GPS Accuracy',
        body: 'Precise location tracking ensures help finds you wherever you are — at home or away.',
      },
    ],
  },
  coverage: {
    heading: 'Coverage across Canada & the USA',
    body: 'Life Assure™ provides reliable medical alert devices and 24/7 professional monitoring for seniors throughout Canada and the United States.',
    items: [
      { value: '24/7', label: 'Professional Monitoring' },
      { value: 'CA & US', label: 'Coverage Area' },
      { value: '1-Press', label: 'Help on Demand' },
    ],
  },
  cta: {
    heading: 'Ready to feel safer, every day?',
    body: 'Ask our care team about adding a Life Assure™ Medical Alert to your care plan — available across Atlantic Canada.',
    learnMoreLabel: 'Learn more',
    learnMoreHref: 'https://www.lifeassure.com/',
    planLabel: 'Premium Mobile Plus',
    planHref: 'https://www.lifeassure.com/medical-alert-systems/mobile/',
  },
}