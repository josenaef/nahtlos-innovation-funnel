const variants = {
  new: 'bg-blue-100 text-blue-700',
  processed: 'bg-green-100 text-green-700',
  archived: 'bg-gray-100 text-gray-500',
}

export default function Badge({ variant = 'new', children }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${variants[variant] || variants.new}`}>
      {children}
    </span>
  )
}
