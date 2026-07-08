/** Export resume preview element to A4 PDF */
export async function exportResumeToPdf(elementId, filename = 'FutureCV-Resume.pdf') {
  const element = document.getElementById(elementId)
  if (!element) throw new Error('Resume preview not found')

  const html2pdf = (await import('html2pdf.js')).default

  const opt = {
    margin: [10, 10, 10, 10],
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      logging: false,
    },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  }

  await html2pdf().set(opt).from(element).save()
}
