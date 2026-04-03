import { useState } from 'react'
import { DndContext, DragOverlay, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { Plus, Settings } from 'lucide-react'
import NicheCard from '../components/NicheCard'
import NicheScoringModal from '../components/NicheScoringModal'
import Modal from '../components/Modal'
import { useApp } from '../context/AppContext'
import { STAGES } from '../utils/constants'

function FunnelColumn({ stage, niches, onCardClick, onAddNiche }) {
  const { setNodeRef, isOver } = useDroppable({ id: `stage-${stage.id}` })

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col min-w-[240px] max-w-[280px] rounded-xl transition-colors ${isOver ? 'ring-2 ring-[#0066CC] ring-opacity-50' : ''}`}
      style={{ backgroundColor: stage.color }}
    >
      <div className="px-3 py-2 border-b border-black/5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
            {stage.id > 0 ? `${stage.id}. ` : ''}{stage.name}
          </h3>
          <span className="text-xs text-gray-500 bg-white/60 px-1.5 py-0.5 rounded-full">
            {niches.length}
          </span>
        </div>
      </div>
      <div className="flex-1 p-2 space-y-2 overflow-y-auto scrollbar-thin max-h-[calc(100vh-220px)]">
        <SortableContext items={niches.map(n => n.id)} strategy={verticalListSortingStrategy}>
          {niches.map(niche => (
            <NicheCard key={niche.id} niche={niche} onClick={() => onCardClick(niche)} />
          ))}
        </SortableContext>
        {stage.id === 1 && (
          <button
            onClick={onAddNiche}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-dashed border-gray-300 text-gray-400 text-xs hover:border-gray-400 hover:text-gray-500 transition-colors"
          >
            <Plus size={14} />
            Add Niche
          </button>
        )}
      </div>
    </div>
  )
}

export default function FunnelView() {
  const { state, dispatch } = useApp()
  const [selectedNiche, setSelectedNiche] = useState(null)
  const [showSettings, setShowSettings] = useState(false)
  const [activeId, setActiveId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  function handleDragStart(event) {
    setActiveId(event.active.id)
  }

  function handleDragEnd(event) {
    setActiveId(null)
    const { active, over } = event
    if (!over) return

    const overId = String(over.id)
    if (overId.startsWith('stage-')) {
      const newStage = Number(overId.replace('stage-', ''))
      dispatch({ type: 'MOVE_NICHE', payload: { id: active.id, stage: newStage } })
    }
  }

  function addNewNiche() {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    dispatch({
      type: 'ADD_NICHE',
      payload: { name: 'New Niche', description: '', customerSegment: '', problemStatement: '' },
    })
  }

  const funnelStages = STAGES.filter(s => s.id >= 1)
  const activeNiche = activeId ? state.niches.find(n => n.id === activeId) : null

  return (
    <div className="p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Innovation Funnel</h2>
          <p className="text-sm text-gray-500">
            {state.niches.length} niches — drag cards between stages
          </p>
        </div>
        <button
          onClick={() => setShowSettings(true)}
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          <Settings size={16} />
          Threshold: {state.settings.threshold}
        </button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
          {funnelStages.map(stage => (
            <FunnelColumn
              key={stage.id}
              stage={stage}
              niches={state.niches.filter(n => n.stage === stage.id)}
              onCardClick={setSelectedNiche}
              onAddNiche={addNewNiche}
            />
          ))}
        </div>
        <DragOverlay>
          {activeNiche && (
            <div className="bg-white rounded-lg border border-[#0066CC] p-3 shadow-lg opacity-90 w-[240px]">
              <h4 className="text-sm font-medium text-gray-900">{activeNiche.name}</h4>
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {selectedNiche && (
        <NicheScoringModal
          niche={state.niches.find(n => n.id === selectedNiche.id) || selectedNiche}
          onClose={() => setSelectedNiche(null)}
        />
      )}

      <Modal open={showSettings} onClose={() => setShowSettings(false)} title="Funnel Settings">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Score Threshold</label>
            <p className="text-xs text-gray-400 mb-2">Niches below this score are flagged red</p>
            <input
              type="range"
              min={1}
              max={4.5}
              step={0.5}
              value={state.settings.threshold}
              onChange={(e) => dispatch({ type: 'UPDATE_SETTINGS', payload: { threshold: Number(e.target.value) } })}
              className="w-full accent-[#0066CC]"
            />
            <div className="text-center text-sm font-semibold text-[#0066CC]">{state.settings.threshold}</div>
          </div>
          <div className="flex justify-end">
            <button onClick={() => setShowSettings(false)} className="px-4 py-2 bg-[#0066CC] text-white rounded-lg text-sm font-medium hover:bg-[#004C99]">
              Done
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
