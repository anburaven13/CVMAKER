import { getSummary, Section } from './shared'

export function BankingTemplate({ resume }) {
  const p = resume.personal || {}
  const summary = getSummary(resume)
  const isVisible = (sec) => resume.settings?.sectionOrder?.includes(sec)

  return (
    <div className="bg-white text-black p-[1in] min-h-[11in] text-[10.5pt] font-serif leading-snug">
      {/* Header */}
      <header className="text-center border-b-[1px] border-black pb-3 mb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wide">{p.fullName || 'FIRST LAST'}</h1>
        <div className="flex flex-wrap justify-center gap-x-2 mt-2 text-[10pt]">
          {p.address && <span>{p.address} |</span>}
          {p.phone && <span>{p.phone} |</span>}
          {p.email && <span>{p.email} |</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
        </div>
      </header>

      {/* Education */}
      {resume.education?.length > 0 && isVisible('education') && (
        <div className="mb-4">
          <h2 className="text-[11pt] font-bold uppercase border-b-[1px] border-black mb-2">Education</h2>
          {resume.education.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between font-bold">
                <span>{e.school}</span>
                <span>{e.years}</span>
              </div>
              <div className="flex justify-between italic">
                <span>{e.degree}</span>
                {e.marks && <span>{e.marks}</span>}
              </div>
              {e.achievements && <p className="text-[10pt] mt-1">{e.achievements}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Professional Experience */}
      {resume.experience?.length > 0 && isVisible('experience') && (
        <div className="mb-4">
          <h2 className="text-[11pt] font-bold uppercase border-b-[1px] border-black mb-2">Professional Experience</h2>
          {resume.experience.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between font-bold">
                <span>{e.company}</span>
                <span>{e.duration}</span>
              </div>
              <div className="italic">
                <span>{e.title}</span>
              </div>
              <div className="mt-1 text-[10pt]">
                <ul className="list-disc list-outside ml-4 space-y-1">
                  {e.responsibilities?.split('\n').map((line, idx) => (
                    line.trim() && <li key={idx} className="pl-1">{line.trim()}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {resume.projects?.length > 0 && isVisible('projects') && (
        <div className="mb-4">
          <h2 className="text-[11pt] font-bold uppercase border-b-[1px] border-black mb-2">Projects</h2>
          {resume.projects.map((pr, i) => (
            <div key={i} className="mb-2 text-[10pt]">
              <div className="font-bold">{pr.title}</div>
              <div className="mt-1">
                {pr.description}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills & Interests (Standard Banking Section) */}
      {(resume.skills?.technical?.length > 0 || resume.skills?.soft?.length > 0) && isVisible('skills') && (
        <div className="mb-4">
          <h2 className="text-[11pt] font-bold uppercase border-b-[1px] border-black mb-2">Skills & Interests</h2>
          <div className="text-[10pt] space-y-1">
            {resume.skills.technical?.length > 0 && (
              <div>
                <span className="font-bold">Technical Skills: </span>
                <span>{resume.skills.technical.join(', ')}</span>
              </div>
            )}
            {resume.skills.soft?.length > 0 && (
              <div>
                <span className="font-bold">Core Competencies: </span>
                <span>{resume.skills.soft.join(', ')}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
