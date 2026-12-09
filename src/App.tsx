import { useState } from 'react'
import { useRoute } from './app/navigation'
import { Shell } from './components/Shell'
import { Catalog, type Filter } from './pages/Catalog'
import { ProblemPage } from './pages/ProblemPage'
import { Project } from './pages/Project'

export function App() {
  const route = useRoute()
  const [filter, setFilter] = useState<Filter>('all')
  return <Shell route={route}>
    {route.page === 'catalog' && <Catalog filter={filter} onFilter={setFilter} />}
    {route.page === 'problem' && <ProblemPage key={route.problem.id} problem={route.problem} />}
    {route.page === 'project' && <Project />}
    {route.page === 'missing' && <section className="panel"><h1>Página no encontrada</h1>
      <p>Comprueba la dirección o selecciona un problema en el catálogo.</p><a className="text-link" href="#/">Volver al catálogo</a></section>}
  </Shell>
}
