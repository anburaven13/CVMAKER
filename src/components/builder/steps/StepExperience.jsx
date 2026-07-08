import { useResume } from '../../../context/ResumeContext'
import { Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { enhanceResumeText } from '../../../services/openrouter'
import { Plus, Trash2, Sparkles } from 'lucide-react'

const empty = () => ({
  title: '',
  company: '',
  type: 'internship',
  duration: '',
  responsibilities: '',
})

export function StepExperience() {
  const { resume, updateSection, setAiLoading } = useResume()
  const list = resume.experience || []

  const update = (i, field, val) => {
    const next = [...list]
    next[i] = { ...next[i], [field]: val }
    updateSection('experience', next)
  }

  const enhance = async (i) => {
    setAiLoading(true)
    try {
      const enhanced = await enhanceResumeText(list[i].responsibilities, 'experience')
      const text = typeof enhanced === 'string' ? enhanced : JSON.parse(enhanced).enhanced
      update(i, 'responsibilities', text)
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="section-title">Experience</h2>
        <Button variant="secondary" onClick={() => updateSection('experience', [...list, empty()])} className="text-sm py-2">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>
      <p className="text-slate-500 text-sm">Internships, volunteering, leadership, freelancing.</p>

      {list.map((e, i) => (
        <div key={i} className="glass rounded-2xl p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Role / Title" value={e.title} onChange={(ev) => update(i, 'title', ev.target.value)} />
            <Input label="Company / Org" value={e.company} onChange={(ev) => update(i, 'company', ev.target.value)} />
            <Input label="Duration" value={e.duration} onChange={(ev) => update(i, 'duration', ev.target.value)} placeholder="Jun 2024 – Present" />
            <select
              className="input-field"
              value={e.type}
              onChange={(ev) => update(i, 'type', ev.target.value)}
            >
              <option value="internship">Internship</option>
              <option value="volunteering">Volunteering</option>
              <option value="leadership">Leadership</option>
              <option value="freelance">Freelancing</option>
              <option value="fulltime">Full-time</option>
            </select>
          </div>
          <div className="relative">
            <Textarea
              label="Responsibilities"
              value={e.responsibilities}
              onChange={(ev) => update(i, 'responsibilities', ev.target.value)}
              rows={4}
            />
            <Button type="button" variant="secondary" className="absolute top-8 right-2 text-xs py-1.5 px-2" onClick={() => enhance(i)}>
              <Sparkles className="w-3 h-3" /> AI Enhance
            </Button>
          </div>
          <button type="button" className="text-red-500 text-sm" onClick={() => updateSection('experience', list.filter((_, j) => j !== i))}>
            <Trash2 className="w-4 h-4 inline" /> Remove
          </button>
        </div>
      ))}
    </div>
  )
}
