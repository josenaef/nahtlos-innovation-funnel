import { useState, useRef } from 'react'
import { Upload, FileText, X } from 'lucide-react'
import { parseFile } from '../utils/fileParser'
import { useApp } from '../context/AppContext'

export default function FileDropzone() {
  const { dispatch } = useApp()
  const [dragOver, setDragOver] = useState(false)
  const [parsing, setParsing] = useState(false)
  const [error, setError] = useState(null)
  const inputRef = useRef()

  async function handleFiles(fileList) {
    setParsing(true)
    setError(null)
    for (const file of fileList) {
      try {
        const { content, summary } = await parseFile(file)
        dispatch({
          type: 'ADD_FILE',
          payload: { filename: file.name, content, summary },
        })
      } catch (e) {
        setError(`Error parsing ${file.name}: ${e.message}`)
      }
    }
    setParsing(false)
  }

  function onDrop(e) {
    e.preventDefault()
    setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  function onDragOver(e) {
    e.preventDefault()
    setDragOver(true)
  }

  return (
    <div>
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={() => setDragOver(false)}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          dragOver ? 'border-[#0066CC] bg-[#E6F0FA]' : 'border-gray-300 hover:border-gray-400 bg-white'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".docx,.md,.txt"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        {parsing ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-2 border-[#0066CC] border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-500">Parsing files...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload size={32} className="text-gray-400" />
            <p className="text-sm font-medium text-gray-700">Drop .docx or .md files here</p>
            <p className="text-xs text-gray-400">or click to browse</p>
          </div>
        )}
      </div>
      {error && (
        <div className="mt-2 flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
          <X size={14} />
          {error}
        </div>
      )}
    </div>
  )
}
