interface SourceCitationProps {
  sources: { label: string; url?: string; date?: string; type?: string }[]
}

export default function SourceCitation({ sources }: SourceCitationProps) {
  return (
    <div className="mt-6 pt-4 border-t border-brown/10">
      <p className="text-xs font-semibold text-brown/50 mb-2">参考来源：</p>
      <ul className="space-y-1">
        {sources.map((s, i) => (
          <li key={i} className="text-xs text-brown/40">
            [{i + 1}] {s.label}
            {s.date && ` (${s.date})`}
            {s.type && ` [${s.type}]`}
            {s.url && (
              <> — <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-brown/60">{s.url}</a></>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}