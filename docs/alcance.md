# Alcance final

Visualizador de Física nació como trabajo final de PF3129, Mecánica Cuántica para Computación, de la Universidad de Costa Rica. En la segunda versión evoluciona como proyecto de portafolio de ingeniería de software y visualización científica. Está dirigido principalmente a estudiantes de computación que aprenden mecánica clásica y cuántica.

El catálogo reúne dos problemas en español. Cada ficha presenta un enunciado, un esquema conceptual y una resolución por etapas con ecuaciones en MathML y controles accesibles por teclado. Las visualizaciones se identifican como esquemas, gráficas calculadas o simulaciones.

| Problema | Alcance |
| --- | --- |
| Partícula en una caja de potencial infinito | Diez etapas sobre las condiciones de frontera, los estados estacionarios normalizados, los niveles de energía y la interpretación probabilística. La exploración sincroniza las láminas 2D y las superficies de posición y tiempo. Permite seleccionar niveles y nodos interiores y estudiar una superposición coherente de dos estados. [Modelo, gráficas y validación](caja-infinita.md). |
| Máquina de Atwood mediante el formalismo hamiltoniano | Cuatro etapas desde la restricción de la cuerda hasta las ecuaciones de Hamilton y la conservación de la energía. La lámina científica 2D y la simulación mecánica 3D comparten masas y tiempo. Se puede reproducir el movimiento y recorrer las gráficas de energía, desplazamiento y espacio de fases. [Modelo y validación](atwood.md). |

La resolución dispone el desarrollo y la visualización en dos columnas cuando hay espacio y los apila en pantallas estrechas. El modo de enfoque amplía el espacio de la visualización. La interfaz usa la paleta oscura Grafito y presenta la navegación en una barra lateral en escritorio y en un menú en pantallas estrechas.

La primera fase de la segunda versión abarca el sistema visual, el catálogo, la navegación y la adaptación de las resoluciones existentes. La segunda fase aplica las dos perspectivas a la máquina de Atwood. La tercera fase incorpora láminas por etapa y superficies matemáticas de evolución temporal a la caja infinita. Las láminas de ambos módulos permanecen disponibles en navegadores sin WebGL 2.

## Entrega del curso

El repositorio incluye el código fuente, la guía de instalación `README.txt` y la documentación científica de ambos módulos. El formato del informe PDF del curso reúne introducción, enunciado, enfoque computacional, requisitos, código, al menos cuatro capturas de ejecución y bibliografía.
