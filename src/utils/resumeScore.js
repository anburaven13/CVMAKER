/** Calculate resume completeness score (0–100) */
export function calculateResumeScore(resume) {
  let score = 0
  const weights = {
    personal: 25,
    education: 15,
    skills: 15,
    projects: 15,
    experience: 15,
    achievements: 10,
    dreamCareer: 5,
  }

  const p = resume.personal || {}
  if (p.fullName) score += 5
  if (p.email) score += 4
  if (p.phone) score += 3
  if (p.bio) score += 5
  if (p.photoUrl) score += 4
  if (p.linkedin || p.github) score += 4

  if ((resume.education || []).length > 0) score += weights.education
  const sk = resume.skills || {}
  if ((sk.technical || []).length >= 3) score += 8
  if ((sk.soft || []).length >= 2) score += 4
  if ((sk.certifications || []).length > 0) score += 3

  if ((resume.projects || []).length > 0) score += weights.projects
  if ((resume.experience || []).length > 0) score += weights.experience
  if ((resume.achievements || []).length > 0) score += weights.achievements

  const d = resume.dreamCareer || {}
  if (d.dreamRole && d.dreamCompany) score += weights.dreamCareer

  if (resume.aiEnhanced?.professionalSummary) score += 5

  return Math.min(100, Math.round(score))
}

export function getProfileCompletion(resume) {
  const fields = [
    resume.personal?.fullName,
    resume.personal?.email,
    resume.personal?.bio,
    resume.personal?.photoUrl,
    (resume.education || []).length > 0,
    (resume.skills?.technical || []).length > 0,
    (resume.projects || []).length > 0,
    (resume.experience || []).length > 0,
  ]
  const done = fields.filter(Boolean).length
  return Math.round((done / fields.length) * 100)
}
