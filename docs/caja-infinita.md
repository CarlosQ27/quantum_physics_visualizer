# Partícula en una caja de potencial infinito

## Modelo físico

Se considera una sola partícula no relativista de masa $m>0$, restringida a una dimensión. Las paredes fijas e impenetrables delimitan $0<x<L$, con $L>0$. El potencial $V$ vale cero en el interior y se idealiza como infinito en las paredes y el exterior. La función de onda espacial $\psi$ se anula en esas regiones. El módulo deriva los estados estacionarios de energía definida y permite explorar la evolución temporal de una combinación coherente de dos de esos estados.

Para $0<x<L$, la ecuación de Schrödinger independiente del tiempo se reduce a $\psi''=-2mE\psi/\hbar^2$. Al integrar por partes con $\psi(0)=\psi(L)=0$, se obtiene $E\int_0^L|\psi|^2\,dx=(\hbar^2/2m)\int_0^L|\psi'|^2\,dx$, así que $E>0$ para toda solución no nula. La solución interior es $A\sin(kx)+B\cos(kx)$, con $k=\sqrt{2mE}/\hbar$. La condición izquierda impone $B=0$. La derecha exige $k_n=n\pi/L$, con $n=1,2,\ldots$. La energía es $E_n=\hbar^2 k_n^2/(2m)$. La normalización fija $|A|=\sqrt{2/L}$ y se escoge la fase con $A$ real y positiva.

La densidad $\rho_n(x)=|\psi_n(x)|^2$ tiene unidades de longitud inversa. Al integrar sobre $[a,b]\subseteq[0,L]$ se obtiene $P=(b-a)/L-[\sin(2k_n b)-\sin(2k_n a)]/(2n\pi)$. Los $n-1$ nodos interiores están en $jL/n$, para $1\le j<n$. La fase temporal global tiene módulo uno y conserva la densidad.

## Interfaz y alcance

- El modelo usa metros, kilogramos y julios. La interfaz convierte a nanómetros, múltiplos de la masa del electrón, electronvoltios y unidades de amplitud y densidad basadas en nm.
- La exploración comienza con $n=1$, $L=1$ nm y $m=m_e$. Ofrece los primeros seis niveles, longitudes de 0,5 a 3 nm y masas de 0,5 a 4 $m_e$. La segunda frontera permite ajustar $kL/\pi$ de 0 a 6 en pasos de 0,01. Al elegir un entero positivo en ese control, se actualiza el número cuántico compartido. Este número también se puede ajustar en las etapas posteriores.
- Los intervalos se eligen como porcentajes de $L$, con límites ordenados. Las probabilidades se calculan con la integral analítica. D3 define las escalas y los trazos SVG. Las curvas cuantitativas se dibujan con 241 muestras por trazo. En el esquema de potencial las flechas indican el infinito sin asignarle una altura numérica.
- En la exploración, un marcador sincroniza las lecturas de amplitud y densidad en la misma posición. Los controles permiten elegir un nodo interior o un nivel energético. El esquema del catálogo muestra el primer modo con amplitud relativa y señala que la función de onda se anula en las paredes.

## Láminas, superficies y superposición

Las etapas de planteamiento, derivación, fronteras y normalización muestran láminas adaptadas a sus condiciones. La lámina de energía dibuja tres modos con amplitud gráfica relativa, desplazados a sus respectivas energías. El control permite seleccionar cualquiera de los seis niveles. Las etapas de energía, interpretación y exploración ofrecen las perspectivas 2D y 3D. La lámina permanece operativa si la vista WebGL no está disponible.

La exploración permite seleccionar dos índices diferentes $a,b$, el peso $w\in[0,1]$ del segundo nivel y la fase relativa inicial $\delta\in[0,2\pi]$. Para $\phi_a$ y $\phi_b$ reales, ortonormales y nulas en las paredes,

$$
\Psi(x,t)=\sqrt{1-w}\,\phi_a(x)e^{-iE_at/\hbar}
         +\sqrt{w}\,e^{i\delta}\phi_b(x)e^{-iE_bt/\hbar}.
$$

La densidad es el módulo al cuadrado de la función compleja. Su término cruzado es $2\sqrt{w(1-w)}\phi_a\phi_b\cos[\delta-(E_b-E_a)t/\hbar]$. Para $0<w<1$, la densidad repite su patrón tras $T=h/|E_b-E_a|$. La parte real de $\Psi$ puede tener un periodo distinto. En los extremos $w=0,1$ se recupera un autoestado, con densidad constante y periodo de fase $T=h/E_n$. Los pesos de las mediciones de energía permanecen fijos.

Las superficies matemáticas usan $x/L$ y $t/T$ en los ejes horizontales. La altura es $\sqrt L\,\operatorname{Re}\Psi$ o $L|\Psi|^2$, ambas sin unidades. La caja conserva una sola dimensión espacial. El perfil seleccionado corta la superficie a tiempo fijo y las gráficas SVG muestran ese mismo corte en nm$^{-1/2}$ y nm$^{-1}$. El indicador de posición identifica una lectura de la función. Los saltos a nodos se ofrecen para autoestados. Un cero de la parte real puede tener densidad distinta de cero.

## Verificación numérica

Las pruebas contrastan la norma y la probabilidad por intervalos con una cuadratura independiente de 4096 puntos medios. Usan un error absoluto menor que $2\times10^{-7}$ para las integrales parciales, comprobaciones a 12 decimales para norma, simetría y leyes de escala, y un residuo de amplitud relativa menor que $10^{-12}$ en los nodos interiores. Para la energía en una caja de 1 nm se comprueba $E_1\approx0{,}37603016$ eV a siete decimales. El ejemplo 7.8 de OpenStax se contrasta con un error relativo menor que 1 % por el redondeo de la referencia. Las paredes y la probabilidad total se comprueban de forma exacta.

Para la evolución temporal se verifican la densidad fija de un autoestado con fase no trivial, la interferencia de $n=1,2$ en ambos semiperiodos, la inversión al desplazar la fase inicial por $\pi$ y la nulidad exacta en las paredes y el exterior. Una cuadratura de 2048 puntos medios comprueba $\int_0^1 L|\Psi|^2\,d(x/L)=1$ a doce decimales, también en los extremos del peso y de la longitud.

## Referencias consultadas

- OpenStax, *University Physics Volume 3*, sección 7.4, para la derivación, los estados estacionarios y el ejemplo de energía. [La partícula cuántica en una caja](https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box)
- NIST SP 959, valores recomendados por CODATA 2022, para $h$, $m_e$ y la conversión de electronvoltios a julios. [Constantes físicas de CODATA 2022](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)

- MIT OpenCourseWare, 22.02, capítulo 6, para la evolución temporal de autoestados y superposiciones. [Time evolution in quantum mechanics](https://ocw.mit.edu/courses/22-02-introduction-to-applied-nuclear-physics-spring-2012/b5106a499ae03e36b5a2e002355668f9_MIT22_02S12_lec_ch6.pdf#page=3).
