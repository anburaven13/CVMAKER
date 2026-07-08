import { useResume } from '../../../context/ResumeContext'
import { Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { Plus, Trash2 } from 'lucide-react'

const empty = () => ({ title: '', type: 'competition', description: '' })

export function StepAchievements() {
  const { resume, updateSection } = useResume()
  const list = resume.achievements || []

  const update = (i, field, val) => {
    const next = [...list]
    next[i] = { ...next[i], [field]: val }
    updateSection('achievements', next)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="section-title">Achievements</h2>
        <Button variant="secondary" onClick={() => updateSection('achievements', [...list, empty()])} className="text-sm py-2">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>

      {list.map((a, i) => (
        <div key={i} className="glass rounded-2xl p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Title" value={a.title} onChange={(e) => update(i, 'title', e.target.value)} placeholder="HackMIT Winner" />
            <select className="input-field" value={a.type} onChange={(e) => update(i, 'type', e.target.value)}>
              <option value="competition">Competition</option>
              <option value="hackathon">Hackathon</option>
              <option value="award">Award</option>
              <option value="extracurricular">Extracurricular</option>
            </select>
          </div>
          <Textarea label="Description" value={a.description} onChange={(e) => update(i, 'description', e.target.value)} rows={2} />
          <button type="button" className="text-red-500 text-sm" onClick={() => updateSection('achievements', list.filter((_, j) => j !== i))}>
            <Trash2 className="w-4 h-4 inline" /> Remove
          </button>
        </div>
      ))}
    </div>
  )
}
