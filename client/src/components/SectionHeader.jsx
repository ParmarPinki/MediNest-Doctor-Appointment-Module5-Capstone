export default function SectionHeader({ eyebrow, title, subtitle, center = false, children }) {
  return <div className={`flex flex-wrap items-end justify-between gap-4 mb-7 ${center ? 'text-center flex-col items-center' : ''}`}>
    <div className="max-w-2xl">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink mt-1">{title}</h2>
      {subtitle && <p className="text-muted mt-2 leading-relaxed">{subtitle}</p>}
    </div>
    {children}
  </div>;
}
