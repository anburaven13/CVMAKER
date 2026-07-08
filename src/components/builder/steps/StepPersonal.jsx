import { useResume } from '../../../context/ResumeContext'
import { Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { generateBio } from '../../../services/openrouter'
import { fileToDataUrl } from '../../../utils/storage'
import { Sparkles, Upload } from 'lucide-react'

export function StepPersonal() {
  const { resume, updateResume, setAiLoading } = useResume()
  const p = resume.personal

  const set = (field, value) => updateResume('personal', { ...p, [field]: value })

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await fileToDataUrl(file)
    set('photoUrl', url)
  }

  const handleAIBio = async () => {
    setAiLoading(true)
    try {
      const bio = await generateBio(resume)
      set('bio', bio)
      updateResume('aiEnhanced.professionalSummary', bio)
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="section-title">Personal Details</h2>
      <p className="text-slate-500">Tell us about yourself — this powers your AI-enhanced resume.</p>

      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <label className="relative group cursor-pointer shrink-0">
          <div className="w-32 h-32 rounded-2xl glass flex items-center justify-center overflow-hidden border-2 border-dashed border-cyan-500/30">
            {p.photoUrl ? (
              <img src={p.photoUrl} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <Upload className="w-8 h-8 text-slate-400" />
            )}
          </div>
          <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs bg-cyan-500 text-white px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            Upload
          </span>
        </label>

        <div className="flex-1 grid sm:grid-cols-2 gap-4 w-full">
          <Input label="Full Name" value={p.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder="Alex Rivera" />
          <Input label="Email" type="email" value={p.email} onChange={(e) => set('email', e.target.value)} placeholder="alex@email.com" />
          <Input label="Phone" value={p.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+1 555 0100" />
          <Input label="Address" value={p.address} onChange={(e) => set('address', e.target.value)} placeholder="San Francisco, CA" />
          <Input label="LinkedIn" value={p.linkedin} onChange={(e) => set('linkedin', e.target.value)} placeholder="linkedin.com/in/alex" />
          <Input label="GitHub" value={p.github} onChange={(e) => set('github', e.target.value)} placeholder="github.com/alex" />
          <Input label="Portfolio" className="sm:col-span-2" value={p.portfolio} onChange={(e) => set('portfolio', e.target.value)} placeholder="https://alex.dev" />
        </div>
      </div>

      <div className="relative">
        <Textarea
          label="Short Bio"
          value={p.bio}
          onChange={(e) => set('bio', e.target.value)}
          placeholder="Passionate full-stack developer building scalable AI products..."
          rows={5}
        />
        <Button
          type="button"
          variant="secondary"
          className="absolute top-8 right-2 text-sm py-2 px-3"
          onClick={handleAIBio}
        >
          <Sparkles className="w-4 h-4" /> AI Bio
        </Button>
      </div>
    </div>
  )
}
