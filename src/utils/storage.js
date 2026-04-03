const STORAGE_KEY = 'nahtlos-innovation-funnel'

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    console.warn('Failed to save state:', e)
  }
}

export function exportJSON(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `innovation-funnel-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function exportMarkdown(state) {
  let md = '# Nahtlos Innovation Funnel — Export\n\n'
  md += `*Exported: ${new Date().toLocaleDateString('de-CH')}*\n\n`

  md += '## Research Files\n\n'
  for (const f of state.files) {
    md += `### ${f.filename}\n`
    md += `- Uploaded: ${new Date(f.uploadDate).toLocaleDateString('de-CH')}\n`
    md += `- Tags: ${f.tags.join(', ') || 'none'}\n`
    md += `- Summary: ${f.summary}\n\n`
  }

  const stageNames = ['', 'Niche Identification', 'Problem-Market Fit', 'Technology-Market Fit', 'Competitive Landscape', 'Speed-to-Market', 'Action Plan']

  for (let s = 1; s <= 6; s++) {
    const niches = state.niches.filter(n => n.stage === s)
    if (niches.length === 0) continue
    md += `## Stage ${s}: ${stageNames[s]}\n\n`
    for (const n of niches) {
      md += `### ${n.name}\n`
      md += `- ${n.description}\n`
      md += `- Customer: ${n.customerSegment}\n`
      md += `- Problem: ${n.problemStatement}\n`
      if (n.scores) {
        const scores = Object.entries(n.scores).filter(([, v]) => v > 0)
        if (scores.length) md += `- Scores: ${scores.map(([k, v]) => `${k}: ${v}`).join(', ')}\n`
      }
      if (s === 6 && n.actionPlan) {
        md += `\n**Narrative:** ${n.actionPlan.narrative}\n`
        md += `\n**Next Steps:**\n${(n.actionPlan.nextSteps || '').split('\n').map(l => `- ${l}`).join('\n')}\n`
        md += `\n**Customer Discovery:** ${n.actionPlan.customerDiscovery}\n`
        md += `\n**Partners:** ${n.actionPlan.partners}\n`
        md += `\n**Validation Experiment:** ${n.actionPlan.validation}\n`
      }
      md += '\n'
    }
  }

  const blob = new Blob([md], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `innovation-funnel-report-${new Date().toISOString().slice(0, 10)}.md`
  a.click()
  URL.revokeObjectURL(url)
}
