import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Edit3, Download } from 'lucide-react'
import { useResume } from '../context/ResumeContext'
import { LivePreview } from '../components/resume/LivePreview'
import { Input, Textarea } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/layout/PageTransition'

/** Live edit sections while previewing */
export function PreviewPage() {
  const { resume, updateResume } = useResume()
  const [editMode, setEditMode] = useState(false)
  const p = resume.personal

  return (
    <PageTransition className="py-6 min-h-screen">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="section-title">Live Resume Preview</h1>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setEditMode(!editMode)}>
            <Edit3 className="w-4 h-4" /> {editMode ? 'Hide Editor' : 'Edit Live'}
          </Button>
          <Link to="/export">
            <Button>
              <Download className="w-4 h-4" /> Export
            </Button>
          </Link>
        </div>
      </div>

      <div className={`grid gap-8 ${editMode ? 'lg:grid-cols-2' : ''}`}>
        {editMode && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4 glass-strong rounded-2xl p-6 max-h-[80vh] overflow-y-auto"
          >
            <Input
              label="Name"
              value={p.fullName}
              onChange={(e) => updateResume('personal', { ...p, fullName: e.target.value })}
            />
            <Input
              label="Email"
              value={p.email}
              onChange={(e) => updateResume('personal', { ...p, email: e.target.value })}
            />
            <Textarea
              label="Bio / Summary"
              value={resume.aiEnhanced?.professionalSummary || p.bio}
              onChange={(e) => {
                updateResume('personal', { ...p, bio: e.target.value })
                updateResume('aiEnhanced', {
                  ...resume.aiEnhanced,
                  professionalSummary: e.target.value,
                })
              }}
              rows={5}
            />
            <p className="text-xs text-slate-500">Changes reflect instantly in preview →</p>
          </motion.div>
        )}

        <div className={editMode ? '' : 'max-w-4xl mx-auto w-full'}>
          <LivePreview resume={resume} className="min-h-[70vh]" />
        </div>
      </div>
    </PageTransition>
  )
}
