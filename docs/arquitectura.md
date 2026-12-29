# Arquitectura y decisiones técnicas

Visualizador de Física es una aplicación estática de React y TypeScript. Vite genera HTML, JavaScript, estilos y recursos locales en `dist/`. El navegador gestiona la navegación, la selección de etapas y los cambios de parámetros.

## Recorrido de una ficha

1. `src/problems/catalog.ts` reúne los módulos con resolución completa y determina el orden del catálogo. La disciplina se define en los metadatos de cada problema.
2. `src/app/navigation.ts` identifica la página por el fragmento de la URL. Un enlace como `#/problemas/caja-infinita` funciona al abrirlo directamente y admite el historial del navegador.
3. `src/pages/ProblemPage.tsx` presenta el enunciado y monta `Resolution`. Si la resolución integra el aparato junto al desarrollo, como en ambos módulos, el esquema conceptual se usa solo en el catálogo.
4. `src/components/Resolution.tsx` mantiene la etapa activa y los valores numéricos. Las columnas de desarrollo y visualización reciben el mismo conjunto de valores. Cambiar la etapa conserva los parámetros. Abrir otro problema inicializa los valores de ese módulo.
5. Las etapas de comparación dan más espacio a la visualización y sitúan sus parámetros junto al título cuando hay ancho suficiente. El modo de enfoque oculta el desarrollo matemático. En pantallas estrechas, los paneles se apilan, la navegación usa un selector de etapa y hay accesos para saltar entre la visualización y el desarrollo.

## Incorporar un problema

Crea una carpeta en `src/problems/`. Exporta sus metadatos y una ilustración conceptual mediante el contrato `Problem` de `types.ts`. Usa el estado `pending` durante el desarrollo. El registro del catálogo acepta módulos `ReadyProblem`.

Cuando se implemente la resolución, añade el modelo en un archivo TypeScript puro dentro del módulo y coloca sus pruebas junto a él. Define las unidades, el dominio válido y el tratamiento de los límites. Para el estado `ready`, proporciona al menos una etapa y la lista de parámetros, que puede estar vacía. Cada etapa tiene un identificador, título, componente de desarrollo y componente visual. Puede indicar qué parámetros mostrar. El componente visual puede actualizar los valores compartidos para aplicar restricciones o seleccionar valores permitidos.

El desarrollo puede utilizar `Equation` con expresiones TeX del módulo. Explica en texto sus variables y su interpretación. Una etapa puede utilizar un SVG, Canvas o componentes de presentación propios. Ambos paneles deben consultar el mismo modelo. Los rangos numéricos definen etiqueta, unidad cuando aplique, mínimo, máximo, incremento y valor inicial. Los controles especializados pueden desarrollarse dentro del módulo cuando el problema los requiera.

## Sistema visual y perspectivas

`src/styles.css` define la paleta oscura Grafito y los colores semánticos que comparten gráficas, ecuaciones y controles. `ConceptualFigure` compone los esquemas del catálogo y de los enunciados. `ScientificFigure` recibe contenido visual mediante `children` y ofrece un encabezado, una clasificación, un pie, acciones opcionales y un control de ampliación. Ambos comparten las clases `visual-frame` y `visual-viewport` para el marco y el área de representación.

El módulo de Atwood deriva un estado analítico del control de tiempo compartido. La lámina SVG, la escena 3D y las gráficas reciben datos de ese mismo estado. Las dos representaciones del aparato comparten la posición de los puntos de suspensión y el ángulo de giro calculados en `geometry.ts`. El selector muestra una perspectiva o ambas y conserva el instante. La escena de Three.js, React Three Fiber y Drei se importa bajo demanda y usa la lámina como alternativa si el navegador carece de WebGL 2 o pierde el contexto. D3 calcula escalas, marcas de ejes y trayectorias SVG a partir de muestras del modelo analítico.

`PerspectiveFigure` comparte el selector, el marco y la alternativa sin WebGL. `OrbitScene` comparte la cámara ortográfica y sus controles en los módulos 3D diferidos. En la caja infinita, la evolución analítica de un autoestado o dos componentes coherentes se evalúa en la misma posición y tiempo para los cortes SVG, las lecturas y la superficie. Los controles de derivación conservan sus láminas 2D y la exploración usa la superficie como gráfica de una función de posición y tiempo.

## Herramientas

| Necesidad | Decisión |
| --- | --- |
| Interfaz | React y TypeScript con un contrato común para las resoluciones del catálogo. |
| Diseño | Tailwind CSS y estilos compartidos para tipografía, colores, marcos de visualización, controles y disposición adaptable. Inter se sirve localmente y Lucide aporta iconos SVG. |
| Ecuaciones | El componente `Equation` usa KaTeX para generar HTML visual y MathML. La compilación incluye los estilos y las fuentes de KaTeX. |
| Diagramas y gráficas | SVG local con descripción accesible y controles HTML. La caja infinita sincroniza una sonda de posición entre dos curvas. Atwood comparte el instante entre la simulación y las gráficas. La reproducción avanza el tiempo con `requestAnimationFrame` y evalúa el modelo analítico en cada fotograma. |
| Navegación y publicación | Fragmentos de URL y `base: './'` en Vite. El mismo directorio compilado se puede servir desde la raíz o una subruta. GitHub Actions usa Node.js 24, instala las dependencias fijadas, ejecuta ESLint y las pruebas, y publica `dist/` en GitHub Pages tras compilar. |
| Calidad | ESLint, TypeScript estricto, Vitest y Testing Library. Las pruebas compartidas usan un módulo de prueba aislado del catálogo para verificar la sincronización. |

## Distribución

```text
src/app/          Navegación
src/components/   Interfaz compartida y estructura de resolución
src/pages/        Catálogo, ficha y contexto académico
src/problems/     Registro, tipos y dos módulos independientes
src/styles.css    Tipografía, colores, disposición y estados
public/           Icono de la aplicación y licencia de Inter
tests/            Pruebas de interfaz e integración
docs/             Alcance, arquitectura y validación de los modelos
.github/workflows/ Publicación en GitHub Pages por push a main o manual
```

## Referencias técnicas

- [Despliegue estático con Vite](https://vite.dev/guide/static-deploy.html)
- [Opciones de accesibilidad y renderizado de KaTeX](https://katex.org/docs/options.html)
- [Integración de Tailwind CSS con Vite](https://tailwindcss.com/docs/installation/using-vite)
