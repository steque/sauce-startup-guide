interface FAQItem {
  q: string
  a: React.ReactNode
}

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details key={i} className="card group cursor-pointer">
          <summary className="flex items-center justify-between gap-4 list-none">
            <h3 className="text-base md:text-lg font-semibold text-brown-dark">{item.q}</h3>
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sauce-100 flex items-center justify-center text-tomato text-sm font-bold group-open:rotate-45 transition-transform">
              +
            </span>
          </summary>
          <div className="mt-4 pt-4 border-t border-brown/5 text-brown/70 text-sm md:text-base leading-relaxed prose-content">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  )
}