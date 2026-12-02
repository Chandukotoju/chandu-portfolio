export default function Education() {
  return (
    <section id="education" className="py-12 text-left">
      <h2 className="mb-6 text-lg font-medium text-[var(--heading)]">Education</h2>
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4 pl-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-base font-medium text-[var(--heading)]">
            Kakatiya University College of Engineering and Technology
          </p>
          <p className="text-sm text-[var(--muted)]">June 2020 – May 2024</p>
        </div>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Bachelor of Technology (B.Tech) · CGPA 8.5/10 · Warangal, Telangana
        </p>
      </div>
    </section>
  )
}
