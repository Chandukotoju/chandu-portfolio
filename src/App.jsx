import Header from './components/Header'
import Hero from './components/Hero'
import WorkExperience from './components/WorkExperience'
import Projects from './components/Projects'
import LeetCode from './components/LeetCode'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen text-[var(--text)] overflow-hidden">
      <Header />
      <div className="relative mx-auto max-w-[1120px] px-6 pt-20">
        <Hero />
        <WorkExperience />
        <Projects />
        <LeetCode />
        <Contact />
      </div>
    </div>
  )
}
