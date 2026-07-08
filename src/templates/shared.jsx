/** Shared resume section helpers */

export function getSummary(resume) {
  if (resume.settings?.isDreamMode && resume.aiEnhanced?.dreamResume?.summary) {
    return resume.aiEnhanced.dreamResume.summary
  }
  return (
    resume.aiEnhanced?.professionalSummary ||
    resume.personal?.bio ||
    ''
  )
}

export function getHeadline(resume) {
  if (resume.settings?.isDreamMode && resume.aiEnhanced?.dreamResume?.headline) {
    return resume.aiEnhanced.dreamResume.headline
  }
  const exp = resume.experience?.[0]
  if (exp?.title) return exp.title
  return resume.education?.[0]?.degree
    ? `${resume.education[0].degree} Graduate`
    : 'Professional'
}

export function Section({ title, children, className = '' }) {
  if (!children) return null
  return (
    <section className={`mb-5 ${className}`}>
      {title && (
        <h2 className="text-xs font-bold uppercase tracking-widest mb-2 opacity-70">{title}</h2>
      )}
      {children}
    </section>
  )
}
