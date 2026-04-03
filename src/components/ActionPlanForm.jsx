import { useState, useEffect } from 'react'
import { Copy, Check, Sparkles } from 'lucide-react'

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  function handleCopy() {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button onClick={handleCopy} className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600" title="Copy">
      {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
    </button>
  )
}

function PromptCard({ title, prompt }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-700">{title}</span>
        <CopyButton text={prompt} />
      </div>
      <p className="text-xs text-gray-500 font-mono whitespace-pre-wrap">{prompt}</p>
    </div>
  )
}

export default function ActionPlanForm({ niche, actionPlan, onChange }) {
  const name = niche.name
  const segment = niche.customerSegment || 'target customers'

  const prompts = {
    findCustomers: `I'm looking for potential customers for a medical-grade textile ECG electrode ("Duratrode") that can be worn for up to 10 days without gel. The specific niche is: ${name}. Target segment: ${segment}. Problem we solve: ${niche.problemStatement || 'long-term cardiac monitoring'}. Please help me identify:\n1. Specific companies, clinics, or institutions that would benefit\n2. Key decision makers and their titles\n3. Where these people gather (conferences, associations, LinkedIn groups)\n4. How to best reach them`,

    findGrants: `I'm a Swiss MedTech startup (Nahtlos AG) developing textile ECG electrodes for: ${name}. We need funding for market validation. Please identify:\n1. Relevant Swiss foundations (Innosuisse, BRIDGE, etc.)\n2. EU funding programs (Horizon Europe, EIC Accelerator)\n3. Disease-specific foundations related to our niche\n4. Application deadlines and key requirements`,

    outreach: `Draft a professional outreach email for Nahtlos AG introducing our Duratrode textile ECG electrode to a potential partner/customer in the ${name} space. Key points:\n- Gel-free, comfortable, wearable up to 10 days\n- Textile-based, flexible\n- Target: ${segment}\n- Tone: professional but warm, Swiss quality\n- Include a clear call to action for a 15-min discovery call`,

    regulatory: `I need to understand the regulatory requirements for bringing a textile ECG electrode to market in the ${name} niche. The device:\n- Is a textile-based bioelectric sensor\n- Acquires ECG signals without gel\n- Worn on skin for up to 10 days\nPlease outline:\n1. Applicable regulations (MDR in EU, FDA in US, Swissmedic)\n2. Classification (Class I, IIa, IIb?)\n3. Required clinical evidence\n4. Estimated timeline and cost for certification`,
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-gray-700">Niche Narrative</label>
        <p className="text-xs text-gray-400 mb-1">A compelling 3-sentence story: The Problem — Our Solution — The Opportunity</p>
        <textarea
          value={actionPlan.narrative || ''}
          onChange={(e) => onChange('narrative', e.target.value)}
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066CC] resize-none"
          placeholder="Patients with [condition] suffer from [problem]... Our Duratrode technology enables... This opens a [size] market..."
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">Top 3 Next Steps</label>
        <textarea
          value={actionPlan.nextSteps || ''}
          onChange={(e) => onChange('nextSteps', e.target.value)}
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066CC] resize-none"
          placeholder="1. Contact 3 cardiologists at USZ&#10;2. Validate pricing with 5 potential buyers&#10;3. Build a functional prototype for this use case"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">Customer Discovery Questions</label>
        <textarea
          value={actionPlan.customerDiscovery || ''}
          onChange={(e) => onChange('customerDiscovery', e.target.value)}
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066CC] resize-none"
          placeholder="How do you currently monitor patients? What are the biggest pain points? What would make you switch?"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">Potential Partners</label>
        <textarea
          value={actionPlan.partners || ''}
          onChange={(e) => onChange('partners', e.target.value)}
          rows={2}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066CC] resize-none"
          placeholder="University hospitals, cardiac rehab centers, telemedicine companies..."
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">Validation Experiment</label>
        <p className="text-xs text-gray-400 mb-1">Lean experiment: &lt; 2 weeks, &lt; 500 CHF</p>
        <textarea
          value={actionPlan.validation || ''}
          onChange={(e) => onChange('validation', e.target.value)}
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066CC] resize-none"
          placeholder="Create a landing page, run 5 discovery interviews, build a 1-page pitch deck and test with 3 potential buyers..."
        />
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-[#0066CC]" />
          <span className="text-sm font-medium text-gray-700">AI Prompts (copy & paste into ChatGPT/Claude)</span>
        </div>
        <div className="space-y-3">
          <PromptCard title="Find Potential Customers" prompt={prompts.findCustomers} />
          <PromptCard title="Find Grants & Foundations" prompt={prompts.findGrants} />
          <PromptCard title="Draft Outreach Message" prompt={prompts.outreach} />
          <PromptCard title="Research Regulatory Requirements" prompt={prompts.regulatory} />
        </div>
      </div>
    </div>
  )
}
