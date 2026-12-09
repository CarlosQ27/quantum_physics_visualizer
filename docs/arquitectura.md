# Arquitectura y decisiones técnicas

Visualizador de Física es una aplicación estática de React y TypeScript. Vite genera HTML, JavaScript, estilos y recursos locales en `dist/`. El navegador gestiona la navegación, la selección de etapas y los cambios de parámetros.

## Recorrido de una ficha

1. `src/problems/catalog.ts` reúne los módulos con resolución completa y determina el orden del catálogo. La disciplina se define en los metadatos de cada problema.
2. `src/app/navigation.ts` identifica la página por el fragmento de la URL. Un enlace como `#/problemas/caja-infinita` funciona al abrirlo directamente y admite el historial del navegador.
3. `src/pages/ProblemPage.tsx` presenta el enunciado y el esquema conceptual y monta `Resolution`.
4. `src/components/Resolution.tsx` mantiene la etapa activa y los valores numéricos. Las columnas de desarrollo y visualización reciben el mismo conjunto de valores. Cambiar la etapa conserva los parámetros. Abrir otro problema inicializa los valores de ese módulo.
5. Las etapas de comparación dan más espacio a la visualización y sitúan sus parámetros junto al título cuando hay ancho suficiente. El modo de enfoque oculta el desarrollo matemático. En pantallas estrechas, los paneles se apilan, la navegación usa un selector de etapa y hay accesos para saltar entre la visualización y el desarrollo.

## Incorporar un problema

Crea una carpeta en `src/problems/`. Exporta sus metadatos y una ilustración conceptual mediante el contrato `Problem` de `types.ts`. Usa el estado `pending` durante el desarrollo. El registro del catálogo acepta módulos `ReadyProblem`.

Cuando se implemente la resolución, añade el modelo en un archivo TypeScript puro dentro del módulo y coloca sus pruebas junto a él. Define las unidades, el dominio válido y el tratamiento de los límites. Para el estado `ready`, proporciona al menos una etapa y la lista de parámetros, que puede estar vacía. Cada etapa tiene un identificador, título, componente de desarrollo y componente visual. Puede indicar qué parámetros mostrar. El componente visual puede actualizar los valores compartidos para aplicar restricciones o seleccionar valores permitidos.

El desarrollo puede utilizar `Equation` con expresiones TeX del módulo. Explica en texto sus variables y su interpretación. Una etapa puede utilizar un SVG, Canvas o componentes de presentación propios. Ambos paneles deben consultar el mismo modelo. Los rangos numéricos definen etiqueta, unidad cuando aplique, mínimo, máximo, incremento y valor inicial. Los controles especializados pueden desarrollarse dentro del módulo cuando el problema los requiera.

## Herramientas

| Necesidad | Decisión |
| --- | --- |
| Interfaz | React y TypeScript con un contrato común para las resoluciones del catálogo. |
| Diseño | Tailwind CSS y estilos compartidos para tipografía, colores, tarjetas, controles y disposición adaptable. Inter se sirve localmente y Lucide aporta iconos SVG. `ThemeControl` permite elegir entre Claro, Oscuro y Sistema, y guarda la preferencia en el navegador. Los estilos aplican el esquema activo también a las visualizaciones. |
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
