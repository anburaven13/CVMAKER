import { getSummary, Section } from './shared'

export function AxisTemplate({ resume }) {
  const p = resume.personal || {}
  const summary = getSummary(resume)
  const isVisible = (sec) => resume.settings?.sectionOrder?.includes(sec)

  // Uses CSS variable --resume-primary for color, falling back to maroon
  return (
    <div className="bg-white text-slate-800 p-[1in] min-h-[11in] text-[10pt] font-sans leading-relaxed">
      <header className="border-b-4 pb-4 mb-5" style={{ borderColor: 'var(--resume-primary, #8E2344)' }}>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold uppercase tracking-wider" style={{ color: 'var(--resume-primary, #8E2344)' }}>
              {p.fullName || 'YOUR NAME'}
            </h1>
            <div className="mt-1 font-medium text-slate-600">
              {p.address && <span>{p.address} | </span>}
              {p.phone && <span>{p.phone} | </span>}
              {p.email && <span>{p.email}</span>}
            </div>
            <div className="mt-0.5 text-sm">
              {p.linkedin && <span>{p.linkedin}</span>}
              {p.linkedin && p.github && <span> | </span>}
              {p.github && <span>{p.github}</span>}
            </div>
          </div>
          {p.photoUrl && (
            <img
              src={p.photoUrl}
              alt={p.fullName}
              className="w-24 h-32 object-cover border-2"
              style={{ borderColor: 'var(--resume-primary, #8E2344)' }}
            />
          )}
        </div>
      </header>

      {summary && isVisible('summary') && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 border-b pb-1"
              style={{ color: 'var(--resume-primary, #8E2344)', borderColor: 'var(--resume-primary, #8E2344)' }}>
            Executive Profile
          </h2>
          <p className="text-justify leading-snug">{summary}</p>
        </div>
      )}

      {resume.experience?.length > 0 && isVisible('experience') && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 border-b pb-1"
              style={{ color: 'var(--resume-primary, #8E2344)', borderColor: 'var(--resume-primary, #8E2344)' }}>
            Professional Experience
          </h2>
          {resume.experience.map((e, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between font-bold text-slate-900">
                <span>{e.company}</span>
                <span>{e.duration}</span>
              </div>
              <div className="font-medium italic text-slate-700">
                {e.title}
              </div>
              {e.responsibilities && (
                <ul className="list-disc list-outside ml-4 mt-1 space-y-1">
                  {e.responsibilities.split('\n').map((line, idx) => (
                    line.trim() && <li key={idx} className="pl-1">{line.trim()}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {resume.education?.length > 0 && isVisible('education') && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 border-b pb-1"
              style={{ color: 'var(--resume-primary, #8E2344)', borderColor: 'var(--resume-primary, #8E2344)' }}>
            Academic Credentials
          </h2>
          {resume.education.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between font-bold text-slate-900">
                <span>{e.degree}</span>
                <span>{e.years}</span>
              </div>
              <div className="text-slate-700">
                {e.school} {e.marks && `| ${e.marks}`}
              </div>
              {e.achievements && <div className="text-sm italic mt-0.5">{e.achievements}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Projects - Optional visibility based on settings */}
      {resume.projects?.length > 0 && isVisible('projects') && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 border-b pb-1"
              style={{ color: 'var(--resume-primary, #8E2344)', borderColor: 'var(--resume-primary, #8E2344)' }}>
            Projects & Assignments
          </h2>
          {resume.projects.map((pr, i) => (
            <div key={i} className="mb-3">
              <div className="font-bold text-slate-900">{pr.title}</div>
              <div className="mt-1 text-sm">{pr.description}</div>
            </div>
          ))}
        </div>
      )}

      {(resume.skills?.technical?.length > 0 || resume.skills?.soft?.length > 0) && isVisible('skills') && (
        <div className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 border-b pb-1"
              style={{ color: 'var(--resume-primary, #8E2344)', borderColor: 'var(--resume-primary, #8E2344)' }}>
            Skills & Competencies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {resume.skills.technical?.length > 0 && (
              <div>
                <span className="font-bold text-slate-900">Technical Skills: </span>
                <span>{resume.skills.technical.join(', ')}</span>
              </div>
            )}
            {resume.skills.soft?.length > 0 && (
              <div>
                <span className="font-bold text-slate-900">Soft Skills: </span>
                <span>{resume.skills.soft.join(', ')}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
