import { createContext, useContext, useReducer, useEffect } from 'react'
import { loadState, saveState } from '../utils/storage'
import { createId } from '../utils/constants'

const AppContext = createContext()

const initialState = {
  files: [],
  niches: [],
  settings: { threshold: 2.5 },
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_STATE':
      return { ...initialState, ...action.payload }

    case 'ADD_FILE':
      return { ...state, files: [...state.files, { id: createId(), uploadDate: new Date().toISOString(), tags: [], status: 'new', ...action.payload }] }

    case 'UPDATE_FILE':
      return { ...state, files: state.files.map(f => f.id === action.payload.id ? { ...f, ...action.payload } : f) }

    case 'DELETE_FILE':
      return { ...state, files: state.files.filter(f => f.id !== action.payload) }

    case 'ADD_NICHE':
      return { ...state, niches: [...state.niches, { id: createId(), stage: 1, scores: {}, stageData: {}, actionPlan: {}, ...action.payload }] }

    case 'UPDATE_NICHE':
      return { ...state, niches: state.niches.map(n => n.id === action.payload.id ? { ...n, ...action.payload } : n) }

    case 'DELETE_NICHE':
      return { ...state, niches: state.niches.filter(n => n.id !== action.payload) }

    case 'MOVE_NICHE':
      return { ...state, niches: state.niches.map(n => n.id === action.payload.id ? { ...n, stage: action.payload.stage } : n) }

    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } }

    case 'IMPORT_STATE':
      return { ...initialState, ...action.payload }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const saved = loadState()
    if (saved) dispatch({ type: 'LOAD_STATE', payload: saved })
  }, [])

  useEffect(() => {
    saveState(state)
  }, [state])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
