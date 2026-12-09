import { BookOpen, GraduationCap, Layers3 } from 'lucide-react'

export function Project() {
  return <article className="project-page">
    <header className="detail-heading"><div className="page-eyebrow"><GraduationCap /> PF3129</div>
      <h1>Sobre el proyecto</h1>
      <p>El Visualizador de Física es el trabajo final del curso PF3129 — Mecánica Cuántica para Computación. El curso forma parte de la Maestría Académica en Computación e Informática de la Universidad de Costa Rica.</p>
    </header>
    <section className="panel"><BookOpen className="statement-icon" /><h2>Objetivo educativo</h2>
      <p>El objetivo es que quienes estudian computación puedan explicar qué representa cada variable, seguir los pasos de una derivación y relacionar las ecuaciones con el comportamiento del sistema físico.</p></section>
    <section className="panel"><Layers3 className="statement-icon" /><h2>Alcance de esta versión</h2>
      <p>El catálogo reúne los enunciados y esquemas conceptuales de cinco problemas. La primera resolución prevista es la de la partícula en una caja de potencial infinito. La segunda es la de la máquina de Atwood mediante el formalismo hamiltoniano.</p>
      <a className="text-link" href="#/">Consultar el catálogo <span aria-hidden="true">→</span></a>
    </section>
  </article>
}
