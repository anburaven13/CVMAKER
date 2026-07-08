import { getHeadline, getSummary } from './shared'

export function CreativeTemplate({ resume }) {
  const p = resume.personal || {}
  const accent = resume.settings?.accentColor || '#ec4899'

  return (
    <div className="min-h-[297mm] bg-amber-50 text-slate-900 p-0 overflow-hidden">
      <div className="h-32 relative" style={{ background: `linear-gradient(120deg, ${accent}, #f59e0b)` }}>
        {p.photoUrl && (
          <img
            src={p.photoUrl}
            alt=""
            className="absolute -bottom-12 left-10 w-28 h-28 rounded-2xl object-cover border-4 border-amber-50 shadow-xl"
          />
        )}
      </div>
      <div className="pt-16 px-10 pb-10">
        <h1 className="text-4xl font-display font-bold">{p.fullName || 'Creative Pro'}</h1>
        <p className="text-lg text-slate-600 mt-1">{getHeadline(resume)}</p>

        {getSummary(resume) && (
          <p className="mt-6 text-slate-700 max-w-2xl italic border-l-4 pl-4" style={{ borderColor: accent }}>
            {getSummary(resume)}
          </p>
        )}

        <div className="grid grid-cols-2 gap-8 mt-10">
          <div>
            <h2 className="font-display text-xl font-bold mb-4" style={{ color: accent }}>
              Work
            </h2>
            {resume.experience?.map((e, i) => (
              <div key={i} className="mb-4">
                <p className="font-bold">{e.title}</p>
                <p className="text-sm text-slate-500">{e.company}</p>
              </div>
            ))}
            {resume.projects?.map((pr, i) => (
              <div key={i} className="mb-3">
                <p className="font-bold">{pr.title}</p>
                <p className="text-sm">{pr.description}</p>
              </div>
            ))}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold mb-4" style={{ color: accent }}>
              Education & Skills
            </h2>
            {resume.education?.map((e, i) => (
              <p key={i} className="mb-2">
                <strong>{e.school}</strong> — {e.degree}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 mt-4">
              {(resume.skills?.technical || []).map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: accent }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
