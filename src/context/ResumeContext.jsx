import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_RESUME } from '../utils/constants'
import { calculateResumeScore } from '../utils/resumeScore'
import { loadResumeDraft, saveResumeDraft } from '../utils/storage'
import { DEMO_RESUME_SEED } from '../utils/demoData'
import { useAuth } from './AuthContext'

function getInitialResume() {
  const draft = loadResumeDraft()
  if (draft) return { ...DEFAULT_RESUME, ...draft }
  return {
    ...DEFAULT_RESUME,
    settings: { ...DEFAULT_RESUME.settings },
    meta: { ...DEFAULT_RESUME.meta, title: 'My Resume' },
  }
}

const ResumeContext = createContext(null)

export function ResumeProvider({ children }) {
  const { user } = useAuth()
  const [resume, setResume] = useState(getInitialResume)
  const [builderStep, setBuilderStep] = useState(1)
  const [aiLoading, setAiLoading] = useState(false)
  const [lastSaved, setLastSaved] = useState(null)

  // Auto-save to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      const score = calculateResumeScore(resume)
      const updated = {
        ...resume,
        meta: { ...resume.meta, score, updatedAt: new Date().toISOString() },
      }
      saveResumeDraft(updated)
      setLastSaved(new Date())
    }, 800)
    return () => clearTimeout(timer)
  }, [resume])

  const updateResume = useCallback((path, value) => {
    setResume((prev) => {
      const keys = path.split('.')
      if (keys.length === 1) return { ...prev, [path]: value }
      const next = { ...prev }
      let cur = next
      for (let i = 0; i < keys.length - 1; i++) {
        cur[keys[i]] = { ...cur[keys[i]] }
        cur = cur[keys[i]]
      }
      cur[keys[keys.length - 1]] = value
      return next
    })
  }, [])

  const updateSection = useCallback((section, data) => {
    setResume((prev) => ({ ...prev, [section]: data }))
  }, [])

  const resetResume = useCallback(() => {
    setResume({ ...DEFAULT_RESUME })
    setBuilderStep(1)
  }, [])

  const score = useMemo(() => calculateResumeScore(resume), [resume])

  const value = {
    resume: { ...resume, meta: { ...resume.meta, score } },
    setResume,
    updateResume,
    updateSection,
    resetResume,
    builderStep,
    setBuilderStep,
    aiLoading,
    setAiLoading,
    lastSaved,
    userId: user?.id,
  }

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
}

export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used within ResumeProvider')
  return ctx
}
