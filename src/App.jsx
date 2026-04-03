import { useState } from 'react'
import Header from './components/Header'
import ResearchView from './views/ResearchView'
import FunnelView from './views/FunnelView'
import DashboardView from './views/DashboardView'

export default function App() {
  const [activeTab, setActiveTab] = useState('research')

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        {activeTab === 'research' && <ResearchView />}
        {activeTab === 'funnel' && <FunnelView />}
        {activeTab === 'dashboard' && <DashboardView />}
      </main>
    </div>
  )
}
