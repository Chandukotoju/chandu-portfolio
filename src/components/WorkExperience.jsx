const bullets = [
  {
    title: 'Serverless Microservices Platform',
    subtitle:
      'Architected a multi-tenant platform on AWS Lambda & API Gateway for PeekAZoo, supporting thousands of learners.',
    color: '#8b5cf6',
  },
  {
    title: 'AI-Powered Worksheet Scoring',
    subtitle:
      'Built an event-driven pipeline using S3 triggers, SQS FIFO queues, and AWS Textract, replacing manual OCR evaluation.',
    color: '#14b8a6',
  },
  {
    title: 'Multi-LLM Content Generation',
    subtitle:
      'Integrated Gemini, OpenAI, and Claude behind a provider-agnostic abstraction layer for lesson plan generation.',
    color: '#f59e0b',
  },
  {
    title: 'SSO & CI/CD',
    subtitle:
      'Implemented multi-provider OAuth2 (Google, Azure AD) and Bitbucket Pipelines across 6+ microservices.',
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
