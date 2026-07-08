import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Target, Lightbulb, Calendar } from 'lucide-react'
import { useResume } from '../context/ResumeContext'
import { analyzeCareer, suggestProjects } from '../services/openrouter'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { FuturisticLoader } from '../components/ui/Loader'
import { PageTransition } from '../components/layout/PageTransition'

export function CareerAnalysisPage() {
  const { resume, updateResume, setAiLoading, aiLoading } = useResume()
  const [analysis, setAnalysis] = useState(null)
  const [projects, setProjects] = useState([])

  const runFullAnalysis = async () => {
    setAiLoading(true)
    try {
      const [analysisResult, projectsList] = await Promise.all([
        analyzeCareer(resume),
        suggestProjects(resume)
      ])
      
      setAnalysis(analysisResult)
      setProjects(projectsList)
      
      updateResume('aiEnhanced', {
        ...resume.aiEnhanced,
        skillGaps: analysisResult.skillGaps,
        suggestions: analysisResult.suggestions,
      })
    } catch (err) {
      console.error(err)
    } finally {
      setAiLoading(false)
    }
  }

  const timeline = analysis?.timeline || resume.aiEnhanced?.roadmap || []

  return (
    <PageTransition className="py-8">
      <h1 className="section-title mb-2">AI Career Analysis</h1>
      <p className="text-slate-500 mb-8">Roadmap, skill gaps, and project suggestions powered by AI.</p>

      <div className="flex flex-wrap gap-4 mb-8">
        <Button onClick={runFullAnalysis} loading={aiLoading} className="px-6">
          <Brain className="w-5 h-5 mr-2" /> Generate Full Career Report
        </Button>
      </div>

      {aiLoading && <FuturisticLoader />}

      {!aiLoading && (
        <div className="grid lg:grid-cols-2 gap-6">
          {analysis && (
            <>
              <Card>
                <h3 className="font-bold flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-cyan-500" /> Career Fit Score
                </h3>
                <div className="text-5xl font-display font-bold gradient-text">{analysis.score || 78}%</div>
                <h4 className="font-semibold mt-6 mb-2">Skill Gaps</h4>
                <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                  {(analysis.skillGaps || []).map((g, i) => (
                    <li key={i}>• {g}</li>
                  ))}
                </ul>
              </Card>

              <Card>
                <h3 className="font-bold flex items-center gap-2 mb-4">
                  <Brain className="w-5 h-5 text-purple-500" /> Suggestions
                </h3>
                <ul className="space-y-2 text-sm">
                  {(analysis.suggestions || []).map((s, i) => (
                    <li key={i} className="glass rounded-lg px-3 py-2">
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </>
          )}

          {/* Animated career timeline */}
          <Card className="lg:col-span-2">
            <h3 className="font-bold flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5" /> Career Timeline
            </h3>
            <div className="relative pl-8 border-l-2 border-cyan-500/30 space-y-8">
              {(Array.isArray(timeline) ? timeline : []).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <span className="absolute -left-[25px] w-4 h-4 rounded-full bg-cyan-500 ring-4 ring-cyan-500/20" />
                  <p className="font-bold">{item.year || item.phase}</p>
                  <p className="text-sm text-slate-500">
                    {item.milestone || (item.tasks || []).join(', ')}
                  </p>
                </motion.div>
              ))}
              {timeline.length === 0 && (
                <p className="text-slate-500 text-sm">Run analysis or Dream Career mode to generate timeline.</p>
              )}
            </div>
          </Card>

          {projects.length > 0 && (
            <Card className="lg:col-span-2">
              <h3 className="font-bold mb-4">AI Project Suggestions</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {projects.map((p, i) => (
                  <div key={i} className="glass rounded-xl p-4">
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-sm text-slate-500 mt-1">{p.description}</p>
                    {p.technologies && (
                      <p className="text-xs text-cyan-600 mt-2">{p.technologies}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </PageTransition>
  )
}
