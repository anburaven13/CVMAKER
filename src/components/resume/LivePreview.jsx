import { useState } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { ResumeRenderer } from '../../templates/ResumeRenderer'

export function LivePreview({ resume, className = '' }) {
  const [zoom, setZoom] = useState(0.55)

  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-sm font-medium text-slate-500">Live Preview</span>
        <div className="flex items-center gap-1 glass rounded-lg p-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.35, z - 0.1))}
            className="p-1.5 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1, z + 0.1))}
            className="p-1.5 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(0.55)}
            className="p-1.5 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto rounded-2xl glass p-4 bg-slate-100/50 dark:bg-slate-900/50">
        <motion.div
          layout
          className="origin-top mx-auto shadow-2xl rounded-lg overflow-hidden"
          style={{
            transform: `scale(${zoom})`,
            width: `${100 / zoom}%`,
            maxWidth: '210mm',
          }}
        >
          <ResumeRenderer resume={resume} id="resume-live-preview" />
        </motion.div>
      </div>
    </div>
  )
}
