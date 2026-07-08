import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, Target, Brain, FileText } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { DEMO_STATS, TESTIMONIALS } from '../utils/constants'
import { useCountUp } from '../hooks/useCountUp'
import { useRef } from 'react'
import { useTypingAnimation } from '../hooks/useTypingAnimation'

function StatCard({ label, value, suffix }) {
  const ref = useRef(null)
  const { count, start } = useCountUp(value, 2000, false)

  return (
    <motion.div
      ref={ref}
      onViewportEnter={start}
      viewport={{ once: true }}
      className="text-center"
    >
      <p className="text-3xl md:text-4xl font-display font-bold gradient-text">
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </motion.div>
  )
}

const features = [
  { icon: Brain, title: 'AI Resume Enhancer', desc: 'Professional grammar, action verbs, ATS optimization.' },
  { icon: Target, title: 'Dream Career Generator', desc: 'Future resume, roadmap, certifications, timeline.' },
  { icon: Zap, title: 'Real-Time Preview', desc: 'Live edits with zoom, templates, and animations.' },
  { icon: FileText, title: 'One-Click PDF Export', desc: 'A4 print-ready resumes in seconds.' },
]

export function LandingPage() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 150])
  const y2 = useTransform(scrollY, [0, 500], [0, -80])
  const headline = useTypingAnimation('Build Your Future Before You Live It', 35, true)

  return (
    <div className="relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 dark:bg-slate-950 bg-slate-50">
        <div className="absolute inset-0 dark:bg-mesh-dark bg-mesh-light" />
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute top-40 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px]"
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      </div>

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Powered by OpenRouter AI</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold max-w-4xl leading-tight"
        >
          <span className="gradient-text">{headline}</span>
          <span className="animate-pulse">|</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl"
        >
          AI-powered resumes, dream careers, and futuristic portfolios.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-4 mt-10 justify-center"
        >
          <Link to="/signup">
            <Button className="px-8 text-lg">
              Get Started <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="mt-20 w-full max-w-4xl mx-auto glass-strong rounded-3xl p-2 shadow-glow"
        >
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-left">
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <p className="text-cyan-400 font-mono text-sm">futurecv.ai / preview</p>
            <p className="text-white text-2xl font-display font-bold mt-4">Alex Rivera — Senior AI Engineer @ Google</p>
            <p className="text-slate-400 mt-2 text-sm">Dream mode: Roadmap generated • Score 94 • 5 templates</p>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 glass rounded-3xl p-10">
          {DEMO_STATS.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <h2 className="section-title text-center mb-12">Everything you need to launch your future</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full">
                <f.icon className="w-10 h-10 text-cyan-500 mb-4" />
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-slate-100/50 dark:bg-slate-900/30">
        <h2 className="section-title text-center mb-12">Trusted by future builders</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: i % 2 ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card>
                <p className="text-slate-600 dark:text-slate-300 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 mt-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <h2 className="section-title mb-6">Ready to build your future?</h2>
        <Link to="/signup">
          <Button className="text-lg px-10">Start Free — FutureCV AI</Button>
        </Link>
      </section>
    </div>
  )
}
