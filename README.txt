VISUALIZADOR DE FÍSICA
PF3129 · Mecánica Cuántica para Computación · Universidad de Costa Rica

Instalación, ejecución y compilación
-----------------------------------
Use Node.js 24 con npm y un navegador actualizado. Si usa nvm, ejecute
«nvm install» y «nvm use» en la raíz del repositorio.

Desde la raíz, ejecute los siguientes comandos:

  npm ci           Instala las dependencias fijadas en package-lock.json
  npm run dev      Inicia el servidor de desarrollo
  npm run build    Comprueba TypeScript y genera el sitio en dist/
  npm run preview  Sirve la compilación de dist/ por HTTP en local

Para dev y preview, abra la dirección que Vite indique en la terminal.
Para detener cualquiera de los servidores, pulse Ctrl+C.

Para verificar el proyecto, ejecute «npm run lint» y «npm test».

Uso
---
El catálogo muestra los dos problemas de esta versión. Cada ficha incluye
un enunciado, un esquema conceptual y una resolución interactiva. El selector
de la barra superior permite usar el tema claro, el oscuro o el del sistema.

- Partícula en una caja de potencial infinito, con diez etapas y gráficas
  de onda, densidad y energía. En la exploración, el control de posición
  y los botones de nodos sincronizan las lecturas de ambas curvas:
  #/problemas/caja-infinita
- Máquina de Atwood, con cuatro etapas, una simulación analítica y una
  gráfica del espacio de fases. El control de tiempo y los botones de
  reproducción sincronizan las masas, las gráficas y sus lecturas:
  #/problemas/maquina-de-atwood

Para abrir una ficha directamente, añada el fragmento al final de la URL
del visualizador.

GitHub Pages
------------
1. En Settings > Pages, elija GitHub Actions como origen del despliegue.
2. Suba los cambios a main. Cada push a main ejecutará el flujo «Publicar
   en GitHub Pages», que instala, verifica, compila y publica dist/.
3. Para volver a publicar manualmente, abra el flujo en Actions y use
   Run workflow con la rama main.

La dirección prevista para el sitio es
https://carlosq27.github.io/quantum_physics_visualizer/

El flujo muestra la URL publicada cuando termina el despliegue. Puede
añadir cualquiera de las rutas por fragmento de la sección Uso.

Consulte docs/alcance.md y docs/arquitectura.md para el alcance y la
estructura. Los modelos y sus fuentes están en docs/caja-infinita.md y
docs/atwood.md.
