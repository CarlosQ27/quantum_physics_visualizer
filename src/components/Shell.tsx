import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Activity, BookOpen, ChevronRight, GraduationCap, Grid2X2, Info, Landmark, Menu, Orbit, X } from 'lucide-react'
import { problemLink, type readRoute } from '../app/navigation'
import { problems } from '../problems/catalog'

type Route = ReturnType<typeof readRoute>

function Brand() {
  return <a className="brand" href="#/" aria-label="Visualizador de Física, catálogo">
    <img src={import.meta.env.BASE_URL + 'visualizador.svg'} alt="" width="39" height="39" />
    <span>Visualizador de Física</span>
  </a>
}

function Navigation({ route }: { route: Route }) {
  return <nav aria-label="Navegación principal" className="side-navigation">
    <div className="nav-group">
      <h2>Navegación</h2>
      <a href="#/" aria-current={route.page === 'catalog' ? 'page' : undefined}><Grid2X2 /> Catálogo</a>
      <a href="#/proyecto" aria-current={route.page === 'project' ? 'page' : undefined}><Info /> Sobre el proyecto</a>
    </div>
    <div className="nav-group">
      <h2>Problemas prioritarios</h2>
      {problems.filter(problem => problem.priority).map(problem => <a key={problem.id} href={problemLink(problem.id)}
        aria-current={route.page === 'problem' && route.problem.id === problem.id ? 'page' : undefined}>
        {problem.discipline === 'quantum' ? <Activity /> : <Orbit />} {problem.shortTitle}
      </a>)}
    </div>
  </nav>
}

function Institution() {
  return <div className="institution"><span className="institution-icon"><Landmark /></span>
    <div><strong>Universidad de Costa Rica</strong><span>Mecánica Cuántica para Computación</span></div>
  </div>
}

export function Shell({ route, children }: { route: Route; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const title = route.page === 'problem' ? route.problem.shortTitle : {
    catalog: 'Catálogo', project: 'Sobre el proyecto', missing: 'Página no encontrada',
  }[route.page]
  const routeKey = route.page === 'problem' ? problemLink(route.problem.id) : route.page
  const previousRoute = useRef(routeKey)
  useEffect(() => {
    document.title = title + ' · Visualizador de Física'
    if (previousRoute.current !== routeKey) {
      if (dialog.current?.open) dialog.current.close()
      main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
    previousRoute.current = routeKey
  }, [title, routeKey])

  return <div className="app-shell">
    <a className="skip-link" href="#contenido" onClick={event => { event.preventDefault(); main.current?.focus() }}>Saltar al contenido</a>
    <aside className="sidebar"><Brand /><Navigation route={route} /><Institution /></aside>
    <div className="workspace">
      <header className="topbar">
        <div className="mobile-head"><button className="icon-button" aria-label="Abrir navegación"
          aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu /></button><Brand /></div>
        <nav aria-label="Ruta de navegación" className="breadcrumb">
          <BookOpen /><a href="#/">Inicio</a><ChevronRight />
          {route.page === 'problem' && <><a href="#/">Catálogo</a><ChevronRight /></>}
          <span aria-current="page">{title}</span>
        </nav>
        <span className="course-code"><GraduationCap /> PF3129</span>
      </header>
      <main id="contenido" ref={main} tabIndex={-1}><div className="page-content">{children}</div></main>
    </div>
    <dialog ref={dialog} aria-label="Menú de navegación" className="mobile-drawer"
      onClick={event => {
        if (event.target === dialog.current || (event.target instanceof Element && event.target.closest('a'))) dialog.current?.close()
      }}>
      <div className="drawer-inner"><div className="flex items-center justify-between"><Brand />
        <button className="icon-button" aria-label="Cerrar navegación" onClick={() => dialog.current?.close()}><X /></button>
      </div><Navigation route={route} /><Institution /></div>
    </dialog>
  </div>
}
