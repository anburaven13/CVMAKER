import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useResume } from '../context/ResumeContext'
import { TEMPLATE_IDS, COLOR_PRESETS, FONT_OPTIONS } from '../utils/constants'
import { Card } from '../components/ui/Card'
import { PageTransition } from '../components/layout/PageTransition'
import { ResumeRenderer } from '../templates/ResumeRenderer'

const INDUSTRY_PRESETS = [
  {
    id: 'software',
    name: 'Software Engineering',
    templateId: TEMPLATE_IDS.DARK,
    fontId: 'mono',
    primaryColor: '#06b6d4',
    sections: ['summary', 'skills', 'experience', 'projects', 'education'],
  },
  {
    id: 'banking',
    name: 'Banking & Finance',
    templateId: TEMPLATE_IDS.BANKING,
    fontId: 'georgia',
    primaryColor: '#000000',
    sections: ['education', 'experience', 'skills', 'achievements'],
  },
  {
    id: 'axis',
    name: 'Axis Corporate',
    templateId: TEMPLATE_IDS.AXIS,
    fontId: 'inter',
    primaryColor: '#8E2344',
    sections: ['summary', 'experience', 'education', 'skills'],
  },
  {
    id: 'creative',
    name: 'Creative & Design',
    templateId: TEMPLATE_IDS.CREATIVE,
    fontId: 'space',
    primaryColor: '#f43f5e',
    sections: ['summary', 'projects', 'experience', 'skills', 'education'],
  },
]

const TEMPLATES = [
  { id: TEMPLATE_IDS.AXIS, name: 'Axis Corporate', desc: 'Formal maroon branding, no fluff', preview: 'bg-white border-t-4 border-[#8E2344]' },
  { id: TEMPLATE_IDS.BANKING, name: 'Wall Street Banking', desc: 'Strict standard formatting for finance', preview: 'bg-white border border-black' },
  { id: TEMPLATE_IDS.PROFESSIONAL, name: 'Executive Professional', desc: 'Elegant, serif typography for executives', preview: 'bg-white border-2 border-slate-800' },
  { id: TEMPLATE_IDS.DARK, name: 'Midnight Coder', desc: 'Sleek dark mode tailored for engineers', preview: 'bg-slate-900 border border-slate-700' },
  { id: TEMPLATE_IDS.MINIMAL, name: 'Minimal Professional', desc: 'Clean white ATS-friendly layout', preview: 'bg-white' },
  { id: TEMPLATE_IDS.FUTURISTIC, name: 'Dark Futuristic', desc: 'Neon accents, cyber aesthetic', preview: 'bg-slate-900' },
  { id: TEMPLATE_IDS.SIDEBAR, name: 'Modern Sidebar', desc: 'Bold sidebar with contact block', preview: 'bg-gradient-to-r from-cyan-800 to-slate-100' },
  { id: TEMPLATE_IDS.CREATIVE, name: 'Creative Designer', desc: 'Colorful header, portfolio feel', preview: 'bg-amber-100' },
  { id: TEMPLATE_IDS.CORPORATE, name: 'Corporate ATS', desc: 'Traditional serif, maximum parseability', preview: 'bg-white border' },
]

export function TemplatesPage() {
  const { resume, updateResume } = useResume()
  const settings = resume.settings || {}

  const applyTemplate = (id) => {
    updateResume('settings', { ...settings, templateId: id })
  }

  const applyColor = (preset) => {
    updateResume('settings', {
      ...settings,
      primaryColor: preset.primary,
      accentColor: preset.accent,
    })
  }

  const applyFont = (font) => {
    updateResume('settings', {
      ...settings,
      fontId: font.id,
      fontFamily: font.family,
    })
  }

  const applyIndustryPreset = (preset) => {
    const font = FONT_OPTIONS.find(f => f.id === preset.fontId) || FONT_OPTIONS[0]
    updateResume('settings', {
      ...settings,
      templateId: preset.templateId,
      fontId: font.id,
      fontFamily: font.family,
      primaryColor: preset.primaryColor,
      sectionOrder: preset.sections,
    })
  }

  const toggleSection = (section) => {
    const order = [...(settings.sectionOrder || [])]
    const idx = order.indexOf(section)
    if (idx >= 0) order.splice(idx, 1)
    else order.push(section)
    updateResume('settings', { ...settings, sectionOrder: order })
  }

  return (
    <PageTransition className="py-8">
      <h1 className="section-title mb-2">Template Gallery</h1>
      <p className="text-slate-500 mb-8">Choose layout, colors, and fonts — preview updates instantly.</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {TEMPLATES.map((t, i) => (
          <motion.button
            key={t.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => applyTemplate(t.id)}
            className="text-left"
          >
            <Card className={`relative overflow-hidden ${settings.templateId === t.id ? 'ring-2 ring-cyan-500' : ''}`}>
              {settings.templateId === t.id && (
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </span>
              )}
              <div className={`h-32 rounded-xl mb-4 ${t.preview}`} />
              <h3 className="font-bold">{t.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
            </Card>
          </motion.button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-cyan-500/30 bg-cyan-500/5">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500"></span> 
              Industry Smart Presets
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Instantly configure the perfect template, font, colors, and visible sections for your specific industry.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {INDUSTRY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyIndustryPreset(preset)}
                  className="text-left p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:ring-2 hover:ring-cyan-500 transition-all"
                >
                  <div className="font-bold text-sm">{preset.name}</div>
                  <div className="text-xs text-slate-500 mt-1 capitalize">
                    {preset.sections.join(', ')}
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4">Color Presets</h3>
            <div className="flex flex-wrap gap-3">
              {COLOR_PRESETS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => applyColor(c)}
                  className="w-12 h-12 rounded-xl border-2 border-white shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${c.primary}, ${c.accent})` }}
                  title={c.id}
                />
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4">Font Selection</h3>
            <div className="flex flex-wrap gap-2">
              {FONT_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => applyFont(f)}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    settings.fontId === f.id ? 'bg-cyan-500/20 ring-1 ring-cyan-500' : 'glass'
                  }`}
                  style={{ fontFamily: f.family }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-bold mb-4">Section Visibility</h3>
            <div className="flex flex-wrap gap-2">
              {['summary', 'education', 'skills', 'experience', 'projects', 'achievements'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSection(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm capitalize ${
                    (settings.sectionOrder || []).includes(s)
                      ? 'bg-cyan-500/20 text-cyan-600'
                      : 'opacity-50 glass'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </Card>
        </div>

        <Card className="overflow-hidden p-4">
          <p className="text-sm text-slate-500 mb-4">Live template preview</p>
          <div className="scale-[0.45] origin-top-left w-[222%] max-h-[500px] overflow-hidden rounded-lg">
            <ResumeRenderer resume={resume} />
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}
