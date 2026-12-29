# Máquina de Atwood ideal

## Modelo y condiciones iniciales

Dos masas $m_1$ y $m_2$ se mueven verticalmente, unidas por una cuerda tensa, inextensible y de masa despreciable. La polea tiene eje fijo e inercia despreciable. El modelo supone rozamiento despreciable y gravedad uniforme $g=9{,}81\,\mathrm{m/s^2}$.

La coordenada $q$ (m) mide el desplazamiento descendente de la masa izquierda $m_1$. Por la longitud fija de la cuerda, el desplazamiento descendente de la masa derecha $m_2$ es $-q$. Las dos masas se sueltan del reposo desde la misma altura, de modo que $q(0)=0$ y $p(0)=0$. La energía potencial es cero cuando $q=0$.

Los controles permiten masas de 0,5 a 5 kg en pasos de 0,5 kg y parten de $m_1=3$ kg y $m_2=2$ kg. La visualización cubre desde el instante inicial hasta que $|q|$ alcanza 1 m o transcurren 3 s, lo que ocurra primero. Estos límites acotan el intervalo de observación.

## Derivación y visualizaciones

Con $M=m_1+m_2$ y $F=(m_1-m_2)g$, la energía cinética es $T=M\dot q^2/2$ y la energía potencial es $V=-Fq$. La derivada del lagrangiano $L=T-V$ respecto de $\dot q$ da el momento conjugado $p=M\dot q$ (kg·m/s). La transformación de Legendre da $H=p\dot q-L=p^2/(2M)-Fq$ (J).

Las ecuaciones canónicas son $\dot q=p/M$ y $\dot p=F$. Para las condiciones iniciales elegidas, $p(t)=Ft$ y $q(t)=at^2/2$, con $a=F/M$ en m/s². Si $a\ne 0$, el tiempo para alcanzar el límite de recorrido es $\sqrt{2q_{\max}/|a|}$, con $q_{\max}=1$ m. Si las masas son iguales, su posición permanece fija durante todo el intervalo.

El esquema inicial fija el sentido de $q$. La simulación evalúa la solución analítica al mover el control de tiempo de 0 a 100 % del intervalo válido para las masas elegidas. Se muestran el instante y la duración en segundos. La gráfica de fase representa $p$ frente a $q$ y marca el estado seleccionado. Si $F\ne0$, se recorre desde el origen la rama de $p^2=2MFq$ en la que $p$ y $F$ tienen el mismo signo para $t>0$. Si $F=0$, la gráfica se reduce al origen. En la trayectoria, $dH/dt=0$ y $H=H(0,0)=0$.

La lámina científica marca $q=0$ en el punto de suspensión inicial y dibuja las flechas de peso $m_i g$ hacia abajo y tensión $\tau=m_1(g-a)=m_2(g+a)$ hacia arriba, con longitudes proporcionales a las fuerzas. Se pueden alternar los vectores y la cuadrícula. En la escena 3D, las flechas $q$ y $-q$ indican los desplazamientos correspondientes cuando aumenta $q$. La cámara se puede girar, ampliar o restaurar.

Las dos perspectivas usan el mismo desplazamiento en metros. Las longitudes de los tramos rectos de la cuerda varían en sentidos opuestos y su suma permanece constante. La rotación visual sigue $\theta=q/R$ sin deslizamiento, con radio gráfico $R=0{,}72$ m. Las dimensiones del aparato son esquemáticas. El giro de la polea no añade energía al modelo ideal de inercia nula.

La simulación y el control de tiempo comparten el instante seleccionado con la gráfica de energía, desplazamiento o espacio de fases, según la etapa. Se puede reproducir, pausar o reiniciar el movimiento y seleccionar un estado desde la gráfica. Las lecturas muestran posición, aceleración, velocidad y momento. La escala de las barras de energía se fija con la energía cinética al final del intervalo para las masas elegidas.

## Verificación

Con $m_1=3$ kg y $m_2=2$ kg, se obtiene $a=1{,}962$ m/s². A los 0,5 s, $q=0{,}24525$ m, $\dot q=0{,}981$ m/s y $p=4{,}905$ kg·m/s. Las pruebas comprueban esos valores y el balance de las dos fuerzas de Newton para todas las combinaciones de masas de los controles. La tensión de referencia se calcula como $2g/(1/m_1+1/m_2)$.

Para los resultados de referencia y la simetría de recorrido se comparan valores a doce decimales. Se admite un residuo de energía menor que $10^{-12}$ J y hasta $10^{-12}$ m de redondeo en los topes. También se verifican el reposo con masas iguales, la inversión del sentido al intercambiarlas, el límite temporal y el rechazo de valores fuera del dominio. La geometría compartida conserva la longitud de la cuerda y cumple $R\theta=q$ en ambos sentidos, con comparaciones a doce decimales. Las lecturas de pantalla se redondean a un máximo de tres decimales.

## Referencias

- MIT OpenCourseWare, 6.055J/2.038J, problema 8. El caso de cuerda y polea ideales proporciona la aceleración y la tensión de referencia. [Solución del problema (PDF)](https://ocw.mit.edu/courses/6-055j-the-art-of-approximation-in-science-and-engineering-spring-2008/a26ff5e638281de15f60e075b2748c09_sol06.pdf#page=8).
- University of Kentucky, PHY 404G, *Example (For Class 28)*, otoño de 2011. Derivación hamiltoniana que incluye la energía de rotación de la polea. El modelo del visualizador corresponde al límite de inercia nula. [Notas de clase (PDF)](https://www.pa.uky.edu/~kwng/fall2011/PHY404G/Examples/class%2029.pdf).
