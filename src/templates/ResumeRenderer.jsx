import { TEMPLATE_IDS } from '../utils/constants'
import { MinimalTemplate } from './MinimalTemplate'
import { FuturisticTemplate } from './FuturisticTemplate'
import { SidebarTemplate } from './SidebarTemplate'
import { CreativeTemplate } from './CreativeTemplate'
import { CorporateTemplate } from './CorporateTemplate'
import { ProfessionalTemplate } from './ProfessionalTemplate'
import { DarkTemplate } from './DarkTemplate'
import { BankingTemplate } from './BankingTemplate'
import { AxisTemplate } from './AxisTemplate'

const TEMPLATES = {
  [TEMPLATE_IDS.MINIMAL]: MinimalTemplate,
  [TEMPLATE_IDS.FUTURISTIC]: FuturisticTemplate,
  [TEMPLATE_IDS.SIDEBAR]: SidebarTemplate,
  [TEMPLATE_IDS.CREATIVE]: CreativeTemplate,
  [TEMPLATE_IDS.CORPORATE]: CorporateTemplate,
  [TEMPLATE_IDS.PROFESSIONAL]: ProfessionalTemplate,
  [TEMPLATE_IDS.DARK]: DarkTemplate,
  [TEMPLATE_IDS.BANKING]: BankingTemplate,
  [TEMPLATE_IDS.AXIS]: AxisTemplate,
}

export function ResumeRenderer({ resume, id = 'resume-print-area', className = '' }) {
  const templateId = resume.settings?.templateId || TEMPLATE_IDS.MINIMAL
  const Template = TEMPLATES[templateId] || MinimalTemplate
  const fontFamily =
    resume.settings?.fontFamily ||
    (resume.settings?.fontId === 'space'
      ? '"Space Grotesk", sans-serif'
      : 'Inter, sans-serif')

  return (
    <div
      id={id}
      className={className}
      style={{
        fontFamily,
        '--resume-primary': resume.settings?.primaryColor || '#06b6d4',
        '--resume-accent': resume.settings?.accentColor || '#8b5cf6',
      }}
    >
      <Template resume={resume} />
    </div>
  )
}
