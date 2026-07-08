import { motion, AnimatePresence } from 'framer-motion'
import { useResume } from '../../context/ResumeContext'
import { BUILDER_STEPS } from '../../utils/constants'
import { StepPersonal } from './steps/StepPersonal'
import { StepEducation } from './steps/StepEducation'
import { StepSkills } from './steps/StepSkills'
import { StepProjects } from './steps/StepProjects'
import { StepExperience } from './steps/StepExperience'
import { StepAchievements } from './steps/StepAchievements'
import { StepDreamCareer } from './steps/StepDreamCareer'
import * as LucideIcons from 'lucide-react'

const STEP_COMPONENTS = {
  1: StepPersonal,
  2: StepEducation,
  3: StepSkills,
  4: StepProjects,
  5: StepExperience,
  6: StepAchievements,
  7: StepDreamCareer,
}

export function BuilderSteps() {
  const { builderStep } = useResume()
  const Step = STEP_COMPONENTS[builderStep] || StepPersonal

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={builderStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Step />
      </motion.div>
    </AnimatePresence>
  )
}

export function StepIndicator() {
  const { builderStep, setBuilderStep } = useResume()

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {BUILDER_STEPS.map((step) => {
        const Icon = LucideIcons[step.icon] || LucideIcons.Circle
        const active = builderStep === step.id
        const done = builderStep > step.id
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => setBuilderStep(step.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
              active
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-600 dark:text-cyan-400 ring-1 ring-cyan-500/30'
                : done
                  ? 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{step.title}</span>
          </button>
        )
      })}
    </div>
  )
}

export function BuilderProgress() {
  const { builderStep } = useResume()
  const pct = (builderStep / BUILDER_STEPS.length) * 100

  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-slate-500">
          Step {builderStep} of {BUILDER_STEPS.length}
        </span>
        <span className="font-medium text-cyan-600 dark:text-cyan-400">{Math.round(pct)}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-600"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </div>
  )
}
