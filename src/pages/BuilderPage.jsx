import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Save } from 'lucide-react'
import { useResume } from '../context/ResumeContext'
import { useAutoSaveIndicator } from '../hooks/useAutoSave'
import { BuilderSteps, StepIndicator, BuilderProgress } from '../components/builder/BuilderSteps'
import { LivePreview } from '../components/resume/LivePreview'
import { Button } from '../components/ui/Button'
import { FuturisticLoader } from '../components/ui/Loader'
import { PageTransition } from '../components/layout/PageTransition'
import { BUILDER_STEPS } from '../utils/constants'

export function BuilderPage() {
  const { resume, builderStep, setBuilderStep, aiLoading, lastSaved } = useResume()
  const showSaved = useAutoSaveIndicator(lastSaved)

  const prev = () => setBuilderStep(Math.max(1, builderStep - 1))
  const next = () => setBuilderStep(Math.min(BUILDER_STEPS.length, builderStep + 1))

  return (
    <PageTransition className="py-6 min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="section-title">Resume Builder</h1>
          <p className="text-slate-500 text-sm flex items-center gap-2 mt-1">
            <Save className="w-4 h-4" />
            {showSaved ? 'Saved to device' : 'Auto-save enabled'}
          </p>
        </div>
        <Link to="/preview">
          <Button variant="secondary" className="text-sm">Full Preview</Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="min-h-[500px]">
          <BuilderProgress />
          <StepIndicator />
          {aiLoading ? <FuturisticLoader /> : <BuilderSteps />}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800">
            <Button variant="secondary" onClick={prev} disabled={builderStep === 1}>
              <ChevronLeft className="w-4 h-4" /> Back
            </Button>
            {builderStep < BUILDER_STEPS.length ? (
              <Button onClick={next}>
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Link to="/export">
                <Button>Export Resume</Button>
              </Link>
            )}
          </div>
        </div>

        <div className="hidden lg:block sticky top-24 h-[calc(100vh-8rem)]">
          <LivePreview resume={resume} />
        </div>
      </div>
    </PageTransition>
  )
}
