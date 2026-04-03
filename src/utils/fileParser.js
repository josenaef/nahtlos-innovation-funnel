import mammoth from 'mammoth'

export async function parseFile(file) {
  const ext = file.name.split('.').pop().toLowerCase()

  if (ext === 'md' || ext === 'txt') {
    const text = await file.text()
    return { content: text, summary: text.slice(0, 500) }
  }

  if (ext === 'docx') {
    const arrayBuffer = await file.arrayBuffer()
    const result = await mammoth.extractRawText({ arrayBuffer })
    const text = result.value
    return { content: text, summary: text.slice(0, 500) }
  }

  throw new Error(`Unsupported file type: .${ext}`)
}
