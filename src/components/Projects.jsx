import ProjectThumb from './ProjectThumb'
import siyaImg from '../assets/siya.jpg'

const projects = [
  {
    title: 'Siya Edtech — Multi-LLM Question Generation',
    tagline:
      'AWS Step Functions fan out AI question generation across 19 formats in parallel.',
    tools: 'AWS Step Functions · Gemini · OpenAI · Claude',
    points: [
      'AI-powered assessment platform for Siya, a CBSE-aligned content publisher, inside a shared multi-tenant assessment API.',
      'A Step Functions state machine runs a parallel branch per question type — MCQ, Short Answer, Fill-in-the-Blank, Case-Based, Long Answer, Match-the-Pairs, and more, 19 in total.',
      'Each branch has its own retry and error handling so one failing question type never blocks the rest.',
      'A provider-agnostic content layer generates through Gemini, OpenAI, or Claude.',
    ],
    image: siyaImg,
    color: '#8b5cf6',
  },
  {
    title: 'PeekAZoo — Worksheet Scoring Pipeline',
    tagline:
      'QR-verified worksheet uploads scored automatically with Gemini vision OCR.',
    tools: 'AWS Lambda · S3 · SQS FIFO · Gemini Vision · QR Decoding',
    points: [
      'Event-driven pipeline for PeekAZoo, a pre-primary edtech product.',
      'S3 upload triggers feed SQS FIFO queues for ordered, reliable processing.',
      "A QR code embedded in the worksheet is decoded and validated against the assigned worksheet before scoring.",
      "Gemini vision OCR extracts and scores the learner's handwritten answers, replacing manual grading.",
    ],
    icon: 'peekazoo',
    color: '#14b8a6',
  },
  {
    title: 'BGR — Dumper Trip Card Digitization',
    tagline:
      'AI-powered OCR that turns handwritten mining trip cards into structured data.',
    tools: 'AWS Lambda · S3 · SQS FIFO · Gemini Vision',
    points: [
      'OCR pipeline for BGR that digitizes handwritten dumper trip cards from opencast coal mining operations.',
      'Gemini vision processes card images with a detailed extraction prompt tuned for handwriting variance.',
      'Handles shift-aware time conversion and OCR-error correction for vehicle IDs and meter readings.',
      'Extracted data is validated before being stored as structured trip records.',
    ],
    icon: 'bgr',
    color: '#f59e0b',
  },
  {
    title: 'Carpooling Web Application',
    tagline:
      'A ride-sharing platform for planning and managing shared commutes.',
    tools: 'React.js · Tailwind CSS · Node.js · Express.js · MongoDB · JWT',
    points: [
      'Ride management system for creating, editing, and deleting travel plans by origin, destination, and available seats.',
      'JWT-based authentication for secure login and signup.',
      'Responsive UI built with React.js and Tailwind CSS.',
    ],
    icon: 'carpool',
    color: '#3b82f6',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16">
      <h2 className="mb-6 text-left text-lg font-medium text-[var(--heading)]">
        Projects
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <div
            key={i}
            className="flex flex-col rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 text-left transition-colors hover:border-[var(--hover-color)]"
            style={{ '--hover-color': project.color }}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="mb-4 aspect-video w-full rounded-lg object-cover"
              />
            ) : (
              <ProjectThumb icon={project.icon} color={project.color} />
            )}
            <h3 className="mb-1 text-lg font-medium text-[var(--heading)]">
              {project.title}
            </h3>
            <p className="mb-2 text-base font-medium text-[var(--text)]">
              {project.tagline}
            </p>
            <p className="mb-3 text-xs font-medium" style={{ color: project.color }}>
              {project.tools}
            </p>
            <ul className="space-y-1.5 text-base leading-relaxed text-[var(--muted)]">
              {project.points.map((point, j) => (
                <li key={j} className="flex gap-2">
                  <span style={{ color: project.color }}>•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
