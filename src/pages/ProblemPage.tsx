import { ArrowLeft, BookOpen, Clock3 } from 'lucide-react'
import { DisciplineLabel, Status } from '../components/ProblemLabels'
import { Resolution } from '../components/Resolution'
import type { Problem } from '../problems/types'

export function ProblemPage({ problem }: { problem: Problem }) {
  return <article className="problem-page">
    <a className="back-link" href="#/"><ArrowLeft /> Volver al catálogo</a>
    <header className="detail-heading"><DisciplineLabel discipline={problem.discipline} />
      <h1>{problem.title}</h1><div className="detail-meta"><Status status={problem.status} />
        <span>{problem.priority ? 'Desarrollo prioritario' : 'Problema candidato'}</span></div>
    </header>
    <section className="statement panel">
      <div><BookOpen className="statement-icon" /><h2>Enunciado del problema</h2><p>{problem.statement}</p></div>
      <figure><problem.Illustration /><figcaption>Esquema conceptual</figcaption></figure>
    </section>
    {problem.status === 'ready' ? <Resolution problem={problem} /> :
      <section className="pending-notice"><span className="notice-icon"><Clock3 /></span><div><h2>Resolución pendiente</h2>
        <p>{problem.priority
          ? 'Está previsto incorporar la derivación matemática por etapas y los controles para variar los parámetros del sistema.'
          : 'La propuesta incluye el enunciado y un esquema conceptual. La incorporación de una resolución interactiva se evaluará en una fase posterior.'}</p>
      </div></section>}
  </article>
}
