// API key is now securely handled by Vercel Serverless Function (/api/chat)
export const isAIConfigured = true;

async function chatCompletion(systemPrompt, userPrompt, jsonMode = false) {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          { role: 'system', content: jsonMode ? systemPrompt + '\n\nIMPORTANT: You must return ONLY raw valid JSON. Do not use markdown blocks like ```json or add any conversational text.' : systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        jsonMode: jsonMode
      }),
    })

    if (!res.ok) {
      // Fallback to mock response if backend fails (e.g., local dev without vercel cli)
      return mockAIResponse(systemPrompt, userPrompt)
    }

    const data = await res.json()
    let content = data.choices?.[0]?.message?.content || ''
    if (jsonMode) {
      content = content.replace(/^```json\n?/g, '').replace(/```$/gm, '').trim()
    }
    return content
  } catch (err) {
    console.error(err)
    return mockAIResponse(systemPrompt, userPrompt)
  }
}

function mockAIResponse(systemPrompt, userPrompt) {
  if (systemPrompt.includes('dream career') || systemPrompt.includes('roadmap')) {
    return JSON.stringify({
      futureResume: {
        headline: 'Senior Software Engineer — Aspiring Tech Leader',
        summary:
          'Vision-driven engineer targeting FAANG-level impact. Combines full-stack expertise with AI/ML fluency and proven leadership in scalable systems.',
        idealSkills: ['System Design', 'Kubernetes', 'Python', 'TensorFlow', 'Leadership'],
        certifications: ['AWS Solutions Architect', 'Google Professional ML Engineer'],
        suggestedProjects: [
          'Distributed ML inference platform',
          'Open-source developer productivity CLI',
        ],
        learningTimeline: [
          { month: '1-2', focus: 'Advanced algorithms & system design' },
          { month: '3-4', focus: 'Cloud architecture & DevOps' },
          { month: '5-6', focus: 'Leadership & open-source contributions' },
        ],
        improvementAdvice: [
          'Contribute to 2 high-star open-source repos',
          'Publish technical blog posts monthly',
          'Complete 1 system design mock interview weekly',
        ],
      },
      roadmap: [
        { phase: 'Foundation', tasks: ['Master DSA', 'Build portfolio site'] },
        { phase: 'Growth', tasks: ['Internships', 'Certifications'] },
        { phase: 'Launch', tasks: ['Apply to target companies', 'Network'] },
      ],
      skillGaps: ['System design at scale', 'Production ML pipelines'],
      projectSuggestions: ['Real-time analytics dashboard', 'AI resume parser API'],
    })
  }

  if (systemPrompt.includes('enhance') || systemPrompt.includes('grammar')) {
    return JSON.stringify({
      enhanced: userPrompt
        .split('\n')
        .map((line) =>
          line
            ? `• Spearheaded ${line.replace(/^[•\-]\s*/, '')} — delivering measurable impact.`
            : ''
        )
        .filter(Boolean)
        .join('\n'),
    })
  }

  if (systemPrompt.includes('bio')) {
    return 'Results-oriented professional with a passion for innovation and cross-functional collaboration. Proven track record of delivering high-impact solutions in fast-paced environments.'
  }

  return 'AI response (configure VITE_GROQ_API_KEY in .env to enable live generation)'
}

/** Enhance resume text with professional tone */
export async function enhanceResumeText(text, section = 'general') {
  const system = `You are an expert resume writer. Improve grammar, use strong action verbs, and keep ATS-friendly professional tone. Return JSON: { "enhanced": "improved text" }`
  const user = `Section: ${section}\n\nText to enhance:\n${text}`
  const raw = await chatCompletion(system, user, true)
  try {
    return JSON.parse(raw).enhanced || raw
  } catch {
    return raw
  }
}

/** Generate professional bio / summary */
export async function generateBio(resume) {
  const system = `Write a compelling 3-sentence professional summary for a resume. Be specific, confident, no clichés. Return plain text only.`
  const user = JSON.stringify({
    name: resume.personal?.fullName,
    skills: resume.skills?.technical,
    experience: resume.experience,
    education: resume.education,
    goals: resume.dreamCareer,
  })
  return chatCompletion(system, user, false)
}

/** Dream career + roadmap generation */
export async function generateDreamCareer(resume) {
  const system = `You are a career strategist AI. Given user profile and dream goals, generate a futuristic career plan. Return valid JSON only with keys: futureResume (headline, summary, idealSkills[], certifications[], suggestedProjects[], learningTimeline[{month,focus}], improvementAdvice[]), roadmap[{phase,tasks[]}], skillGaps[], projectSuggestions[]`
  const user = `User profile and dream career goals:\n${JSON.stringify({
    personal: resume.personal,
    skills: resume.skills,
    education: resume.education,
    experience: resume.experience,
    dreamCareer: resume.dreamCareer,
  })}`
  const raw = await chatCompletion(system, user, true)
  try {
    return JSON.parse(raw)
  } catch {
    return JSON.parse(mockAIResponse(system, user))
  }
}

/** Career advisor — skill gap + suggestions */
export async function analyzeCareer(resume) {
  const system = `Analyze career fit and return JSON: { "skillGaps": [], "suggestions": [], "score": number, "timeline": [{year, milestone}] }`
  const user = JSON.stringify(resume)
  const raw = await chatCompletion(system, user, true)
  try {
    return JSON.parse(raw)
  } catch {
    return {
      skillGaps: ['Cloud platforms', 'Leadership experience'],
      suggestions: ['Add quantified achievements', 'Complete AWS certification'],
      score: 78,
      timeline: [
        { year: '2026', milestone: 'Senior role readiness' },
        { year: '2027', milestone: 'Target dream company application' },
      ],
    }
  }
}

/** Project suggestions from interests + goals */
export async function suggestProjects(resume) {
  const system = `Suggest 5 portfolio project ideas. Return JSON: { "projects": [{ "title", "description", "technologies", "impact" }] }`
  const user = JSON.stringify({
    skills: resume.skills,
    dreamCareer: resume.dreamCareer,
    interests: resume.personal?.bio,
  })
  const raw = await chatCompletion(system, user, true)
  try {
    return JSON.parse(raw).projects || []
  } catch {
    return [
      {
        title: 'AI Career Coach API',
        description: 'REST API that generates personalized career roadmaps',
        technologies: 'Python, FastAPI, OpenAI',
        impact: 'Demonstrates ML + backend skills',
      },
    ]
  }
}

/** Career Advisor Chatbot */
/** Career Advisor Chatbot */
export async function chatWithCareerAdvisor(history, newMessage, resumeContext) {
  const system = `You are a highly intelligent Career Advisor for an AI Resume Builder platform. 
Your goal is to answer the user's questions about their career, resume improvement, interview prep, and industry trends.
Be concise, practical, and highly professional. Do not invent details if you don't know them.
Here is the user's current resume context:
${JSON.stringify({
  personal: resumeContext?.personal || {},
  skills: resumeContext?.skills || {},
  experience: resumeContext?.experience || [],
  education: resumeContext?.education || [],
})}
`
  
  // Format history for backend
  const messages = [
    { role: 'system', content: system },
    ...history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.content
    })),
    { role: 'user', content: newMessage }
  ]

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: messages,
      }),
    })

    if (!res.ok) {
      throw new Error('AI chat request failed')
    }

    const data = await res.json()
    return data.choices?.[0]?.message?.content || 'I could not process your request.'
  } catch (err) {
    console.error(err)
    return "I am a mock career advisor. Please ensure your backend is running or configured correctly."
  }
}
