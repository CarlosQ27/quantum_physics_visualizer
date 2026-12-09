# Arquitectura y decisiones técnicas

Visualizador de Física es una aplicación estática de React y TypeScript. Vite genera HTML, JavaScript, estilos y recursos locales en `dist/`. El navegador gestiona la navegación, la selección de etapas y los cambios de parámetros.

## Recorrido de una ficha

1. `src/problems/catalog.ts` reúne los módulos y determina el orden del catálogo. La prioridad y la disciplina se definen en los metadatos de cada problema.
2. `src/app/navigation.ts` identifica la página por el fragmento de la URL. Un enlace como `#/problemas/caja-infinita` funciona al abrirlo directamente y admite el historial del navegador.
3. `src/pages/ProblemPage.tsx` presenta el enunciado y el esquema conceptual. Un problema pendiente muestra su estado. Un problema disponible monta `Resolution`.
4. `src/components/Resolution.tsx` mantiene la etapa activa y los valores numéricos. Las columnas de desarrollo y visualización reciben el mismo conjunto de valores. Cambiar la etapa conserva los parámetros. Abrir otro problema inicializa una sesión con los valores de ese módulo.

## Incorporar un problema

Crea una carpeta en `src/problems/`. Exporta sus metadatos y una ilustración conceptual, utilizando el contrato `Problem` de `types.ts`. Añade el módulo al catálogo. La rama `pending` permite publicar una ficha desde que existe un enunciado.

Cuando se implemente la resolución, añade el modelo en un archivo TypeScript puro dentro del módulo y coloca sus pruebas junto a él. Define las unidades, el dominio válido y el tratamiento de los límites. Para el estado `ready`, proporciona al menos una etapa y la lista de parámetros, que puede estar vacía. Cada etapa tiene un identificador, título, componente de desarrollo y componente visual.

El desarrollo puede utilizar `Equation` con expresiones TeX del módulo. Explica en texto sus variables y su interpretación. Una etapa puede utilizar un SVG, Canvas o componentes de presentación propios. Ambos paneles deben consultar el mismo modelo. Los rangos numéricos definen etiqueta, unidad cuando aplique, mínimo, máximo, incremento y valor inicial. Los controles especializados pueden desarrollarse dentro del módulo cuando el problema los requiera.

## Herramientas

| Necesidad | Decisión |
| --- | --- |
| Interfaz | React y TypeScript con contratos explícitos para los estados pendiente y disponible. |
| Diseño | Tailwind CSS y estilos compartidos para tipografía, colores, tarjetas, controles y disposición responsiva. DM Sans se sirve localmente y Lucide aporta iconos SVG. |
| Ecuaciones | KaTeX genera presentación visual y MathML. El componente y sus fuentes entran en la compilación cuando un módulo lo utiliza. |
| Diagramas | SVG local con descripción accesible. La superficie de portada es una ilustración decorativa. La elección de una biblioteca para gráficas numéricas queda abierta hasta conocer las necesidades de la primera resolución. |
| Navegación y publicación | Fragmentos de URL y `base: './'` en Vite. El mismo directorio compilado se puede servir desde la raíz o una subruta. |
| Calidad | ESLint, TypeScript estricto, Vitest y Testing Library. Las pruebas compartidas usan un módulo de prueba aislado del catálogo para verificar la sincronización. |

## Distribución

```text
src/app/          Navegación
src/assets/       Ilustración de la portada
src/components/   Interfaz compartida y estructura de resolución
src/pages/        Catálogo, ficha y contexto académico
src/problems/     Registro, tipos y cinco módulos independientes
src/styles.css    Tipografía, colores, disposición y estados
public/           Icono de la aplicación
tests/            Pruebas de integración de la primera fase
docs/             Alcance y arquitectura
.github/workflows/ Flujo manual para GitHub Pages
```

## Referencias técnicas

- [Despliegue estático con Vite](https://vite.dev/guide/static-deploy.html)
- [Opciones de accesibilidad y renderizado de KaTeX](https://katex.org/docs/options.html)
- [Integración de Tailwind CSS con Vite](https://tailwindcss.com/docs/installation/using-vite)
