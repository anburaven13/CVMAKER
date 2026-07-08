import { getHeadline, getSummary, Section } from './shared'

export function MinimalTemplate({ resume }) {
  const p = resume.personal || {}
  const summary = getSummary(resume)

  return (
    <div className="bg-white text-slate-800 p-10 min-h-[297mm] text-[11pt] leading-relaxed">
      <header className="border-b-2 border-slate-200 pb-6 mb-6 flex gap-6 items-start">
        {p.photoUrl && (
          <img
            src={p.photoUrl}
            alt={p.fullName}
            className="w-24 h-24 rounded-full object-cover border-2 border-slate-100"
          />
        )}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{p.fullName || 'Your Name'}</h1>
          <p className="text-slate-500 mt-1 font-medium">{getHeadline(resume)}</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3 text-sm text-slate-600">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>• {p.phone}</span>}
            {p.address && <span>• {p.address}</span>}
            {p.linkedin && <span>• {p.linkedin}</span>}
            {p.github && <span>• {p.github}</span>}
          </div>
        </div>
      </header>

      {summary && (
        <Section title="Professional Summary">
          <p className="text-slate-700">{summary}</p>
        </Section>
      )}

      {(resume.skills?.technical?.length > 0 || resume.skills?.soft?.length > 0) && (
        <Section title="Skills">
          <div className="flex flex-wrap gap-2">
            {[...(resume.skills.technical || []), ...(resume.skills.soft || [])].map((s) => (
              <span key={s} className="px-2 py-0.5 bg-slate-100 rounded text-sm">
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}

      {resume.education?.length > 0 && (
        <Section title="Education">
          {resume.education.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between font-semibold">
                <span>{e.school}</span>
                <span className="text-slate-500 text-sm">{e.years}</span>
              </div>
              <p className="text-slate-600">
                {e.degree} {e.marks && `• ${e.marks}`}
              </p>
              {e.achievements && <p className="text-sm text-slate-500 mt-1">{e.achievements}</p>}
            </div>
          ))}
        </Section>
      )}

      {resume.experience?.length > 0 && (
        <Section title="Experience">
          {resume.experience.map((e, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between">
                <span className="font-semibold">{e.title || e.company}</span>
                <span className="text-slate-500 text-sm">{e.duration}</span>
              </div>
              <p className="text-slate-600 text-sm">{e.company}</p>
              <p className="mt-1 text-slate-700 whitespace-pre-line">{e.responsibilities}</p>
            </div>
          ))}
        </Section>
      )}

      {resume.projects?.length > 0 && (
        <Section title="Projects">
          {resume.projects.map((pr, i) => (
            <div key={i} className="mb-3">
              <p className="font-semibold">{pr.title}</p>
              <p className="text-slate-600 text-sm">{pr.description}</p>
              {pr.technologies && (
                <p className="text-xs text-slate-500 mt-1">Tech: {pr.technologies}</p>
              )}
            </div>
          ))}
        </Section>
      )}

      {resume.achievements?.length > 0 && (
        <Section title="Achievements">
          <ul className="list-disc list-inside space-y-1 text-slate-700">
            {resume.achievements.map((a, i) => (
              <li key={i}>
                <strong>{a.title}</strong>
                {a.description && ` — ${a.description}`}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  )
}
