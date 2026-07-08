import { useResume } from '../../../context/ResumeContext'
import { Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { Plus, Trash2 } from 'lucide-react'

const emptyEdu = () => ({
  school: '',
  degree: '',
  marks: '',
  years: '',
  achievements: '',
})

export function StepEducation() {
  const { resume, updateSection } = useResume()
  const list = resume.education || []

  const update = (index, field, value) => {
    const next = [...list]
    next[index] = { ...next[index], [field]: value }
    updateSection('education', next)
  }

  const add = () => updateSection('education', [...list, emptyEdu()])
  const remove = (i) => updateSection('education', list.filter((_, idx) => idx !== i))

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="section-title">Education</h2>
        <Button type="button" variant="secondary" onClick={add} className="text-sm py-2">
          <Plus className="w-4 h-4" /> Add Entry
        </Button>
      </div>

      {list.length === 0 && (
        <p className="text-slate-500 text-sm">No education added yet. Click Add Entry to begin.</p>
      )}

      {list.map((edu, i) => (
        <div key={i} className="glass rounded-2xl p-6 space-y-4 relative">
          <button
            type="button"
            onClick={() => remove(i)}
            className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="grid sm:grid-cols-2 gap-4 pr-10">
            <Input label="School / College" value={edu.school} onChange={(e) => update(i, 'school', e.target.value)} placeholder="MIT" />
            <Input label="Degree / Class" value={edu.degree} onChange={(e) => update(i, 'degree', e.target.value)} placeholder="B.S. Computer Science" />
            <Input label="Marks / CGPA" value={edu.marks} onChange={(e) => update(i, 'marks', e.target.value)} placeholder="3.9 GPA" />
            <Input label="Years" value={edu.years} onChange={(e) => update(i, 'years', e.target.value)} placeholder="2022 – 2026" />
          </div>
          <Textarea label="Achievements" value={edu.achievements} onChange={(e) => update(i, 'achievements', e.target.value)} rows={2} />
        </div>
      ))}
    </div>
  )
}
