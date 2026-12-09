import { Activity, ArrowUpRight } from 'lucide-react'
import { problemLink } from '../app/navigation'
import { DisciplineLabel, Status } from '../components/ProblemLabels'
import { problems } from '../problems/catalog'
import type { Discipline, Problem } from '../problems/types'
import surface from '../assets/surface.svg'

export type Filter = 'all' | Discipline
const filters: readonly { id: Filter; label: string }[] = [
  { id: 'all', label: 'Todos' }, { id: 'quantum', label: 'Cuántica' },
  { id: 'classical', label: 'Clásica' }, { id: 'mathematics', label: 'Física matemática' },
]

function ProblemCard({ problem }: { problem: Problem }) {
  return <li className="problem-card">
    <problem.Illustration />
    <div className="card-body"><DisciplineLabel discipline={problem.discipline} />
      <h3>{problem.title}</h3><p>{problem.description}</p>
    </div>
    <div className="card-footer"><Status status={problem.status} />
      <a className="card-link" href={problemLink(problem.id)}>Ver ficha<span className="sr-only"> de {problem.title}</span> <ArrowUpRight /></a>
    </div>
  </li>
}

export function Catalog({ filter, onFilter }: { filter: Filter; onFilter: (value: Filter) => void }) {
  const visible = problems.filter(problem => filter === 'all' || filter === problem.discipline)
  return <>
    <header className="hero">
      <div className="hero-copy">
        <div className="hero-kicker"><Activity />
          <span>PF3129 — Mecánica Cuántica para Computación, Universidad de Costa Rica</span>
        </div>
        <h1>Visualización interactiva de <span>problemas físicos</span></h1>
        <p>Explora la resolución matemática de problemas de mecánica clásica y cuántica mediante explicaciones paso a paso, gráficos interactivos y simulaciones que permiten comprender el significado físico de las ecuaciones.</p>
      </div>
      <img className="hero-surface" src={surface} alt="" />
    </header>
    <section className="catalog-section" aria-labelledby="catalog-heading">
      <div className="section-heading"><h2 id="catalog-heading">Catálogo de problemas</h2>
        <span className="result-count" aria-live="polite" aria-atomic="true">{visible.length} {visible.length === 1 ? 'problema' : 'problemas'}</span>
      </div>
      <div className="filters" role="group" aria-label="Filtrar por disciplina">
        {filters.map(item => <button key={item.id} aria-pressed={filter === item.id} onClick={() => onFilter(item.id)}>{item.label}</button>)}
      </div>
      <ul className="card-grid">{visible.map(problem => <ProblemCard key={problem.id} problem={problem} />)}</ul>
    </section>
  </>
}
