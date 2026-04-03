import { useState } from 'react'
import { FileText, Tag, Trash2, Plus, X } from 'lucide-react'
import Badge from './Badge'
import { useApp } from '../context/AppContext'

export default function ResearchCard({ file }) {
  const { dispatch } = useApp()
  const [tagInput, setTagInput] = useState('')
  const [showContent, setShowContent] = useState(false)

  function addTag() {
    const tag = tagInput.trim()
    if (tag && !file.tags.includes(tag)) {
      dispatch({ type: 'UPDATE_FILE', payload: { id: file.id, tags: [...file.tags, tag] } })
    }
    setTagInput('')
  }

  function removeTag(tag) {
    dispatch({ type: 'UPDATE_FILE', payload: { id: file.id, tags: file.tags.filter(t => t !== tag) } })
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-[#0066CC] shrink-0" />
          <h3 className="font-medium text-sm text-gray-900 truncate">{file.filename}</h3>
        </div>
        <div className="flex items-center gap-1">
          <Badge variant={file.status}>{file.status}</Badge>
          <button
            onClick={() => dispatch({ type: 'DELETE_FILE', payload: file.id })}
            className="p-1 rounded hover:bg-red-50 text-gray-400 hover:text-red-500"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <p className="text-xs text-gray-400 mb-2">
        {new Date(file.uploadDate).toLocaleDateString('de-CH')}
      </p>

      <p
        className="text-xs text-gray-600 mb-3 line-clamp-3 cursor-pointer hover:text-gray-800"
        onClick={() => setShowContent(!showContent)}
      >
        {showContent ? file.content : file.summary}
        {!showContent && file.content.length > 500 && '...'}
      </p>
      {showContent && (
        <button onClick={() => setShowContent(false)} className="text-xs text-[#0066CC] mb-2">
          Show less
        </button>
      )}

      <div className="flex flex-wrap gap-1 mb-2">
        {file.tags.map(tag => (
          <span key={tag} className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
            <Tag size={10} />
            {tag}
            <button onClick={() => removeTag(tag)} className="hover:text-red-500">
              <X size={10} />
            </button>
          </span>
        ))}
      </div>

      <div className="flex gap-1">
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTag()}
          placeholder="Add tag..."
          className="flex-1 text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-[#0066CC]"
        />
        <button onClick={addTag} className="p-1 rounded-lg hover:bg-gray-100 text-gray-400">
          <Plus size={14} />
        </button>
      </div>
    </div>
  )
}
