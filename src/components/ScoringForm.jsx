import { OPTION_SCORE_MAP } from '../utils/constants'

function SliderInput({ criterion, value, onChange }) {
  const numVal = Number(value) || 3
  return (
    <div>
      <div className="flex justify-between mb-1">
        <label className="text-sm font-medium text-gray-700">{criterion.label}</label>
        <span className="text-sm font-semibold text-[#0066CC]">{numVal}</span>
      </div>
      <p className="text-xs text-gray-400 mb-2">{criterion.description}</p>
      <input
        type="range"
        min={1}
        max={5}
        step={0.5}
        value={numVal}
        onChange={(e) => onChange(criterion.key, Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0066CC]"
      />
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
      </div>
    </div>
  )
}

function SelectInput({ criterion, value, onChange }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{criterion.label}</label>
      <p className="text-xs text-gray-400 mb-2">{criterion.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {criterion.options.map(opt => {
          const score = OPTION_SCORE_MAP[opt]
          return (
            <button
              key={opt}
              onClick={() => onChange(criterion.key, opt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                value === opt
                  ? 'border-[#0066CC] bg-[#E6F0FA] text-[#0066CC]'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {opt}
              {score !== undefined && <span className="ml-1 opacity-50">({score})</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function TextInput({ criterion, value, onChange }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{criterion.label}</label>
      <p className="text-xs text-gray-400 mb-2">{criterion.description}</p>
      <textarea
        value={value || ''}
        onChange={(e) => onChange(criterion.key, e.target.value)}
        rows={3}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066CC] resize-none"
        placeholder={`Enter ${criterion.label.toLowerCase()}...`}
      />
    </div>
  )
}

export default function ScoringForm({ criteria, values, onChange }) {
  return (
    <div className="space-y-5">
      {criteria.map(c => {
        if (c.type === 'text') {
          return <TextInput key={c.key} criterion={c} value={values[c.key]} onChange={onChange} />
        }
        if (c.options) {
          return <SelectInput key={c.key} criterion={c} value={values[c.key]} onChange={onChange} />
        }
        return <SliderInput key={c.key} criterion={c} value={values[c.key]} onChange={onChange} />
      })}
    </div>
  )
}
