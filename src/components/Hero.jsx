import profile from '../assets/profile.jpg'

export default function Hero() {
  return (
    <section id="home" className="relative py-16 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-64 w-64 rounded-full bg-[var(--glow)]/30 blur-3xl" />

      <img
        src={profile}
        alt="Chandu Kotoju"
        className="mx-auto mb-6 aspect-square w-[20vw] min-w-20 max-w-40 rounded-full border-2 border-[var(--accent)]/50 object-cover"
      />

      <p className="text-sm font-medium text-[var(--glow)]">who am I?</p>

      <h1 className="mt-2 text-3xl font-medium text-[var(--heading)] sm:text-4xl">
        Chandu <span className="text-[var(--accent)]">Kotoju</span>
      </h1>

      <h2 className="mt-8 text-xl text-[var(--heading)]">
        I'm a Full Stack Developer
        <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-[var(--accent)] align-middle" />
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)]">
        Full Stack Developer with 1+ year of experience and strong
        proficiency in backend development — building scalable serverless
        microservices on AWS (Lambda, API Gateway, SQS, Step Functions),
        Node.js, multi-LLM integration (Gemini, OpenAI, Claude), and
        cloud-native authentication (OAuth2, JWT, Azure AD). Also
        knowledgeable in frontend development with React, building
        production-grade edtech platforms with AI-powered automation and
        clean architecture.
      </p>

      <a
        href="/chandu-kotoju-resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        View Resume
      </a>
    </section>
  )
}
