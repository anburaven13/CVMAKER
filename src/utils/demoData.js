/** Sample resume for first-time users */
export const DEMO_RESUME_SEED = {
  personal: {
    fullName: 'Alex Rivera',
    email: 'alex.rivera@email.com',
    phone: '+1 (415) 555-0142',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexrivera',
    github: 'github.com/alexrivera',
    portfolio: 'https://alexrivera.dev',
    bio: 'Full-stack engineer passionate about AI products and scalable systems. Building the future one commit at a time.',
    photoUrl: '',
  },
  education: [
    {
      school: 'Stanford University',
      degree: 'B.S. Computer Science',
      marks: '3.92 GPA',
      years: '2022 – 2026',
      achievements: "Dean's List, ACM Chapter President",
    },
  ],
  skills: {
    technical: ['React', 'TypeScript', 'Python', 'Node.js', 'PostgreSQL', 'AWS'],
    soft: ['Leadership', 'Public Speaking', 'Agile'],
    languages: ['English', 'Spanish'],
    certifications: ['AWS Cloud Practitioner'],
  },
  projects: [
    {
      title: 'NeuralCV Platform',
      description: 'AI resume builder with real-time preview and PDF export serving 2k+ users.',
      technologies: 'React, Vite, OpenRouter, Supabase',
      github: 'github.com/alexrivera/neuralcv',
      demo: 'https://neuralcv.demo',
      imageUrl: '',
    },
  ],
  experience: [
    {
      title: 'Software Engineering Intern',
      company: 'TechFlow Inc.',
      type: 'internship',
      duration: 'Jun 2024 – Aug 2024',
      responsibilities:
        'Built REST APIs handling 50k daily requests\nOptimized PostgreSQL queries reducing latency by 40%\nCollaborated with design on React dashboard components',
    },
  ],
  achievements: [
    { title: 'HackMIT 2024 — 2nd Place', type: 'hackathon', description: 'AI career coaching hack' },
    { title: 'Google Code-in Mentor', type: 'extracurricular', description: 'Mentored 12 open-source contributors' },
  ],
  dreamCareer: {
    dreamCompany: 'Google',
    dreamCollege: 'Stanford',
    dreamRole: 'Staff Software Engineer',
    targetSalary: '$220,000+',
    futureGoals: 'Lead AI infrastructure, publish research, mentor engineers globally.',
  },
}
