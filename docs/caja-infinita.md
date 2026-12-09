# Partícula en una caja de potencial infinito

## Modelo físico

Se considera una sola partícula no relativista de masa $m>0$, restringida a una dimensión. Las paredes fijas e impenetrables delimitan $0<x<L$, con $L>0$. El potencial $V$ vale cero en el interior y se idealiza como infinito en las paredes y el exterior. La función de onda espacial $\psi$ se anula en esas regiones. El módulo describe estados estacionarios de energía definida.

Para $0<x<L$, la ecuación de Schrödinger independiente del tiempo se reduce a $\psi''=-2mE\psi/\hbar^2$. Al integrar por partes con $\psi(0)=\psi(L)=0$, se obtiene $E\int_0^L|\psi|^2\,dx=(\hbar^2/2m)\int_0^L|\psi'|^2\,dx$, así que $E>0$ para toda solución no nula. La solución interior es $A\sin(kx)+B\cos(kx)$, con $k=\sqrt{2mE}/\hbar$. La condición izquierda impone $B=0$. La derecha exige $k_n=n\pi/L$, con $n=1,2,\ldots$. La energía es $E_n=\hbar^2 k_n^2/(2m)$. La normalización fija $|A|=\sqrt{2/L}$ y se escoge la fase con $A$ real y positiva.

La densidad $\rho_n(x)=|\psi_n(x)|^2$ tiene unidades de longitud inversa. Al integrar sobre $[a,b]\subseteq[0,L]$ se obtiene $P=(b-a)/L-[\sin(2k_n b)-\sin(2k_n a)]/(2n\pi)$. Los $n-1$ nodos interiores están en $jL/n$, para $1\le j<n$. La fase temporal global tiene módulo uno y conserva la densidad.

## Interfaz y alcance

- El modelo usa metros, kilogramos y julios. La interfaz convierte a nanómetros, múltiplos de la masa del electrón, electronvoltios y unidades de amplitud y densidad basadas en nm.
- La exploración comienza con $n=1$, $L=1$ nm y $m=m_e$. Ofrece los primeros seis niveles, longitudes de 0,5 a 3 nm y masas de 0,5 a 4 $m_e$. La segunda frontera permite ajustar $kL/\pi$ de 0 a 6 en pasos de 0,01. Al elegir un entero positivo en ese control, se actualiza el número cuántico compartido. Este número también se puede ajustar en las etapas posteriores.
- Los intervalos se eligen como porcentajes de $L$, con límites ordenados. Las probabilidades se calculan con la integral analítica. Las curvas SVG se dibujan con 241 muestras por trazo y los ejes se ajustan a los parámetros. En el esquema de potencial las flechas indican el infinito sin asignarle una altura numérica. La experiencia se limita a estados individuales, sin evolución de superposiciones ni paredes finitas.
- En la exploración, un marcador sincroniza las lecturas de amplitud y densidad en la misma posición. Los controles permiten elegir un nodo interior o un nivel energético. El esquema del catálogo muestra el primer modo con amplitud relativa y señala que la función de onda se anula en las paredes.

## Verificación numérica

Las pruebas contrastan la norma y la probabilidad por intervalos con una cuadratura independiente de 4096 puntos medios. Usan un error absoluto menor que $2\times10^{-7}$ para las integrales parciales, comprobaciones a 12 decimales para norma, simetría y leyes de escala, y un residuo de amplitud relativa menor que $10^{-12}$ en los nodos interiores. Para la energía en una caja de 1 nm se comprueba $E_1\approx0{,}37603016$ eV a siete decimales. El ejemplo 7.8 de OpenStax se contrasta con un error relativo menor que 1 % por el redondeo de la referencia. Las paredes y la probabilidad total se comprueban de forma exacta.

## Referencias consultadas

- OpenStax, *University Physics Volume 3*, sección 7.4, para la derivación, los estados estacionarios y el ejemplo de energía. [La partícula cuántica en una caja](https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box)
- NIST SP 959, valores recomendados por CODATA 2022, para $h$, $m_e$ y la conversión de electronvoltios a julios. [Constantes físicas de CODATA 2022](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)
