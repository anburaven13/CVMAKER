import { getHeadline, getSummary, Section } from './shared'

export function DarkTemplate({ resume }) {
  const p = resume.personal || {}
  const summary = getSummary(resume)

  return (
    <div className="bg-slate-900 text-slate-300 p-10 min-h-[297mm] text-[11pt] leading-relaxed">
      <header className="border-b border-slate-700 pb-6 mb-8 flex flex-col md:flex-row gap-6 items-center md:items-start">
        {p.photoUrl && (
          <img
            src={p.photoUrl}
            alt={p.fullName}
            className="w-28 h-28 rounded-xl object-cover border-2 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
          />
        )}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-black text-white tracking-tight">{p.fullName || 'Your Name'}</h1>
          <p className="text-cyan-400 mt-1 font-mono text-lg">{getHeadline(resume)}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 mt-4 text-sm font-mono text-slate-400">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>{p.phone}</span>}
            {p.address && <span>{p.address}</span>}
            {p.linkedin && <span>{p.linkedin}</span>}
            {p.github && <span>{p.github}</span>}
          </div>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {summary && (
            <div>
              <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-500"></span> Profile
              </h2>
              <p className="text-slate-300 leading-relaxed">{summary}</p>
            </div>
          )}

          {resume.experience?.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span> Experience
              </h2>
              <div className="space-y-6">
                {resume.experience.map((e, i) => (
                  <div key={i} className="relative pl-4 border-l border-slate-700">
                    <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-slate-600"></div>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-white text-lg block">{e.title || e.company}</span>
                        <span className="text-cyan-400 font-mono text-sm">{e.company}</span>
                      </div>
                      <span className="text-slate-500 text-sm font-mono">{e.duration}</span>
                    </div>
                    <p className="mt-3 text-slate-300 whitespace-pre-line">{e.responsibilities}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resume.projects?.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Projects
              </h2>
              <div className="grid gap-4">
                {resume.projects.map((pr, i) => (
                  <div key={i} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                    <p className="font-bold text-white">{pr.title}</p>
                    <p className="text-slate-300 text-sm mt-1 mb-2">{pr.description}</p>
                    {pr.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {pr.technologies.split(',').map(t => (
                          <span key={t} className="text-xs font-mono text-cyan-300 bg-cyan-900/30 px-2 py-1 rounded">{t.trim()}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-8">
          {(resume.skills?.technical?.length > 0 || resume.skills?.soft?.length > 0) && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-500"></span> Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {[...(resume.skills.technical || []), ...(resume.skills.soft || [])].map((s) => (
                  <span key={s} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-sm text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {resume.education?.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-500"></span> Education
              </h2>
              <div className="space-y-4">
                {resume.education.map((e, i) => (
                  <div key={i}>
                    <p className="font-bold text-white">{e.school}</p>
                    <p className="text-slate-400 text-sm">{e.degree}</p>
                    <p className="text-slate-500 font-mono text-xs mt-1">{e.years}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
