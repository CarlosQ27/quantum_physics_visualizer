VISUALIZADOR DE FÍSICA
PF3129 · Mecánica Cuántica para Computación · Universidad de Costa Rica

Instalación y ejecución local
----------------------------
Requisito recomendado: Node.js 24 con npm. Si usa nvm, ejecute
«nvm install» y «nvm use» desde la carpeta que contiene package.json.

1. Abra una terminal en la raíz del repositorio.
2. Instale las dependencias fijadas en el proyecto:
   npm ci
3. Inicie el servidor de desarrollo:
   npm run dev
4. Abra la dirección que Vite imprima en la terminal, normalmente
   http://localhost:5173/. Para detener el servidor, pulse Ctrl+C.

Uso
---
El catálogo permite filtrar por disciplina y abrir la ficha de cada problema.
Cada ficha contiene el enunciado, un esquema conceptual y el estado del
desarrollo. Las cinco resoluciones están pendientes en esta primera fase.

Verificaciones
--------------
npm run lint      Revisión estática del código
npm test          Pruebas automatizadas
npm run build     Verificación de TypeScript y compilación en dist/
npm run preview   Servir localmente la última compilación

Después de compilar, abra la dirección que indique «npm run preview»
(normalmente http://localhost:4173/). Para uso local, sirva el directorio
dist/ mediante HTTP. La instalación inicial descarga las dependencias.
El sitio compilado incluye todos los recursos que necesita el navegador.

Despliegue posterior en GitHub Pages
-----------------------------------
Una vez que el código esté en la rama predeterminada de GitHub, seleccione
GitHub Actions como origen en Settings > Pages. En Actions, elija el flujo
«Publicar en GitHub Pages» y ejecútelo manualmente con Run workflow.
El flujo instala, verifica, compila y publica dist/. Las rutas por fragmento
permiten abrir o recargar una ficha desde la subruta del repositorio.

Consulte docs/arquitectura.md y docs/alcance.md para ampliar el proyecto.
