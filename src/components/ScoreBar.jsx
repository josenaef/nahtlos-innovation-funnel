export default function ScoreBar({ score, max = 5, label, threshold }) {
  const pct = (score / max) * 100
  const isBelowThreshold = threshold && score > 0 && score < threshold
  const color = isBelowThreshold ? 'bg-red-400' : score >= 4 ? 'bg-green-500' : score >= 3 ? 'bg-yellow-400' : 'bg-orange-400'

  return (
    <div className="flex items-center gap-2">
      {label && <span className="text-xs text-gray-500 w-24 shrink-0">{label}</span>}
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`text-xs font-medium w-8 text-right ${isBelowThreshold ? 'text-red-500' : 'text-gray-600'}`}>
        {score > 0 ? score.toFixed(1) : '—'}
      </span>
    </div>
  )
}
