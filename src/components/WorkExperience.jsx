const bullets = [
  {
    title: 'Serverless Microservices Platform',
    subtitle:
      'Architected a multi-tenant platform on AWS Lambda, API Gateway & SES for PeekAZoo, serving 100+ schools and thousands of learners.',
    color: '#8b5cf6',
  },
  {
    title: 'AI-Powered Worksheet Scoring',
    subtitle:
      'Built an event-driven pipeline (S3, SQS FIFO, Gemini vision OCR) that scores 100 worksheets in parallel, cutting a batch from 30+ min to under 1 min.',
    color: '#14b8a6',
  },
  {
    title: 'Multi-LLM Content Generation',
    subtitle:
      'Integrated Gemini, OpenAI, and Claude behind a provider-agnostic layer; Step Functions generate 10+ question types in parallel, cutting paper creation from hours to minutes.',
    color: '#f59e0b',
  },
  {
    title: 'SSO & CI/CD',
    subtitle:
      'Implemented OAuth2 SSO (Cognito, Google, Azure AD) for 100+ schools and Bitbucket Pipelines with parallel tests across 6+ microservices.',
    color: '#3b82f6',
  },
]

export default function WorkExperience() {
  return (
    <section id="work" className="py-12">
      <h2 className="mb-1 text-left text-lg font-medium text-[var(--heading)]">
        Work Experience
      </h2>
      <p className="mb-6 text-left text-sm text-[var(--muted)]">
        Backend Developer · Oaks Solutions Pvt Ltd · May 2025 – Present ·
        Hyderabad, India
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {bullets.map((item, i) => (
          <div
            key={i}
            className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4 pl-5 text-left"
            style={{ borderLeft: `3px solid ${item.color}` }}
          >
            <p className="text-base font-medium text-[var(--heading)]">{item.title}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
