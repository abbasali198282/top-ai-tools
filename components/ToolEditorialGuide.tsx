import { getToolGuide } from '@/lib/tool-guides';

interface ToolEditorialGuideProps {
  slug: string;
  name: string;
}

export default function ToolEditorialGuide({ slug, name }: ToolEditorialGuideProps) {
  const guide = getToolGuide(slug);
  if (!guide) return null;

  const updated = new Date(guide.updatedAt);

  return (
    <div className="pt-6 border-t border-slate-800 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-black text-white tracking-tight">
          In-depth review: what {name} actually does
        </h2>
        {!Number.isNaN(updated.getTime()) && (
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
            Checked {updated.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        )}
      </div>

      <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
        {guide.intro.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {guide.highlights.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-black uppercase tracking-wider text-cyan-400">
            Features worth knowing
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guide.highlights.map((item, index) => (
              <div key={index} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-1">
                <div className="text-sm font-bold text-white">{item.feature}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {guide.sections.map((section, index) => (
        <section key={index} className="space-y-3">
          <h3 className="text-base font-bold text-white">{section.heading}</h3>
          {section.paragraphs.map((paragraph, pIndex) => (
            <p key={pIndex} className="text-sm text-slate-300 leading-relaxed">
              {paragraph}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
              {section.bullets.map((bullet, bIndex) => (
                <li key={bIndex} className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {guide.limitations.length > 0 && (
        <div className="bg-amber-950/20 border border-amber-500/20 rounded-2xl p-4 space-y-2">
          <h3 className="text-sm font-bold text-amber-300">Limitations to weigh first</h3>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
            {guide.limitations.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">–</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {guide.faq.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white">Common questions</h3>
          <div className="space-y-2">
            {guide.faq.map((item, index) => (
              <details key={index} className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                <summary className="text-sm font-semibold text-slate-100 cursor-pointer">
                  {item.question}
                </summary>
                <p className="text-xs text-slate-400 leading-relaxed mt-2">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      {guide.sources.length > 0 && (
        <p className="text-[11px] font-mono text-slate-500 leading-relaxed">
          Details checked against:{' '}
          {guide.sources.map((source, index) => (
            <span key={index}>
              {index > 0 ? ' · ' : ''}
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                {source.name}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
