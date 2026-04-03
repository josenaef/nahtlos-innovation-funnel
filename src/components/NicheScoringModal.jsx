import { useState } from 'react'
import Modal from './Modal'
import ScoringForm from './ScoringForm'
import ActionPlanForm from './ActionPlanForm'
import ScoreBar from './ScoreBar'
import { useApp } from '../context/AppContext'
import {
  PROBLEM_MARKET_CRITERIA, TECH_FIT_CRITERIA, COMPETITIVE_CRITERIA, BUSINESS_CRITERIA,
  calculateScore,
} from '../utils/constants'

const STAGE_CONFIG = {
  2: { title: 'Problem-Market Fit Screening', criteria: PROBLEM_MARKET_CRITERIA, scoreKey: 'problemMarket' },
  3: { title: 'Technology-Market Fit', criteria: TECH_FIT_CRITERIA, scoreKey: 'techFit' },
  4: { title: 'Competitive Landscape', criteria: COMPETITIVE_CRITERIA, scoreKey: 'competitive' },
  5: { title: 'Speed-to-Market & Business Case', criteria: BUSINESS_CRITERIA, scoreKey: 'business' },
}

export default function NicheScoringModal({ niche, onClose }) {
  const { dispatch, state } = useApp()
  if (!niche) return null

  const stage = niche.stage
  const config = STAGE_CONFIG[stage]

  function handleScoreChange(key, value) {
    const newStageData = { ...niche.stageData, [key]: value }
    const updates = { id: niche.id, stageData: newStageData }
    if (config) {
      const score = calculateScore(config.criteria, newStageData)
      updates.scores = { ...niche.scores, [config.scoreKey]: score }
    }
    dispatch({ type: 'UPDATE_NICHE', payload: updates })
  }

  function handleActionPlanChange(key, value) {
    dispatch({
      type: 'UPDATE_NICHE',
      payload: { id: niche.id, actionPlan: { ...niche.actionPlan, [key]: value } },
    })
  }

  const threshold = state.settings.threshold

  if (stage === 1) {
    return (
      <Modal open onClose={onClose} title={`Edit: ${niche.name}`}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Niche Name</label>
            <input
              type="text"
              value={niche.name}
              onChange={(e) => dispatch({ type: 'UPDATE_NICHE', payload: { id: niche.id, name: e.target.value } })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#0066CC]"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={niche.description || ''}
              onChange={(e) => dispatch({ type: 'UPDATE_NICHE', payload: { id: niche.id, description: e.target.value } })}
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#0066CC] resize-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Target Customer Segment</label>
            <input
              type="text"
              value={niche.customerSegment || ''}
              onChange={(e) => dispatch({ type: 'UPDATE_NICHE', payload: { id: niche.id, customerSegment: e.target.value } })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#0066CC]"
              placeholder="e.g., Cardiologists, Rehab Centers, Athletes..."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Problem Statement</label>
            <textarea
              value={niche.problemStatement || ''}
              onChange={(e) => dispatch({ type: 'UPDATE_NICHE', payload: { id: niche.id, problemStatement: e.target.value } })}
              rows={2}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-[#0066CC] resize-none"
              placeholder="What pain does this solve?"
            />
          </div>
          <div className="flex justify-end">
            <button onClick={onClose} className="px-4 py-2 bg-[#0066CC] text-white rounded-lg text-sm font-medium hover:bg-[#004C99]">
              Done
            </button>
          </div>
        </div>
      </Modal>
    )
  }

  if (stage === 6) {
    return (
      <Modal open onClose={onClose} title={`Action Plan: ${niche.name}`} wide>
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-4 gap-2">
            <ScoreBar score={niche.scores?.problemMarket || 0} label="Problem-Mkt" threshold={threshold} />
            <ScoreBar score={niche.scores?.techFit || 0} label="Tech Fit" threshold={threshold} />
            <ScoreBar score={niche.scores?.competitive || 0} label="Competitive" threshold={threshold} />
            <ScoreBar score={niche.scores?.business || 0} label="Business" threshold={threshold} />
          </div>
        </div>
        <ActionPlanForm niche={niche} actionPlan={niche.actionPlan || {}} onChange={handleActionPlanChange} />
        <div className="flex justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 bg-[#0066CC] text-white rounded-lg text-sm font-medium hover:bg-[#004C99]">
            Done
          </button>
        </div>
      </Modal>
    )
  }

  if (!config) return null

  const score = niche.scores?.[config.scoreKey] || 0

  return (
    <Modal open onClose={onClose} title={`${config.title}: ${niche.name}`} wide>
      <div className="mb-4">
        <ScoreBar score={score} label="Current Score" threshold={threshold} />
        {score > 0 && score < threshold && (
          <p className="text-xs text-red-500 mt-1">Below threshold ({threshold}). Consider dropping this niche.</p>
        )}
      </div>
      <ScoringForm criteria={config.criteria} values={niche.stageData} onChange={handleScoreChange} />
      <div className="flex justify-end mt-6">
        <button onClick={onClose} className="px-4 py-2 bg-[#0066CC] text-white rounded-lg text-sm font-medium hover:bg-[#004C99]">
          Done
        </button>
      </div>
    </Modal>
  )
}
