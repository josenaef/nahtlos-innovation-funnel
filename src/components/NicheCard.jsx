import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, AlertTriangle, ChevronRight, Trash2 } from 'lucide-react'
import ScoreBar from './ScoreBar'
import { useApp } from '../context/AppContext'

export default function NicheCard({ niche, onClick }) {
  const { dispatch, state } = useApp()
  const threshold = state.settings.threshold

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: niche.id,
    data: { type: 'niche', niche },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const scores = niche.scores || {}
  const hasLowScore = Object.values(scores).some(s => s > 0 && s < threshold)
  const combinedScore = Object.values(scores).filter(s => s > 0)
  const avgScore = combinedScore.length > 0
    ? Math.round((combinedScore.reduce((a, b) => a + b, 0) / combinedScore.length) * 10) / 10
    : 0

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-lg border p-3 cursor-pointer hover:shadow-md transition-shadow group ${
        hasLowScore ? 'border-red-300 bg-red-50/30' : 'border-gray-200'
      }`}
      onClick={onClick}
    >
      <div className="flex items-start gap-2">
        <div {...attributes} {...listeners} className="mt-0.5 cursor-grab text-gray-300 hover:text-gray-400">
          <GripVertical size={14} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            {hasLowScore && <AlertTriangle size={12} className="text-red-500 shrink-0" />}
            <h4 className="text-sm font-medium text-gray-900 truncate">{niche.name}</h4>
          </div>
          {niche.customerSegment && (
            <p className="text-xs text-gray-500 truncate mb-1">{niche.customerSegment}</p>
          )}
          {niche.description && (
            <p className="text-xs text-gray-400 line-clamp-2 mb-2">{niche.description}</p>
          )}

          {avgScore > 0 && (
            <div className="space-y-1">
              {scores.problemMarket > 0 && <ScoreBar score={scores.problemMarket} label="P-M" threshold={threshold} />}
              {scores.techFit > 0 && <ScoreBar score={scores.techFit} label="Tech" threshold={threshold} />}
              {scores.competitive > 0 && <ScoreBar score={scores.competitive} label="Comp" threshold={threshold} />}
              {scores.business > 0 && <ScoreBar score={scores.business} label="Biz" threshold={threshold} />}
            </div>
          )}
        </div>
        <div className="flex flex-col items-center gap-1">
          {avgScore > 0 && (
            <span className={`text-xs font-bold ${avgScore >= threshold ? 'text-green-600' : 'text-red-500'}`}>
              {avgScore}
            </span>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); dispatch({ type: 'DELETE_NICHE', payload: niche.id }) }}
            className="p-1 rounded hover:bg-red-50 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}
