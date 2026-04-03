import { useState } from 'react'
import { Plus, FileText } from 'lucide-react'
import FileDropzone from '../components/FileDropzone'
import ResearchCard from '../components/ResearchCard'
import Modal from '../components/Modal'
import { useApp } from '../context/AppContext'

export default function ResearchView() {
  const { state, dispatch } = useApp()
  const [showExtract, setShowExtract] = useState(false)
  const [extractText, setExtractText] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)

  function handleExtractNiches() {
    const lines = extractText.split('\n').filter(l => l.trim())
    for (const line of lines) {
      dispatch({
        type: 'ADD_NICHE',
        payload: {
          name: line.trim().replace(/^[-*•]\s*/, ''),
          description: '',
          sourceFileIds: selectedFile ? [selectedFile] : [],
          customerSegment: '',
          problemStatement: '',
        },
      })
    }
    setExtractText('')
    setShowExtract(false)
  }

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Research Files</h2>
            <p className="text-sm text-gray-500">Upload your Deep Research analyses (.docx, .md)</p>
          </div>
          <button
            onClick={() => setShowExtract(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#0066CC] text-white rounded-lg text-sm font-medium hover:bg-[#004C99]"
          >
            <Plus size={16} />
            Extract Niches
          </button>
        </div>

        <FileDropzone />

        {state.files.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.files.map(file => (
              <ResearchCard key={file.id} file={file} />
            ))}
          </div>
        )}

        {state.files.length === 0 && (
          <div className="mt-12 text-center">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No research files yet. Upload your first analysis above.</p>
          </div>
        )}
      </div>

      <Modal open={showExtract} onClose={() => setShowExtract(false)} title="Extract Niches from Research">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Paste AI-generated niche summaries below (one per line). Each line becomes a new Niche Card in Stage 1.
          </p>
          {state.files.length > 0 && (
            <div>
              <label className="text-sm font-medium text-gray-700">Source File (optional)</label>
              <select
                value={selectedFile || ''}
                onChange={(e) => setSelectedFile(e.target.value || null)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#0066CC]"
              >
                <option value="">No source file</option>
                {state.files.map(f => (
                  <option key={f.id} value={f.id}>{f.filename}</option>
                ))}
              </select>
            </div>
          )}
          <textarea
            value={extractText}
            onChange={(e) => setExtractText(e.target.value)}
            rows={10}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066CC] resize-none font-mono"
            placeholder="Long-term cardiac monitoring for arrhythmia detection&#10;Post-surgical ECG monitoring in hospitals&#10;Remote patient monitoring for elderly care&#10;Sports performance ECG tracking&#10;Clinical trials biosensor platform"
          />
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowExtract(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
              Cancel
            </button>
            <button
              onClick={handleExtractNiches}
              disabled={!extractText.trim()}
              className="px-4 py-2 bg-[#0066CC] text-white rounded-lg text-sm font-medium hover:bg-[#004C99] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create {extractText.split('\n').filter(l => l.trim()).length} Niches
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
