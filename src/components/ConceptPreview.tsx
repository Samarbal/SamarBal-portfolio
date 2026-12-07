import type { PortfolioProject } from '../content'

type PreviewKind = NonNullable<PortfolioProject['preview']>

const previewCopy: Record<PreviewKind, { label: string; title: string; description: string }> = {
  assistant: { label: 'KNOWLEDGE SYSTEM', title: 'One place for useful answers.', description: 'Documents become searchable context for a configurable assistant.' },
  recommender: { label: 'RECOMMENDATION SYSTEM', title: 'Start with what you need.', description: 'A natural-language request guides a device shortlist.' },
  analyzer: { label: 'DEVELOPER TOOL', title: 'Make the work visible.', description: 'Repository evidence becomes a clearer portfolio view.' },
}

export function ConceptPreview({ kind, number }: { kind: PreviewKind; number: string }) {
  const copy = previewCopy[kind]

  return (
    <figure className={`concept-wrap concept-${kind}`}>
      {kind === 'analyzer' ? (
        <img className="concept-image" src="/images/github-analyzer-concept.png" width="1672" height="940" loading="lazy" decoding="async" alt="Conceptual GitHub Portfolio Analyzer mockup in a laptop frame. Profile details, counts, and AI insights shown are illustrative." />
      ) : <div className="concept-window" role="img" aria-label={`${copy.title} Conceptual illustration, not a product screenshot.`}>
        <div className="concept-visual-top"><span>{copy.label}</span><span>FIG. {number}</span></div>
        <div className="concept-visual-main">
          <div className="concept-visual-copy"><p>{copy.title}</p><span>{copy.description}</span></div>
          {kind === 'assistant' && <div className="concept-diagram concept-assistant-diagram" aria-hidden="true"><div><small>01 / SOURCE</small><strong>Knowledge</strong><span>Guides · notes · documents</span></div><i>→</i><div><small>02 / RETRIEVAL</small><strong>Relevant context</strong><span>Grounded information</span></div><i>→</i><div><small>03 / RESPONSE</small><strong>Useful answer</strong><span>For the right question</span></div></div>}
          {kind === 'recommender' && <div className="concept-diagram concept-recommender-diagram" aria-hidden="true"><div className="concept-query"><small>WHAT YOU NEED</small><strong>“A laptop for coding, study, and travel.”</strong></div><div className="concept-match"><small>CONSIDER</small><span>Budget</span><span>Usage</span><span>Portability</span></div><div className="concept-result"><small>MATCHED OPTIONS</small><strong>Compare devices by fit</strong></div></div>}
        </div>
      </div>}
      <figcaption>Conceptual illustration · Sample content · Not an application screenshot</figcaption>
    </figure>
  )
}
