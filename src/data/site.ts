import { PHOTOGRAPHER_PORTFOLIO_URL } from './projects'

export const stackRows = [
  ['HTML5', 'CSS3', 'SCSS', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Next.js', 'Tailwind'],
  ['Node.js', 'NestJS', 'Express', 'PostgreSQL', 'Prisma', 'Supabase', 'REST', 'JWT', 'WebSockets'],
  ['C++', 'Git', 'GitHub', 'Docker', 'Vercel', 'Netlify', 'Cursor AI', 'Ubuntu', 'Redux'],
] as const

export const education = [
  {
    years: '2020 — Present',
    title: { ka: 'კომპიუტერული მეცნიერება', en: 'Computer Science' },
    school: {
      ka: 'ბათუმის შოთა რუსთაველის სახელმწიფო უნივერსიტეტი',
      en: 'Batumi Shota Rustaveli State University',
    },
    tags: { ka: ['ფოკუსი: Full-Stack'], en: ['FOCUS: FULL-STACK'] },
  },
  {
    years: '2023 — 2024',
    title: { ka: 'პროგრამული უზრუნველყოფის განვითარება', en: 'Software Development' },
    school: { ka: 'Skillwill Swiss College', en: 'Skillwill Swiss College' },
    tags: { ka: ['მენტორობა', 'Frontend'], en: ['MENTORSHIP', 'FRONTEND'] },
  },
  {
    years: '2022 — 2023',
    title: { ka: 'Frontend განვითარება', en: 'Frontend Development' },
    school: { ka: 'Cyber Academy', en: 'Cyber Academy' },
    tags: { ka: ['React', 'ინსტრუქტორი'], en: ['REACT', 'INSTRUCTOR'] },
  },
  {
    years: '2021 — 2022',
    title: { ka: 'Frontend განვითარება', en: 'Frontend Development' },
    school: { ka: '10X', en: '10X' },
    tags: { ka: ['ვებ საფუძვლები'], en: ['WEB FUNDAMENTALS'] },
  },
] as const

export const experience = [
  {
    years: '2024 — Present',
    role: { ka: 'Full-Stack დეველოპერი', en: 'Full-Stack Developer' },
    company: { ka: 'Cyber Solution', en: 'Cyber Solution' },
    tech: ['React', 'NestJS', 'PostgreSQL', 'TypeScript'],
    github: 'https://github.com/tavdo',
    linkedin: 'https://www.linkedin.com/in/temo-tavdgiridze/',
    bullets: {
      ka: [
        'თანამედროვე full-stack აპლიკაციების დიზაინი და იმპლემენტაცია იდეიდან პროდაქშენამდე',
        'API-ების, ავტორიზაციის და მონაცემთა ბაზის არქიტექტურის აწყობა NestJS-ით',
        'კლიენტის CRM, e-commerce და სასწავლო პლატფორმების მიწოდება',
      ],
      en: [
        'Design and ship modern full-stack apps from idea to production',
        'Build APIs, auth, and database architecture with NestJS',
        'Deliver client CRM, e-commerce, and learning platforms',
      ],
    },
  },
  {
    years: '2025 — Present',
    role: { ka: 'Frontend მენტორი', en: 'Frontend Mentor' },
    company: { ka: 'Cyber Academy', en: 'Cyber Academy' },
    tech: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/tavdo',
    linkedin: 'https://www.linkedin.com/in/temo-tavdgiridze/',
    bullets: {
      ka: [
        'Frontend კურსის მენტორობა და კოდის რევიუ მომავალი დეველოპერებისთვის',
        'პროექტზე დაფუძნებული სწავლება React-ით და თანამედროვე ვებ სტეკით',
        'სტუდენტების მომზადება რეალური პროდაქშენ სამუშაოსთვის',
      ],
      en: [
        'Mentor frontend students with live code reviews',
        'Teach project-based React and modern web stack',
        'Prepare learners for production-ready work',
      ],
    },
  },
  {
    years: '2025 — Present',
    role: { ka: 'Frontend მენტორი', en: 'Frontend Mentor' },
    company: { ka: 'Skillwill Swiss College', en: 'Skillwill Swiss College' },
    tech: ['React', 'TypeScript', 'Vite'],
    github: 'https://github.com/tavdo',
    linkedin: 'https://www.linkedin.com/in/temo-tavdgiridze/',
    bullets: {
      ka: [
        'სტუდენტების ხელმძღვანელობა სრულ React კურსზე ქართულ ენაზე',
        'კარიერის რჩევები, პორტფოლიო და ინტერვიუს მომზადება',
        'კომპონენტური არქიტექტურისა და TypeScript პრაქტიკის სწავლება',
      ],
      en: [
        'Guide students through a full React course in Georgian',
        'Coach on careers, portfolios, and interviews',
        'Teach component architecture and TypeScript practice',
      ],
    },
  },
] as const

export const photography = [
  { src: '/photography/01.webp', portrait: false, caption: { ka: 'საათის კოშკი — ბათუმი', en: 'Clock tower — Batumi' } },
  { src: '/photography/02.webp', portrait: false, caption: { ka: 'მეჩეთი მთებთან', en: 'Mosque by the mountains' } },
  { src: '/photography/03.webp', portrait: false, caption: { ka: 'შავ-თეთრი პორტრეტი', en: 'Black & white portrait' } },
  { src: '/photography/04.webp', portrait: true, caption: { ka: 'ღამის შუქები', en: 'Night lights' } },
  { src: '/photography/05.webp', portrait: false, caption: { ka: 'მოტოციკლისტი', en: 'Night rider' } },
  { src: '/photography/06.webp', portrait: true, caption: { ka: 'კადრი ჩაფხუტიდან', en: 'Shot through the visor' } },
  { src: '/photography/07.webp', portrait: false, caption: { ka: 'ჩაფხუტი და ფარი', en: 'Helmet and headlight' } },
  { src: '/photography/08.webp', portrait: false, caption: { ka: 'თეთრი ბაიკი', en: 'White bike' } },
  { src: '/photography/09.webp', portrait: false, caption: { ka: 'ღამის გასეირნება', en: 'Night ride' } },
  { src: '/photography/10.webp', portrait: true, caption: { ka: 'დაბალი კუთხე', en: 'Low angle' } },
  { src: '/photography/11.webp', portrait: true, caption: { ka: 'პარკის პორტრეტი', en: 'Park portrait' } },
  { src: '/photography/12.webp', portrait: true, caption: { ka: 'ხეივანი', en: 'Tree alley' } },
  { src: '/photography/13.webp', portrait: false, caption: { ka: 'ბათუმის კოშკი', en: 'Batumi tower' } },
] as const

export const socials = {
  github: 'https://github.com/tavdo',
  linkedin: 'https://www.linkedin.com/in/temo-tavdgiridze/',
  instagram: 'https://instagram.com/tavdgiridze_temo',
  facebook: 'https://www.facebook.com/temo.tavdgiridzeee',
  email: 'mailto:temotavdgiridze1226@gmail.com',
  emailLabel: 'temotavdgiridze1226@gmail.com',
  photography: PHOTOGRAPHER_PORTFOLIO_URL,
}

export const aboutHighlights = {
  ka: ['Full-Stack', 'ბათუმიდან', 'React', 'NestJS', 'Cyber Academy', 'Skillwill'],
  en: ['full-stack developer', '5 years', 'Batumi', 'React', 'NestJS', 'Cyber Academy', 'Skillwill'],
}
