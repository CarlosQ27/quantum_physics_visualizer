import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Atom, CircleDot, Grid2x2, Info, Menu, Waves, X } from 'lucide-react'
import { problemLink, type readRoute } from '../app/navigation'
import { problems } from '../problems/catalog'

type Route = ReturnType<typeof readRoute>

function Brand() {
  return <a className="brand" href="#/" aria-label="Visualizador de Física, catálogo">
    <span className="brand-mark"><Atom aria-hidden="true" /></span>
    <span>Visualizador de Física</span>
  </a>
}

function Navigation({ route }: { route: Route }) {
  return <nav aria-label="Navegación principal" className="side-navigation">
    <a href="#/" aria-current={route.page === 'catalog' ? 'page' : undefined}>
      <Grid2x2 aria-hidden="true" /> Catálogo
    </a>
    <ul className="module-navigation" aria-label="Problemas">
      {problems.map(problem => {
        const Icon = problem.discipline === 'quantum' ? Waves : CircleDot
        return <li key={problem.id}><a href={problemLink(problem.id)}
          aria-current={route.page === 'problem' && route.problem.id === problem.id ? 'page' : undefined}>
          <Icon aria-hidden="true" /> {problem.shortTitle}
        </a></li>
      })}
    </ul>
    <a href="#/proyecto" aria-current={route.page === 'project' ? 'page' : undefined}>
      <Info aria-hidden="true" /> Sobre el proyecto
    </a>
  </nav>
}

export function Shell({ route, children }: { route: Route; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const title = route.page === 'problem' ? route.problem.shortTitle : {
    catalog: 'Catálogo', project: 'Sobre el proyecto', missing: 'Página no encontrada',
  }[route.page]
  const routeKey = route.page === 'problem' ? problemLink(route.problem.id) : route.page
  const previousRoute = useRef(routeKey)
  const desktopNavigation = useRef<HTMLElement>(null)
  useEffect(() => {
    document.title = title + ' · Visualizador de Física'
    if (previousRoute.current !== routeKey) {
      if (dialog.current?.open) dialog.current.close()
      main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
    previousRoute.current = routeKey
  }, [title, routeKey])

  useEffect(() => {
    const sidebar = desktopNavigation.current
    if (!sidebar || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      if (sidebar.offsetWidth > 0 && dialog.current?.open) {
        dialog.current.close()
        const currentLink = sidebar.querySelector<HTMLAnchorElement>('nav [aria-current="page"]')
        if (currentLink) currentLink.focus()
        else main.current?.focus()
      }
    })
    observer.observe(sidebar)
    return () => observer.disconnect()
  }, [])

  return <div className="app-shell">
    <a className="skip-link" href="#contenido" onClick={event => { event.preventDefault(); main.current?.focus() }}>Saltar al contenido</a>
    <aside className="sidebar" ref={desktopNavigation}>
      <Brand />
      <Navigation route={route} />
    </aside>
    <header className="topbar">
      <Brand />
      <button className="icon-button mobile-menu" aria-label="Abrir navegación"
        aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu aria-hidden="true" /></button>
    </header>
    <main id="contenido" ref={main} tabIndex={-1}><div className="page-content">{children}</div></main>
    <dialog ref={dialog} aria-label="Menú de navegación" className="mobile-drawer"
      onClick={event => {
        if (event.target === dialog.current || (event.target instanceof Element && event.target.closest('a'))) dialog.current?.close()
      }}>
      <div className="drawer-inner"><div className="flex items-center justify-between"><Brand />
        <button className="icon-button" aria-label="Cerrar navegación" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
      </div><Navigation route={route} /></div>
    </dialog>
  </div>
}
