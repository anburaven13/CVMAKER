export const STORAGE_KEYS = {
  RESUME_DRAFT: 'futurecv_resume_draft',
  THEME: 'futurecv_theme',
  SETTINGS: 'futurecv_settings',
}

export const BUILDER_STEPS = [
  { id: 1, title: 'Personal', icon: 'User' },
  { id: 2, title: 'Education', icon: 'GraduationCap' },
  { id: 3, title: 'Skills', icon: 'Sparkles' },
  { id: 4, title: 'Projects', icon: 'FolderKanban' },
  { id: 5, title: 'Experience', icon: 'Briefcase' },
  { id: 6, title: 'Achievements', icon: 'Trophy' },
  { id: 7, title: 'Dream Career', icon: 'Rocket' },
]

export const TEMPLATE_IDS = {
  MINIMAL: 'minimal',
  FUTURISTIC: 'futuristic',
  SIDEBAR: 'sidebar',
  CREATIVE: 'creative',
  CORPORATE: 'corporate',
  PROFESSIONAL: 'professional',
  DARK: 'dark',
  BANKING: 'banking',
  AXIS: 'axis',
}

export const FONT_OPTIONS = [
  { id: 'inter', label: 'Inter', family: 'Inter, sans-serif' },
  { id: 'space', label: 'Space Grotesk', family: '"Space Grotesk", sans-serif' },
  { id: 'georgia', label: 'Georgia', family: 'Georgia, serif' },
  { id: 'mono', label: 'JetBrains Mono', family: '"JetBrains Mono", monospace' },
]

export const COLOR_PRESETS = [
  { id: 'cyan', primary: '#06b6d4', accent: '#8b5cf6' },
  { id: 'emerald', primary: '#10b981', accent: '#3b82f6' },
  { id: 'rose', primary: '#f43f5e', accent: '#f97316' },
  { id: 'indigo', primary: '#6366f1', accent: '#ec4899' },
  { id: 'amber', primary: '#f59e0b', accent: '#ef4444' },
]

export const DEFAULT_RESUME = {
  personal: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    portfolio: '',
    bio: '',
    photoUrl: '',
  },
  education: [],
  skills: {
    technical: [],
    soft: [],
    languages: [],
    certifications: [],
  },
  projects: [],
  experience: [],
  achievements: [],
  dreamCareer: {
    dreamCompany: '',
    dreamCollege: '',
    dreamRole: '',
    targetSalary: '',
    futureGoals: '',
  },
  aiEnhanced: {
    professionalSummary: '',
    dreamResume: null,
    roadmap: null,
    skillGaps: [],
    suggestions: [],
  },
  settings: {
    templateId: 'minimal',
    primaryColor: '#06b6d4',
    accentColor: '#8b5cf6',
    fontId: 'inter',
    sectionOrder: ['summary', 'education', 'skills', 'experience', 'projects', 'achievements'],
    isDreamMode: false,
  },
  meta: {
    title: 'My Resume',
    updatedAt: null,
    score: 0,
  },
}

export const DEMO_STATS = [
  { label: 'Resumes Created', value: 12847, suffix: '+' },
  { label: 'Dream Careers Mapped', value: 8932, suffix: '+' },
  { label: 'AI Enhancements', value: 45621, suffix: '+' },
  { label: 'Success Rate', value: 94, suffix: '%' },
]

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer @ Google',
    text: 'FutureCV AI transformed my student resume into a Google-ready portfolio. The dream career roadmap was spot-on.',
    avatar: 'PS',
  },
  {
    name: 'Marcus Chen',
    role: 'Product Designer @ Figma',
    text: 'The futuristic templates and AI bio writer saved me hours. Landed 3 interviews in two weeks.',
    avatar: 'MC',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Data Scientist @ Meta',
    text: 'Skill gap analysis helped me prioritize certifications. My resume score went from 62 to 91.',
    avatar: 'ER',
  },
]
