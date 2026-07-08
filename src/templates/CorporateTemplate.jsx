import { getHeadline, getSummary } from './shared'

/** ATS-friendly: simple structure, no graphics-heavy layout */
export function CorporateTemplate({ resume }) {
  const p = resume.personal || {}

  return (
    <div className="bg-white text-black p-12 min-h-[297mm] font-serif text-[11pt]">
      <h1 className="text-2xl font-bold text-center uppercase tracking-wide">
        {p.fullName || 'FULL NAME'}
      </h1>
      <p className="text-center text-sm mt-1">
        {[p.email, p.phone, p.address, p.linkedin].filter(Boolean).join(' | ')}
      </p>
      <p className="text-center font-semibold mt-2">{getHeadline(resume)}</p>

      {getSummary(resume) && (
        <>
          <h2 className="text-sm font-bold uppercase mt-8 mb-2 border-b border-black pb-1">
            Summary
          </h2>
          <p>{getSummary(resume)}</p>
        </>
      )}

      {resume.experience?.length > 0 && (
        <>
          <h2 className="text-sm font-bold uppercase mt-6 mb-2 border-b border-black pb-1">
            Professional Experience
          </h2>
          {resume.experience.map((e, i) => (
            <div key={i} className="mb-4">
              <p className="font-bold">
                {e.title}, {e.company} — {e.duration}
              </p>
              <p className="whitespace-pre-line mt-1">{e.responsibilities}</p>
            </div>
          ))}
        </>
      )}

      {resume.education?.length > 0 && (
        <>
          <h2 className="text-sm font-bold uppercase mt-6 mb-2 border-b border-black pb-1">
            Education
          </h2>
          {resume.education.map((e, i) => (
            <p key={i} className="mb-2">
              <strong>{e.school}</strong>, {e.degree}, {e.years}
              {e.marks ? ` — ${e.marks}` : ''}
            </p>
          ))}
        </>
      )}

      {(resume.skills?.technical?.length > 0) && (
        <>
          <h2 className="text-sm font-bold uppercase mt-6 mb-2 border-b border-black pb-1">
            Technical Skills
          </h2>
          <p>{[...(resume.skills.technical || []), ...(resume.skills.soft || [])].join(', ')}</p>
        </>
      )}

      {resume.achievements?.length > 0 && (
        <>
          <h2 className="text-sm font-bold uppercase mt-6 mb-2 border-b border-black pb-1">
            Honors & Awards
          </h2>
          <ul className="list-disc ml-6">
            {resume.achievements.map((a, i) => (
              <li key={i}>
                {a.title}: {a.description}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
