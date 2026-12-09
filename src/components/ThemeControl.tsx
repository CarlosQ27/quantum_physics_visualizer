import { useState } from 'react'
import { ChevronDown, Monitor, Moon, Sun } from 'lucide-react'

const storageKey = 'visualizador-tema'
type Theme = 'system' | 'light' | 'dark'

function storedTheme(): Theme {
  try {
    const value = localStorage.getItem(storageKey)
    if (value === 'light' || value === 'dark') return value
  } catch {
    // La interfaz también funciona cuando el navegador restringe el almacenamiento.
  }
  return 'system'
}

export function ThemeControl() {
  const [theme, setTheme] = useState(storedTheme)
  const Icon = { light: Sun, dark: Moon, system: Monitor }[theme]

  function selectTheme(value: Theme) {
    setTheme(value)
    document.documentElement.dataset.theme = value
    try {
      localStorage.setItem(storageKey, value)
    } catch {
      // El tema sigue activo durante la visita.
    }
  }

  return <div className="theme-control">
    <Icon aria-hidden="true" />
    <select aria-label="Tema de la interfaz" value={theme} onChange={event => selectTheme(event.currentTarget.value as Theme)}>
      <option value="system">Sistema</option>
      <option value="light">Claro</option>
      <option value="dark">Oscuro</option>
    </select>
    <ChevronDown className="select-chevron" aria-hidden="true" />
  </div>
}
