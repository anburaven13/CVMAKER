import { useResume } from '../../../context/ResumeContext'
import { Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { Plus, Trash2, Upload } from 'lucide-react'
import { fileToDataUrl } from '../../../utils/storage'

const empty = () => ({
  title: '',
  description: '',
  technologies: '',
  github: '',
  demo: '',
  imageUrl: '',
})

export function StepProjects() {
  const { resume, updateSection } = useResume()
  const list = resume.projects || []

  const update = (i, field, val) => {
    const next = [...list]
    next[i] = { ...next[i], [field]: val }
    updateSection('projects', next)
  }

  const handleImage = async (i, e) => {
    const file = e.target.files?.[0]
    if (!file) return
    update(i, 'imageUrl', await fileToDataUrl(file))
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="section-title">Projects</h2>
        <Button variant="secondary" onClick={() => updateSection('projects', [...list, empty()])} className="text-sm py-2">
          <Plus className="w-4 h-4" /> Add Project
        </Button>
      </div>

      {list.map((pr, i) => (
        <div key={i} className="glass rounded-2xl p-6 space-y-4">
          <div className="flex justify-between">
            <span className="text-sm font-medium text-slate-500">Project {i + 1}</span>
            <button type="button" onClick={() => updateSection('projects', list.filter((_, j) => j !== i))} className="text-red-500">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Title" value={pr.title} onChange={(e) => update(i, 'title', e.target.value)} placeholder="NeuralCV Platform" />
            <Input label="Technologies" value={pr.technologies} onChange={(e) => update(i, 'technologies', e.target.value)} placeholder="React, Node, OpenAI" />
            <Input label="GitHub" value={pr.github} onChange={(e) => update(i, 'github', e.target.value)} />
            <Input label="Live Demo" value={pr.demo} onChange={(e) => update(i, 'demo', e.target.value)} />
          </div>
          <Textarea label="Description" value={pr.description} onChange={(e) => update(i, 'description', e.target.value)} rows={3} />
          <label className="inline-flex items-center gap-2 text-sm text-cyan-600 cursor-pointer">
            <Upload className="w-4 h-4" />
            Upload project image
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImage(i, e)} />
          </label>
        </div>
      ))}
    </div>
  )
}
