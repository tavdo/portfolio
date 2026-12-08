export interface Project {
  id: string
  title: { ka: string; en: string }
  description: { ka: string; en: string }
  tech: string[]
  color: string
  image: string
  demoUrl: string
  githubUrl?: string
}

export const PHOTOGRAPHER_PORTFOLIO_URL = 'https://eyesonbatumi.ge'

export const projects: Project[] = [
  {
    id: 'flab',
    image: '/projects/flab.webp',
    title: { ka: 'Frontend Lab Georgia', en: 'Frontend Lab Georgia' },
    description: {
      ka: 'ქართული Frontend სასწავლო პლატფორმა — HTML, CSS, JavaScript და React 9-თვიანი პროგრამით, XP-ით და ღრუბლოვანი პროგრესით',
      en: 'Georgian frontend learning platform — HTML, CSS, JavaScript and React in a 9-month program with XP and cloud-synced progress',
    },
    tech: ['React', 'Vite', 'Supabase'],
    color: '#6366f1',
    demoUrl: 'https://flab.vercel.app/',
    githubUrl: 'https://github.com/tavdo/frontend-lab-georgia',
  },
  {
    id: 'dediko',
    image: '/projects/dediko.webp',
    title: { ka: 'Dediko', en: 'Dediko' },
    description: {
      ka: 'პლატფორმა ორსულობისა და ადრეული დედობისთვის — შეხსენებები, ვიდეოები, ჩანაწერები და Web Push შეტყობინებები',
      en: 'Pregnancy and early-motherhood companion with reminders, videos, notes, and web push notifications',
    },
    tech: ['JavaScript', 'Neon', 'Vercel'],
    color: '#ec4899',
    demoUrl: 'https://dediko.vercel.app/',
    githubUrl: 'https://github.com/tavdo/dediko',
  },
  {
    id: 'eyes-on-batumi',
    image: '/projects/eyes-on-batumi.webp',
    title: { ka: 'eyes.on.batumi', en: 'eyes.on.batumi' },
    description: {
      ka: 'ფოტოგრაფის პორტფოლიო და კერძო ფოტო-მიწოდების საიტი — ქუჩის პორტრეტები ბათუმში, ჯავშანი, გალერეა და Telegram ბოტი',
      en: 'Photographer portfolio and private photo-delivery site for street portraits in Batumi — bookings, gallery, and Telegram bot',
    },
    tech: ['Next.js', 'TypeScript', 'Turso', 'Telegram'],
    color: '#c45c26',
    demoUrl: PHOTOGRAPHER_PORTFOLIO_URL,
    githubUrl: 'https://github.com/tavdo/EYES_ON_BATUMI',
  },
  {
    id: 'crm-solution',
    image: '/projects/crm-solution.webp',
    title: { ka: 'CRM Solution', en: 'CRM Solution' },
    description: {
      ka: 'ქართულ-ინგლისური CRM — ლიდები, გარიგებები, ინვოისები, ამოცანები და სამშენებლო პროექტების სამუშაო პროცესები',
      en: 'Georgian/English CRM workspace with leads, deals, invoices, tasks, and construction project workflows',
    },
    tech: ['Next.js', 'TypeScript', 'Prisma'],
    color: '#1d4ed8',
    demoUrl: 'https://crm-solution-two.vercel.app/',
    githubUrl: 'https://github.com/tavdo/CRM-SOLUTION',
  },
  {
    id: 'digit',
    image: '/projects/digit.webp',
    title: { ka: 'DIGIT', en: 'DIGIT' },
    description: {
      ka: 'IT სერვისების პლატფორმა — სპეციალისტების გამოძახება და დისპეტჩერიზაცია ისე მარტივად, როგორც ტაქსის გამოძახება',
      en: 'IT services marketplace — request specialists and dispatch jobs as easily as calling a taxi',
    },
    tech: ['React', 'Vite', 'Prisma'],
    color: '#dc2626',
    demoUrl: 'https://digit-temo.vercel.app/',
    githubUrl: 'https://github.com/tavdo/DIGIT',
  },
  {
    id: 'filmhub',
    image: '/projects/filmhub.webp',
    title: { ka: 'FILMHUB', en: 'FILMHUB' },
    description: {
      ka: 'საწევრო საიტი ფილმების კომედიური ქართული გახმოვანებით — პრემიუმი, Stripe და Mux პლეერი',
      en: 'Subscription site for films with comedic Georgian dubbing — premium access, Stripe, and Mux player',
    },
    tech: ['Next.js', 'Stripe', 'Mux'],
    color: '#f59e0b',
    demoUrl: 'https://filmhub.vercel.app/',
    githubUrl: 'https://github.com/tavdo/FILMHUB',
  },
  {
    id: 'lost-in-batumi',
    image: '/projects/lost-in-batumi.webp',
    title: { ka: 'Lost In Batumi', en: 'Lost In Batumi' },
    description: {
      ka: 'რეალური ქალაქის hide-and-seek — შექმენი ოთახი, დანიშნე საზღვარი ბათუმის ქუჩებზე და დაასკანერე დამმალველის კოდი',
      en: 'Real-city hide-and-seek in Batumi — create a room, draw a street boundary, and scan the hider code',
    },
    tech: ['React', 'TypeScript', 'Maps'],
    color: '#eab308',
    demoUrl: 'https://chs-web.onrender.com/',
  },
  {
    id: 'threed-cinema',
    image: '/projects/threed-cinema.webp',
    title: { ka: '3D Cinema', en: '3D Cinema' },
    description: {
      ka: 'პირადი 3D კინოთეატრი მეგობრებთან — სინქრონული ყურება, ჩატი და ადგილის არჩევა ვირტუალურ დარბაზში',
      en: 'Private 3D cinema for friends — synced playback, side chat, and seats in a virtual hall',
    },
    tech: ['React', 'Three.js', 'Vite'],
    color: '#f4a27e',
    demoUrl: 'https://threed-cinema.onrender.com/',
  },
  {
    id: 'spark-chat',
    image: '/projects/spark-chat.webp',
    title: { ka: 'Spark', en: 'Spark' },
    description: {
      ka: 'ვერიფიცირებული შემთხვევითი ჩატი — სელფი, 1:1 ტექსტი, ფოტო, ხმა და GIF, skip ნებისმიერ დროს',
      en: 'Verified random chat — send a selfie, then 1:1 text, photos, voice, and GIFs. Skip anytime',
    },
    tech: ['Next.js', 'Socket.io', 'Prisma'],
    color: '#a855f7',
    demoUrl: 'https://sparkkchat.vercel.app/',
    githubUrl: 'https://github.com/tavdo/spark-chat',
  },
]

export const coreSkills = [
  { name: 'React / React 18', level: 95 },
  { name: 'TypeScript', level: 85 },
  { name: 'Node.js / NestJS', level: 80 },
  { name: 'Next.js 14', level: 80 },
  { name: 'Tailwind CSS', level: 95 },
  { name: 'PostgreSQL / Supabase', level: 75 },
  { name: 'Docker / VPS Deploy', level: 70 },
]

export const techBadges = [
  'Vite', 'Redux Toolkit', 'React Router', 'Framer Motion',
  'Prisma', 'JWT Auth', 'Git', 'Figma', 'Three.js', 'Socket.IO', 'Stripe', 'Redis',
]
