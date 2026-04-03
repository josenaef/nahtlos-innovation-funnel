import { FileText, Kanban, BarChart3 } from 'lucide-react'

const tabs = [
  { key: 'research', label: 'Research Files', icon: FileText },
  { key: 'funnel', label: 'Funnel Board', icon: Kanban },
  { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
]

export default function Header({ activeTab, onTabChange }) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0066CC] flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900 leading-tight">Innovation Funnel</h1>
            <p className="text-xs text-gray-500">Nahtlos AG — Duratrode Market Evaluation</p>
          </div>
        </div>
        <nav className="flex gap-1">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => onTabChange(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === t.key
                  ? 'bg-[#E6F0FA] text-[#0066CC]'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <t.icon size={16} />
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
