import { jsPDF } from 'jspdf'
import { about, contact } from '../data/profile.js'

const ink = '#17292c'
const teal = '#096960'
const muted = '#445b61'
const name = 'Luka Dobrosavljevic'

export function generatePortfolioPdf(projects) {
  if (!projects.length) throw new Error('Bitte mindestens ein Projekt auswählen.')

  const pdf = new jsPDF({ format: 'a4', orientation: 'portrait', unit: 'pt' })
  pdf.setProperties({ title: `Persönliches Entwickler-Portfolio – ${name}`, author: name })
  const { width, height } = pdf.internal.pageSize
  const margin = 48
  const right = width - margin
  const bottom = height - 90
  let y = margin

  function font(size, bold, color) {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size).setTextColor(color)
  }

  function nextPage() {
    pdf.addPage()
    font(10, true, muted)
    pdf.text(name, margin, margin)
    pdf.text('Projekte', right, margin, { align: 'right' })
    y = margin + 28
  }

  // Vor dem Zeichnen umbrechen, damit zusammengehörige Absätze auf eine Seite passen.
  function block(rows) {
    const paragraphs = rows.map(([text, size, bold, color, gap]) => {
      font(size, bold, color)
      const lines = pdf.splitTextToSize(text, right - margin)
      return { lines, size, bold, color, gap, leading: Math.ceil(size * 1.35) }
    })
    const total = paragraphs.reduce((sum, p) => sum + p.lines.length * p.leading + p.gap, 0)
    if (y + total > bottom) nextPage()

    for (const { lines, size, bold, color, gap, leading } of paragraphs) {
      for (const line of lines) {
        if (y + leading > bottom) nextPage()
        font(size, bold, color)
        pdf.text(line, margin, y + size)
        y += leading
      }
      y += gap
    }
  }

  pdf.setFillColor(teal).rect(margin, y, 42, 3, 'F')
  y += 15
  block([
    ['Persönliches Entwickler-Portfolio', 11, true, teal, 3],
    [name, 26, true, ink, 0],
    ['Full-Stack Developer', 14, false, muted, 18],
    ['Über mich', 16, true, teal, 5],
    [about.intro, 11, true, ink, 5],
    ...about.paragraphs.map(text => [text, 11, false, ink, 6]),
  ])
  y += 10
  block([['Projekte', 16, true, teal, 9]])

  for (const project of projects) {
    const rows = [
      [project.name, 14, true, ink, 1],
      [project.category, 10, true, teal, 6],
      [project.description, 11, false, ink, 6],
      ['Meine Rolle', 11, true, ink, 2],
      [project.role, 11, false, ink, 6],
      [`Technologien: ${project.technologies.join(', ')}`, 10, true, muted, 3],
    ]
    if (project.status) rows.push([project.status, 10, false, muted, 0])
    block(rows)
    y += 20
  }

  const pages = pdf.getNumberOfPages()
  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page)
    pdf.setDrawColor('#afc8c5').line(margin, bottom + 8, right, bottom + 8)
    font(10, true, ink)
    pdf.text('Kontakt', margin, bottom + 26)
    if (pages > 1) pdf.text(`Seite ${page} von ${pages}`, right, bottom + 26, { align: 'right' })
    font(10, false, teal)
    Object.entries(contact).forEach(([label, url], index) => {
      pdf.textWithLink(`${label}: ${url}`, margin, bottom + 42 + index * 14, { url })
    })
  }
  return pdf
}
