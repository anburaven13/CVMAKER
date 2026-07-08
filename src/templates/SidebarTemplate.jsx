import { getHeadline, getSummary } from './shared'

export function SidebarTemplate({ resume }) {
  const p = resume.personal || {}
  const primary = resume.settings?.primaryColor || '#0369a1'

  return (
    <div className="flex min-h-[297mm] bg-white text-slate-800 text-[10pt]">
      <aside
        className="w-[35%] p-6 text-white shrink-0"
        style={{ backgroundColor: primary }}
      >
        {p.photoUrl && (
          <img src={p.photoUrl} alt="" className="w-full aspect-square object-cover rounded-lg mb-4" />
        )}
        <h1 className="text-xl font-bold leading-tight">{p.fullName || 'Name'}</h1>
        <p className="text-sm opacity-90 mt-2">{getHeadline(resume)}</p>

        <div className="mt-6 space-y-4 text-sm">
          {p.email && (
            <div>
              <p className="text-xs uppercase opacity-70">Email</p>
              <p>{p.email}</p>
            </div>
          )}
          {p.phone && (
            <div>
              <p className="text-xs uppercase opacity-70">Phone</p>
              <p>{p.phone}</p>
            </div>
          )}
          {p.linkedin && (
            <div>
              <p className="text-xs uppercase opacity-70">LinkedIn</p>
              <p className="break-all">{p.linkedin}</p>
            </div>
          )}
        </div>

        {resume.skills?.technical?.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xs font-bold uppercase mb-2">Skills</h2>
            <ul className="space-y-1 text-sm">
              {resume.skills.technical.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>
        )}

        {resume.skills?.languages?.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xs font-bold uppercase mb-2">Languages</h2>
            <ul className="text-sm space-y-1">
              {resume.skills.languages.map((l) => (
                <li key={l}>• {l}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <main className="flex-1 p-8">
        {getSummary(resume) && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase text-slate-500 mb-2">About</h2>
            <p>{getSummary(resume)}</p>
          </section>
        )}

        {resume.experience?.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase mb-3" style={{ color: primary }}>
              Experience
            </h2>
            {resume.experience.map((e, i) => (
              <div key={i} className="mb-4">
                <p className="font-bold">{e.title}</p>
                <p className="text-sm text-slate-500">
                  {e.company} | {e.duration}
                </p>
                <p className="mt-1 whitespace-pre-line">{e.responsibilities}</p>
              </div>
            ))}
          </section>
        )}

        {resume.education?.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase mb-3" style={{ color: primary }}>
              Education
            </h2>
            {resume.education.map((e, i) => (
              <div key={i} className="mb-2">
                <p className="font-semibold">{e.school}</p>
                <p className="text-sm text-slate-600">
                  {e.degree} — {e.years}
                </p>
              </div>
            ))}
          </section>
        )}

        {resume.projects?.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase mb-3" style={{ color: primary }}>
              Projects
            </h2>
            {resume.projects.map((pr, i) => (
              <div key={i} className="mb-3">
                <p className="font-semibold">{pr.title}</p>
                <p className="text-sm">{pr.description}</p>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  )
}
