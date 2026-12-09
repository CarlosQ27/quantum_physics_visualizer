import { ArrowUpRight } from 'lucide-react'
import { problemLink } from '../app/navigation'
import { DisciplineLabel } from '../components/ProblemLabels'
import { problems } from '../problems/catalog'

export function Catalog() {
  return <article className="catalog">
    <header className="catalog-intro">
      <div>
        <h1>Visualizador de Física</h1>
        <p>Explora dos sistemas físicos y relaciona cada paso matemático con su gráfica o simulación.</p>
      </div>
      <p className="course-context"><strong>Mecánica Cuántica para Computación</strong>
        <span>PF3129 · Universidad de Costa Rica</span></p>
    </header>
    <ul className="card-grid" aria-label="Problemas del catálogo">
      {problems.map(problem => <li className="problem-card" key={problem.id}>
        <figure className="card-preview"><problem.Illustration /><figcaption>Esquema conceptual</figcaption></figure>
        <div className="card-body">
          <DisciplineLabel discipline={problem.discipline} />
          <h2><a className="card-link" href={problemLink(problem.id)}>{problem.title}<ArrowUpRight aria-hidden="true" /></a></h2>
          <p>{problem.description}</p>
        </div>
      </li>)}
    </ul>
  </article>
}
