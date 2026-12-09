# Visualizador de Física

Este repositorio contiene el trabajo final de PF3129, Mecánica Cuántica para Computación, de la Universidad de Costa Rica. Consulta `docs/alcance.md` para conocer las prioridades y `docs/arquitectura.md` para integrar un problema.

## Producto y rigor científico

- Escribe en español todos los textos visibles, nombres accesibles, ayudas, mensajes y etiquetas de ejes y controles. Los identificadores técnicos pueden escribirse en inglés.
- Relaciona cada paso matemático con una explicación física. Define variables, dominio, unidades, condiciones de frontera y supuestos antes de utilizar el modelo.
- Distingue y rotula esquemas conceptuales, gráficas calculadas y simulaciones. Sustenta el contenido científico en fuentes consultadas y verificables.
- Marca los módulos incompletos como `pending`. Habilita la resolución cuando estén listas sus etapas, modelo, visualizaciones y pruebas.
- La partícula en una caja de potencial infinito es el siguiente desarrollo completo. La máquina de Atwood tiene segunda prioridad. La incorporación de los otros tres problemas queda por evaluar.

## Implementación

- Mantén la aplicación estática y ejecutable en el navegador, con recursos locales y enlaces compatibles con una subruta de GitHub Pages.
- Añade cada problema en `src/problems/<módulo>/` y regístralo en `catalog.ts`. Conserva los identificadores públicos al editar títulos o descripciones.
- Mantén los cálculos en funciones TypeScript puras dentro del módulo. Comparte los mismos parámetros y resultados entre explicaciones y diagramas.
- Usa los componentes de `src/components/` para etapas, ecuaciones y controles. Las visualizaciones específicas pertenecen al problema. Reutiliza los estilos y colores de `src/styles.css`.
- Conserva navegación por teclado, etiquetas accesibles, MathML, unidades visibles y disposición de dos columnas cuando haya espacio.

## Verificación y entrega

Usa Node.js 24 y las versiones fijadas en `package-lock.json`. Ejecuta `npm ci`, `npm run lint`, `npm test` y `npm run build` para verificar una instalación limpia. Para cambios de interfaz, comprueba también la navegación, los enlaces directos y la vista móvil en el navegador.

Al incorporar un modelo numérico, contrasta resultados con casos analíticos o referencias verificadas. Prueba el dominio permitido, sus extremos, las unidades y las propiedades físicas que correspondan. Documenta las tolerancias numéricas empleadas.

Conserva `README.txt` como guía de instalación y ejecución. Actualiza el alcance cuando un módulo pase a estar disponible. Los commits, pushes y despliegues requieren una solicitud explícita.
