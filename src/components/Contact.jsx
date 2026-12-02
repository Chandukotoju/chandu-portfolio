export default function Contact() {
  return (
    <section id="contact" className="py-16 text-left">
      <h2 className="mb-3 text-lg font-medium text-[var(--heading)]">Contact</h2>
      <p className="max-w-md text-base leading-relaxed text-[var(--muted)]">
        I'm currently looking to join a cross-functional team that values
        clean architecture and AI-powered automation as much as I do.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <a
          href="mailto:chandukotoju7@gmail.com"
          className="rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--heading)]"
        >
          chandukotoju7@gmail.com
        </a>
        <a
          href="https://github.com/Chandukotoju"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--heading)]"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/chandukotoju"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-[var(--text)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--heading)]"
        >
          LinkedIn
        </a>
      </div>
      <p className="mt-4 text-xs text-[var(--muted)]">
        +91-8519859823 · Hyderabad, Telangana, India
      </p>
    </section>
  )
}
