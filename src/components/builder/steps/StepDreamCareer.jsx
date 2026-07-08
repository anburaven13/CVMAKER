import { useResume } from '../../../context/ResumeContext'
import { Input, Textarea } from '../../ui/Input'
import { Button } from '../../ui/Button'
import { generateDreamCareer } from '../../../services/openrouter'
import { Rocket, Sparkles } from 'lucide-react'
import { Card } from '../../ui/Card'

export function StepDreamCareer() {
  const { resume, updateResume, setAiLoading, aiLoading } = useResume()
  const d = resume.dreamCareer || {}

  const set = (field, value) => updateResume('dreamCareer', { ...d, [field]: value })

  const generate = async () => {
    setAiLoading(true)
    try {
      const result = await generateDreamCareer(resume)
      updateResume('aiEnhanced', {
        ...resume.aiEnhanced,
        dreamResume: result.futureResume || result,
        roadmap: result.roadmap,
        skillGaps: result.skillGaps,
        suggestions: result.projectSuggestions || result.suggestions,
      })
      updateResume('settings', { ...resume.settings, isDreamMode: true })
    } finally {
      setAiLoading(false)
    }
  }

  const dream = resume.aiEnhanced?.dreamResume

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
          <Rocket className="w-8 h-8 text-purple-400" />
        </div>
        <div>
          <h2 className="section-title">Dream Career Mode</h2>
          <p className="text-slate-500">AI generates your future resume, roadmap, and growth plan.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Dream Company" value={d.dreamCompany} onChange={(e) => set('dreamCompany', e.target.value)} placeholder="Google, Tesla, NASA..." />
        <Input label="Dream College" value={d.dreamCollege} onChange={(e) => set('dreamCollege', e.target.value)} placeholder="Stanford, MIT..." />
        <Input label="Dream Role" value={d.dreamRole} onChange={(e) => set('dreamRole', e.target.value)} placeholder="Staff Software Engineer" />
        <Input label="Target Salary" value={d.targetSalary} onChange={(e) => set('targetSalary', e.target.value)} placeholder="$180,000+" />
      </div>
      <Textarea label="Future Goals" value={d.futureGoals} onChange={(e) => set('futureGoals', e.target.value)} rows={4} placeholder="Lead AI infrastructure team, publish research, mentor 50+ engineers..." />

      <Button onClick={generate} loading={aiLoading} className="w-full sm:w-auto">
        <Sparkles className="w-5 h-5" /> Generate Dream Future Resume
      </Button>

      {dream && (
        <div className="space-y-4 mt-8">
          <Card>
            <h3 className="font-bold text-lg gradient-text">{dream.headline}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">{dream.summary}</p>
          </Card>
          {dream.idealSkills?.length > 0 && (
            <Card>
              <h4 className="font-semibold mb-2">Ideal Skills</h4>
              <div className="flex flex-wrap gap-2">
                {dream.idealSkills.map((s) => (
                  <span key={s} className="px-2 py-1 rounded-lg bg-purple-500/15 text-sm">{s}</span>
                ))}
              </div>
            </Card>
          )}
          {dream.learningTimeline?.length > 0 && (
            <Card>
              <h4 className="font-semibold mb-3">Learning Timeline</h4>
              <div className="space-y-2">
                {dream.learningTimeline.map((t, i) => (
                  <div key={i} className="flex gap-4 text-sm">
                    <span className="font-mono text-cyan-500 w-16">{t.month}</span>
                    <span>{t.focus}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
          {dream.improvementAdvice?.length > 0 && (
            <Card>
              <h4 className="font-semibold mb-2">Improvement Advice</h4>
              <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 space-y-1">
                {dream.improvementAdvice.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
