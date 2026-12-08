interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  tag?: string
  children?: React.ReactNode
}

export default function FeatureCard({ icon, title, description, tag, children }: FeatureCardProps) {
  return (
    <div className="card-hover">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-11 h-11 bg-sauce-100 rounded-xl flex items-center justify-center text-tomato">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <h3 className="text-lg font-bold text-brown-dark">{title}</h3>
            {tag && (
              <span className="text-xs bg-sauce-100 text-sauce-700 px-2 py-0.5 rounded-full font-medium">
                {tag}
              </span>
            )}
          </div>
          <p className="text-sm text-brown/70 leading-relaxed">{description}</p>
          {children}
        </div>
      </div>
    </div>
  )
}