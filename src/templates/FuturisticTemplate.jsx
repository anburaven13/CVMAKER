import { getHeadline, getSummary, Section } from './shared'

export function FuturisticTemplate({ resume }) {
  const p = resume.personal || {}
  const primary = resume.settings?.primaryColor || '#22d3ee'
  const accent = resume.settings?.accentColor || '#a855f7'

  return (
    <div
      className="min-h-[297mm] p-8 text-slate-100"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
      }}
    >
      <div
        className="rounded-2xl p-8 border"
        style={{ borderColor: `${primary}40`, boxShadow: `0 0 60px ${primary}20` }}
      >
        <header className="flex gap-6 items-center mb-8">
          {p.photoUrl && (
            <img
              src={p.photoUrl}
              alt=""
              className="w-28 h-28 rounded-2xl object-cover"
              style={{ boxShadow: `0 0 30px ${primary}60` }}
            />
          )}
          <div>
            <h1
              className="text-4xl font-bold font-display"
              style={{
                background: `linear-gradient(90deg, ${primary}, ${accent})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {p.fullName || 'FUTURE YOU'}
            </h1>
            <p className="text-lg mt-1" style={{ color: primary }}>
              {getHeadline(resume)}
            </p>
            <p className="text-sm text-slate-400 mt-2">
              {[p.email, p.phone, p.github].filter(Boolean).join(' • ')}
            </p>
          </div>
        </header>

        {getSummary(resume) && (
          <Section title="◆ Neural Profile">
            <p className="text-slate-300 leading-relaxed">{getSummary(resume)}</p>
          </Section>
        )}

        {resume.skills?.technical?.length > 0 && (
          <Section title="◆ Tech Stack">
            <div className="flex flex-wrap gap-2">
              {resume.skills.technical.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-lg text-sm font-mono"
                  style={{ background: `${primary}25`, color: primary, border: `1px solid ${primary}50` }}
                >
                  {s}
                </span>
              ))}
            </div>
          </Section>
        )}

        {resume.education?.map((e, i) => (
          <div key={i} className="mb-4 pl-4 border-l-2" style={{ borderColor: accent }}>
            <p className="font-bold">{e.school}</p>
            <p className="text-slate-400 text-sm">
              {e.degree} • {e.years}
            </p>
          </div>
        ))}

        {resume.projects?.slice(0, 4).map((pr, i) => (
          <div key={i} className="mb-3">
            <p className="font-semibold" style={{ color: primary }}>
              {pr.title}
            </p>
            <p className="text-sm text-slate-400">{pr.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
