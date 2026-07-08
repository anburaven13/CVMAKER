import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Share2, Copy, Check } from 'lucide-react'
import { useResume } from '../context/ResumeContext'
import { ResumeRenderer } from '../templates/ResumeRenderer'
import { exportResumeToPdf } from '../services/pdfExport'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PageTransition } from '../components/layout/PageTransition'

export function ExportPage() {
  const { resume } = useResume()
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handlePdf = async () => {
    setExporting(true)
    setError('')
    try {
      const name = resume.personal?.fullName?.replace(/\s+/g, '-') || 'resume'
      await exportResumeToPdf('resume-export-print', `FutureCV-${name}.pdf`)
    } catch (e) {
      setError(e.message || 'Export failed')
    } finally {
      setExporting(false)
    }
  }

  const shareLink = () => {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(resume))))
    return `${window.location.origin}/preview?share=${encoded.slice(0, 200)}...`
  }

  const copyShare = () => {
    const slug = resume.personal?.fullName?.toLowerCase().replace(/\s+/g, '-') || 'profile'
    const url = `${window.location.origin}/u/${slug}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <PageTransition className="py-8">
      <h1 className="section-title mb-2">Export & Share</h1>
      <p className="text-slate-500 mb-8">Download print-optimized A4 PDF or share your public profile.</p>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <Card className="overflow-auto max-h-[600px] p-4 bg-slate-100 dark:bg-slate-900">
            <div className="mx-auto shadow-2xl" style={{ maxWidth: '210mm' }}>
              <ResumeRenderer resume={resume} id="resume-export-print" />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="font-bold mb-4">PDF Export</h3>
            <p className="text-sm text-slate-500 mb-4">High-quality A4, print-optimized export.</p>
            <Button onClick={handlePdf} loading={exporting} className="w-full">
              <Download className="w-5 h-5" /> Download PDF
            </Button>
            {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
          </Card>

          <Card>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Share2 className="w-5 h-5" /> Public Profile
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Share a link to your resume (demo URL — connect Supabase for hosted profiles).
            </p>
            <Button variant="secondary" className="w-full" onClick={copyShare}>
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Share Link'}
            </Button>
            <p className="text-xs text-slate-400 mt-2 break-all">{shareLink().slice(0, 60)}...</p>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10">
            <h3 className="font-bold mb-2">Resume Score</h3>
            <p className="text-4xl font-display font-bold gradient-text">{resume.meta?.score || 0}</p>
            <p className="text-sm text-slate-500 mt-2">Keep adding sections to improve.</p>
          </Card>

          <Link to="/builder">
            <Button variant="secondary" className="w-full">Back to Builder</Button>
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
