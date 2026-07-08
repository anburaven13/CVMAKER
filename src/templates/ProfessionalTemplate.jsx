import { getHeadline, getSummary, Section } from './shared'

export function ProfessionalTemplate({ resume }) {
  const p = resume.personal || {}
  const summary = getSummary(resume)

  return (
    <div className="bg-white text-slate-800 p-10 min-h-[297mm] text-[11pt] font-serif leading-relaxed">
      <header className="text-center border-b-[3px] border-slate-800 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-slate-900 uppercase tracking-widest">{p.fullName || 'Your Name'}</h1>
        <p className="text-slate-600 mt-2 text-lg italic">{getHeadline(resume)}</p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-3 text-sm text-slate-600">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>• {p.phone}</span>}
          {p.address && <span>• {p.address}</span>}
          {p.linkedin && <span>• {p.linkedin}</span>}
          {p.github && <span>• {p.github}</span>}
        </div>
      </header>

      {summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-900">Professional Summary</h2>
          <p className="text-slate-700 text-justify">{summary}</p>
        </div>
      )}

      {resume.experience?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-900">Professional Experience</h2>
          {resume.experience.map((e, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-slate-900 text-lg">{e.title || e.company}</span>
                <span className="text-slate-600 font-medium italic">{e.duration}</span>
              </div>
              <p className="text-slate-700 italic mb-1">{e.company}</p>
              <div className="text-slate-700 mt-2 text-justify whitespace-pre-line leading-relaxed">
                {e.responsibilities?.split('\n').map((line, idx) => (
                  line.trim() ? <div key={idx} className="flex gap-2"><span className="text-slate-400">•</span><span>{line.replace(/^[•\-]\s*/, '')}</span></div> : null
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {resume.education?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-900">Education</h2>
          {resume.education.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-slate-900">{e.school}</span>
                <span className="text-slate-600 font-medium italic">{e.years}</span>
              </div>
              <p className="text-slate-700">
                {e.degree} {e.marks && `• ${e.marks}`}
              </p>
              {e.achievements && <p className="text-sm text-slate-600 mt-1">{e.achievements}</p>}
            </div>
          ))}
        </div>
      )}

      {(resume.skills?.technical?.length > 0 || resume.skills?.soft?.length > 0) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-900">Core Competencies</h2>
          <div className="text-slate-700 leading-relaxed">
            {[...(resume.skills.technical || []), ...(resume.skills.soft || [])].join(' • ')}
          </div>
        </div>
      )}

      {resume.projects?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-3 text-slate-900">Notable Projects</h2>
          {resume.projects.map((pr, i) => (
            <div key={i} className="mb-3">
              <p className="font-bold text-slate-900">{pr.title}</p>
              <p className="text-slate-700">{pr.description}</p>
              {pr.technologies && (
                <p className="text-sm text-slate-600 italic mt-1">Technologies: {pr.technologies}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
