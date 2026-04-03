import { useMemo, useRef } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, FunnelChart, Funnel, LabelList, Cell } from 'recharts'
import { Download, FileJson, FileText, Upload } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { STAGES } from '../utils/constants'
import { exportJSON, exportMarkdown } from '../utils/storage'

export default function DashboardView() {
  const { state, dispatch } = useApp()
  const importRef = useRef()

  const funnelData = useMemo(() => {
    return STAGES.filter(s => s.id >= 1).map(s => ({
      name: `${s.id}. ${s.name}`,
      value: state.niches.filter(n => n.stage === s.id).length,
      fill: s.color,
    }))
  }, [state.niches])

  const dropOffData = useMemo(() => {
    const stages = STAGES.filter(s => s.id >= 1)
    return stages.map((s, i) => {
      const current = state.niches.filter(n => n.stage === s.id).length
      const laterStages = state.niches.filter(n => n.stage > s.id).length
      return {
        name: `Stage ${s.id}`,
        current,
        passed: laterStages,
      }
    })
  }, [state.niches])

  const top5 = useMemo(() => {
    return state.niches
      .map(n => {
        const scores = n.scores || {}
        const vals = Object.values(scores).filter(s => s > 0)
        const avg = vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
        return { ...n, avgScore: Math.round(avg * 10) / 10 }
      })
      .sort((a, b) => b.avgScore - a.avgScore)
      .slice(0, 5)
  }, [state.niches])

  const radarData = useMemo(() => {
    if (top5.length === 0) return []
    const dims = ['problemMarket', 'techFit', 'competitive', 'business']
    const labels = ['Problem-Market', 'Tech Fit', 'Competitive', 'Business']
    return labels.map((label, i) => {
      const point = { dimension: label }
      top5.forEach(n => {
        point[n.name] = n.scores?.[dims[i]] || 0
      })
      return point
    })
  }, [top5])

  const radarColors = ['#0066CC', '#4CAF50', '#FF9800', '#9C27B0', '#F44336']

  function handleImport(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result)
        dispatch({ type: 'IMPORT_STATE', payload: data })
      } catch {
        alert('Invalid JSON file')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const totalNiches = state.niches.length
  const totalFiles = state.files.length

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
            <p className="text-sm text-gray-500">{totalFiles} files, {totalNiches} niches in funnel</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => importRef.current?.click()}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg border border-gray-200"
            >
              <Upload size={14} />
              Import JSON
            </button>
            <input ref={importRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
            <button
              onClick={() => exportJSON(state)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg border border-gray-200"
            >
              <FileJson size={14} />
              Export JSON
            </button>
            <button
              onClick={() => exportMarkdown(state)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#0066CC] hover:bg-[#E6F0FA] rounded-lg border border-[#0066CC]"
            >
              <FileText size={14} />
              Export Report
            </button>
          </div>
        </div>

        {totalNiches === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No niches in the funnel yet.</p>
            <p className="text-gray-400 text-sm mt-1">Upload research files and extract niches to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Funnel Overview */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Funnel Overview</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={funnelData} layout="vertical">
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {funnelData.map((entry, i) => (
                      <Cell key={i} fill={i === 0 ? '#81C784' : i < 3 ? '#66BB6A' : '#4CAF50'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Top 5 Radar Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Top 5 Niches by Score</h3>
              {top5.length > 0 && radarData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis domain={[0, 5]} tick={{ fontSize: 10 }} />
                    {top5.map((n, i) => (
                      <Radar
                        key={n.id}
                        name={n.name}
                        dataKey={n.name}
                        stroke={radarColors[i]}
                        fill={radarColors[i]}
                        fillOpacity={0.1}
                      />
                    ))}
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-gray-400 text-sm">
                  Score niches to see radar chart
                </div>
              )}
              <div className="flex flex-wrap gap-2 mt-2">
                {top5.map((n, i) => (
                  <span key={n.id} className="inline-flex items-center gap-1.5 text-xs">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: radarColors[i] }} />
                    {n.name} ({n.avgScore})
                  </span>
                ))}
              </div>
            </div>

            {/* Drop-off Analysis */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 lg:col-span-2">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Stage Distribution</h3>
              <div className="grid grid-cols-6 gap-3">
                {STAGES.filter(s => s.id >= 1).map(s => {
                  const count = state.niches.filter(n => n.stage === s.id).length
                  const pct = totalNiches > 0 ? Math.round((count / totalNiches) * 100) : 0
                  return (
                    <div key={s.id} className="text-center">
                      <div
                        className="mx-auto rounded-lg flex items-end justify-center mb-2"
                        style={{ width: '100%', height: '80px', backgroundColor: s.color + '40' }}
                      >
                        <div
                          className="w-full rounded-lg transition-all"
                          style={{ height: `${Math.max(pct, 5)}%`, backgroundColor: s.color }}
                        />
                      </div>
                      <div className="text-2xl font-bold text-gray-800">{count}</div>
                      <div className="text-xs text-gray-500">{s.name}</div>
                      <div className="text-xs text-gray-400">{pct}%</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
