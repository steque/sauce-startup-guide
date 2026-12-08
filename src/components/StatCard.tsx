interface StatCardProps {
  icon: React.ReactNode
  value: string
  label: string
  note?: string
}

export default function StatCard({ icon, value, label, note }: StatCardProps) {
  return (
    <div className="card text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-sauce-100 rounded-xl text-tomato mb-4">
        {icon}
      </div>
      <div className="text-2xl md:text-3xl font-bold text-brown-dark">{value}</div>
      <div className="text-sm text-brown/70 mt-1">{label}</div>
      {note && <div className="text-xs text-brown/40 mt-2">{note}</div>}
    </div>
  )
}