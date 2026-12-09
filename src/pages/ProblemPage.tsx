import { ArrowLeft, BookOpen } from 'lucide-react'
import { DisciplineLabel } from '../components/ProblemLabels'
import { Resolution } from '../components/Resolution'
import type { ReadyProblem } from '../problems/types'

export function ProblemPage({ problem }: { problem: ReadyProblem }) {
  return <article className="problem-page">
    <a className="back-link" href="#/"><ArrowLeft /> Volver al catálogo</a>
    <header className="detail-heading"><DisciplineLabel discipline={problem.discipline} />
      <h1>{problem.title}</h1>
    </header>
    <section className="statement panel">
      <div><BookOpen className="statement-icon" /><h2>Enunciado del problema</h2><p>{problem.statement}</p></div>
      <figure><problem.Illustration /><figcaption>Esquema conceptual</figcaption></figure>
    </section>
    <Resolution problem={problem} />
  </article>
}
