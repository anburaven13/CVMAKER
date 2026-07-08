import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useResume } from '../../../context/ResumeContext'
import { SkillChip, SkillInput } from '../../ui/SkillChip'

const SKILL_GROUPS = [
  { key: 'technical', label: 'Technical Skills', color: 'cyan', placeholder: 'React, Python, AWS...' },
  { key: 'soft', label: 'Soft Skills', color: 'purple', placeholder: 'Leadership, Communication...' },
  { key: 'languages', label: 'Languages', color: 'pink', placeholder: 'English, Spanish...' },
  { key: 'certifications', label: 'Certifications', color: 'emerald', placeholder: 'AWS SAA, Google PM...' },
]

export function StepSkills() {
  const { resume, updateSection } = useResume()
  const skills = resume.skills || { technical: [], soft: [], languages: [], certifications: [] }
  const [inputs, setInputs] = useState({ technical: '', soft: '', languages: '', certifications: '' })

  const addSkill = (key, value) => {
    if (!value || skills[key]?.includes(value)) return
    updateSection('skills', { ...skills, [key]: [...(skills[key] || []), value] })
  }

  const removeSkill = (key, value) => {
    updateSection('skills', {
      ...skills,
      [key]: (skills[key] || []).filter((s) => s !== value),
    })
  }

  return (
    <div className="space-y-8">
      <h2 className="section-title">Skills & Certifications</h2>
      <p className="text-slate-500">Press Enter or Add to create animated skill chips.</p>

      {SKILL_GROUPS.map((g) => (
        <div key={g.key} className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">{g.label}</h3>
          <SkillInput
            value={inputs[g.key]}
            onChange={(v) => setInputs((prev) => ({ ...prev, [g.key]: v }))}
            onAdd={(v) => addSkill(g.key, v)}
            placeholder={g.placeholder}
            color={g.color}
          />
          <div className="flex flex-wrap gap-2 mt-4">
            <AnimatePresence>
              {(skills[g.key] || []).map((s) => (
                <SkillChip key={s} label={s} color={g.color} onRemove={() => removeSkill(g.key, s)} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      ))}
    </div>
  )
}
