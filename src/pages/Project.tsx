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
      <p>Esta versión incluye dos resoluciones interactivas. La partícula en una caja de potencial infinito presenta los estados estacionarios, los niveles de energía y la probabilidad de posición. La máquina de Atwood deriva el movimiento de dos masas mediante el formalismo hamiltoniano y muestra su trayectoria en el espacio de fases.</p>
      <a className="text-link" href="#/">Consultar el catálogo <span aria-hidden="true">→</span></a>
    </section>
  </article>
}
