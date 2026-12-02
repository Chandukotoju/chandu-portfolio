const groups = [
  { label: 'Languages', items: ['JavaScript', 'Python'] },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'OAuth2', 'RBAC', 'OpenAPI/Swagger'],
  },
  { label: 'Frontend', items: ['React.js', 'Tailwind CSS', 'HTML', 'CSS'] },
  {
    label: 'Databases',
    items: ['MongoDB', 'DocumentDB', 'Mongoose ODM', 'Redis', 'PostgreSQL', 'MySQL'],
  },
  {
    label: 'AI / LLM',
    items: ['Gemini API', 'OpenAI API', 'Claude API', 'AWS Textract', 'Prompt Engineering'],
  },
  {
    label: 'Cloud & Architecture',
    items: [
      'AWS Lambda',
      'API Gateway',
      'S3',
      'SQS',
      'Step Functions',
      'Cognito',
      'CloudFront',
      'SES',
      'CloudWatch',
      'Serverless',
      'Microservices',
      'Event-Driven Architecture',
    ],
  },
  {
    label: 'DevOps & Tools',
    items: ['Git', 'Bitbucket Pipelines', 'Docker', 'AWS SAM', 'ESLint', 'Mocha/NYC'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-12 text-left">
      <h2 className="mb-6 text-lg font-medium text-[var(--heading)]">Skills</h2>
      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.label} className="sm:flex sm:gap-4">
            <p className="mb-2 shrink-0 text-sm font-medium text-[var(--heading)] sm:mb-0 sm:w-44 sm:pt-1">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] px-3 py-1 text-sm text-[var(--text)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
