Visualizador de Física
Autor · Carlos Andrés Quesada Estrada

La aplicación publicada se puede utilizar sin instalación.
https://carlosq27.github.io/quantum_physics_visualizer/

Requisitos para la ejecución local
Node.js 24 con npm y un navegador web actualizado.

Instalación y ejecución
Si recibió el código fuente en un archivo ZIP, descomprímalo. Abra una
terminal en la carpeta que contiene package.json y ejecute estos comandos.

  npm ci
  npm run dev

El primer comando instala las dependencias fijadas en package-lock.json.
El segundo inicia el servidor local. Abra la dirección que aparezca en
la terminal y pulse Ctrl+C para detener el servidor cuando termine.

Compilación de producción
Ejecute el siguiente comando desde la misma carpeta, después de instalar
las dependencias.

  npm run build

El sitio generado queda en la carpeta dist/.
