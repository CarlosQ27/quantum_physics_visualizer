# Visualizador de Física

Proyecto de portafolio de ingeniería de software y visualización científica, desarrollado a partir del trabajo final de PF3129, Mecánica Cuántica para Computación, en la Universidad de Costa Rica. La aplicación relaciona el desarrollo matemático de dos sistemas físicos con visualizaciones interactivas para interpretar sus resultados.

**Autor** · Carlos Andrés Quesada Estrada

[Usar la aplicación en GitHub Pages](https://carlosq27.github.io/quantum_physics_visualizer/) sin instalación.

## Problemas implementados

- **Partícula en una caja de potencial infinito.** Diez etapas recorren la ecuación de Schrödinger, las condiciones de frontera, la cuantización de la energía y la normalización. Las gráficas permiten explorar los niveles de energía, los nodos de la función de onda y la probabilidad de encontrar la partícula en un intervalo.
- **Máquina de Atwood mediante el formalismo hamiltoniano.** Cuatro etapas presentan la restricción de la cuerda, la construcción del hamiltoniano, las ecuaciones de Hamilton y la conservación de la energía. La simulación analítica permite variar las masas y recorrer el movimiento con gráficas sincronizadas de desplazamiento, energía y espacio de fases.

## Funcionalidades

- Catálogo en español con enlaces directos a cada problema, enunciados y esquemas conceptuales.
- Resoluciones paso a paso con ecuaciones en MathML y controles de parámetros que actualizan el desarrollo y las visualizaciones.
- Navegación por teclado, disposición adaptable a pantallas estrechas y modo de enfoque para ampliar el espacio de la visualización.
- Interfaz oscura con la paleta Grafito y colores semánticos para las series de datos.

## Tecnologías

React y TypeScript para la aplicación, Vite para la compilación, Tailwind CSS y CSS propio para los estilos, KaTeX para las ecuaciones y SVG para las visualizaciones. Las pruebas utilizan Vitest y Testing Library. GitHub Actions publica el sitio estático en GitHub Pages.

## Ejecución local

Se requiere Node.js 24 con npm y un navegador web actualizado. Ejecute estos comandos desde la carpeta que contiene `package.json`.

```sh
npm ci
npm run dev
```

Abra la dirección que Vite indique en la terminal. Pulse Ctrl+C para detener el servidor.

Para generar la compilación de producción, ejecute `npm run build`. El sitio se genera en `dist/` y se puede revisar localmente con `npm run preview`.

Para ejecutar las pruebas, use `npm test`. Para revisar el código con ESLint, use `npm run lint`.

## Estructura del código

- `src/app/` y `src/pages/` contienen la navegación y las páginas del catálogo, las fichas y el proyecto.
- `src/components/` y `src/styles.css` reúnen los componentes y estilos compartidos.
- `src/problems/` contiene el catálogo y los módulos `infinite-well/` y `atwood/`, cada uno con su modelo, desarrollo, visualizaciones y pruebas unitarias.
- `tests/` contiene las pruebas de interfaz e integración.

La documentación incluye la [guía de instalación en texto plano](README.txt), el [alcance final](docs/alcance.md), la [arquitectura](docs/arquitectura.md) y los modelos físicos de la [caja infinita](docs/caja-infinita.md) y la [máquina de Atwood](docs/atwood.md), con su validación y bibliografía.
