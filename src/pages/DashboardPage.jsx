import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FileText,
  Rocket,
  Sparkles,
  Plus,
  TrendingUp,
  Eye,
  Download,
  Mic,
} from 'lucide-react'
import { useResume } from '../context/ResumeContext'
import { useAuth } from '../context/AuthContext'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/layout/PageTransition'
import { getProfileCompletion } from '../utils/resumeScore'

export function DashboardPage() {
  const { resume } = useResume()
  const { user } = useAuth()
  const completion = getProfileCompletion(resume)
  const score = resume.meta?.score || 0
  const name = user?.user_metadata?.full_name || resume.personal?.fullName || 'Builder'

  const stats = [
    { label: 'Profile Complete', value: `${completion}%`, icon: TrendingUp, color: 'cyan' },
    { label: 'Resume Score', value: score, icon: Sparkles, color: 'purple' },
    { label: 'Resumes', value: 1, icon: FileText, color: 'pink' },
    { label: 'Dream Careers', value: resume.settings?.isDreamMode ? 1 : 0, icon: Rocket, color: 'emerald' },
  ]

  const quickActions = [
    { to: '/builder', label: 'Edit Resume', icon: Plus },
    { to: '/templates', label: 'Templates', icon: Eye },
    { to: '/preview', label: 'Live Preview', icon: Eye },
    { to: '/export', label: 'Export PDF', icon: Download },
    { to: '/career-analysis', label: 'Career AI', icon: Sparkles },
  ]

  const suggestions = resume.aiEnhanced?.suggestions?.length
    ? resume.aiEnhanced.suggestions
    : [
        'Complete your education section',
        'Add 2+ portfolio projects',
        'Run Dream Career Mode for roadmap',
      ]

  return (
    <PageTransition className="py-8">
      <div className="mb-8">
        <h1 className="section-title">Welcome, {name.split(' ')[0]} 👋</h1>
        <p className="text-slate-500 mt-2">Your command center for building the future.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card>
              <s.icon className={`w-8 h-8 text-${s.color}-500 mb-3`} />
              <p className="text-2xl font-bold font-display">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h2 className="font-bold text-lg mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-3">
              {quickActions.map((a) => (
                <Link key={a.to} to={a.to}>
                  <Button variant="secondary" className="text-sm">
                    <a.icon className="w-4 h-4" /> {a.label}
                  </Button>
                </Link>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-bold text-lg mb-4">Recent Activity</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                Resume auto-saved {resume.meta?.updatedAt ? new Date(resume.meta.updatedAt).toLocaleString() : 'recently'}
              </li>
              {resume.settings?.isDreamMode && (
                <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  Dream career roadmap generated
                </li>
              )}
              <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Template: {resume.settings?.templateId || 'minimal'}
              </li>
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10">
            <h2 className="font-bold mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" /> AI Suggestions
            </h2>
            <ul className="space-y-2 text-sm">
              {suggestions.slice(0, 5).map((s, i) => (
                <li key={i} className="text-slate-600 dark:text-slate-400">
                  • {typeof s === 'string' ? s : s.title || s}
                </li>
              ))}
            </ul>
            <Link to="/career-analysis" className="block mt-4">
              <Button className="w-full text-sm py-2">Open Career AI</Button>
            </Link>
          </Card>

          <Card>
            <h2 className="font-bold mb-2 flex items-center gap-2">
              <Mic className="w-5 h-5" /> Bonus
            </h2>
            <p className="text-sm text-slate-500 mb-3">AI voice narration for your dream career summary.</p>
            <Button
              variant="secondary"
              className="w-full text-sm"
              onClick={() => {
                const text = resume.aiEnhanced?.dreamResume?.summary || resume.personal?.bio || 'Welcome to FutureCV AI'
                if ('speechSynthesis' in window) {
                  const u = new SpeechSynthesisUtterance(text)
                  speechSynthesis.speak(u)
                }
              }}
            >
              Play Voice Narration
            </Button>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
