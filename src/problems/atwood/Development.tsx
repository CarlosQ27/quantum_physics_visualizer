import { Equation } from '../../components/Equation'
import type { Values } from '../types'
import { GRAVITY, MAX_MASS, MIN_MASS, OBSERVATION_LIMIT, TRAVEL_LIMIT } from './model'
import { format, stateFrom } from './parameters'

export function Setup() {
  return <>
    <p>Las masas m₁ (izquierda) y m₂ (derecha) se mueven verticalmente. La cuerda permanece tensa, es inextensible y tiene masa despreciable. La polea tiene eje fijo e inercia despreciable. Despreciamos el rozamiento y usamos una gravedad uniforme de {format(GRAVITY)} m/s².</p>
    <p>La coordenada q, en metros, mide cuánto baja m₁ desde su altura inicial. La longitud fija de la cuerda obliga a m₂ a desplazarse −q en el sentido descendente. Así, una sola coordenada determina las dos posiciones.</p>
    <Equation tex={String.raw`\Delta y_1=q,\qquad \Delta y_2=-q`} />
    <p>Ambas masas parten del reposo a la misma altura. Los controles permiten masas de {format(MIN_MASS)} a {format(MAX_MASS)} kg. La visualización muestra el movimiento hasta que |q| alcanza {TRAVEL_LIMIT} m o transcurren {OBSERVATION_LIMIT} s, lo que ocurra primero. Estos límites solo acotan el intervalo que se observa.</p>
  </>
}

export function Hamiltonian() {
  return <>
    <p>La rapidez de ambas masas es |q̇|. Por eso sus energías cinéticas se suman con la masa total M = m₁ + m₂. Tomamos V = 0 en q = 0. Al aumentar q, m₁ pierde altura y m₂ gana la misma altura.</p>
    <Equation tex={String.raw`\htmlClass{math-kinetic}{T=\tfrac12 M\dot q^2},\qquad \htmlClass{math-potential}{V=(m_2-m_1)gq}`} />
    <p>Las energías se miden en joules. Definimos F = (m₁ − m₂)g, en newtons, como la fuerza generalizada asociada a q. Entonces V = −Fq. Del lagrangiano L = T − V obtenemos el momento conjugado p, en kg·m/s.</p>
    <Equation tex={String.raw`p=\frac{\partial L}{\partial\dot q}=M\dot q`} />
    <p>La transformación de Legendre sustituye la velocidad por p/M. El hamiltoniano coincide con la energía mecánica del sistema.</p>
    <Equation tone="energy" tex={String.raw`H(q,p)=p\dot q-L=\frac{p^2}{2M}-Fq`} />
  </>
}

export function Motion({ values }: { values: Values }) {
  const { motion } = stateFrom(values)

  return <>
    <p>Las derivadas parciales del hamiltoniano dan la velocidad y la tasa de cambio del momento conjugado.</p>
    <Equation tex={String.raw`\dot q=\frac{\partial H}{\partial p}=\frac pM,\qquad \dot p=-\frac{\partial H}{\partial q}=F`} />
    <p>La fuerza generalizada es constante. Al dividirla entre la masa total se obtiene la aceleración de m₁ en el sentido descendente. La de m₂ tiene el signo opuesto en ese mismo sentido.</p>
    <Equation tex={String.raw`a=\ddot q=\frac{(m_1-m_2)g}{m_1+m_2}`} />
    <p>Con q(0) = 0 y p(0) = 0, integrar en el tiempo t, medido en segundos, da la trayectoria.</p>
    <Equation tone="wave" tex={String.raw`p(t)=Ft,\qquad q(t)=\tfrac12 at^2`} />
    <p>Aceleración de m₁: {format(motion.acceleration)} m/s². {motion.acceleration === 0
      ? 'Las masas son iguales y permanecen en reposo.'
      : motion.acceleration > 0 ? 'La masa izquierda baja.' : 'La masa derecha baja.'}</p>
  </>
}

export function Conservation() {
  return <>
    <p>El hamiltoniano carece de dependencia explícita del tiempo. A lo largo de la trayectoria, las ecuaciones de Hamilton hacen que el cambio de energía cinética cancele el cambio de energía potencial.</p>
    <Equation tex={String.raw`\frac{dH}{dt}=-F\dot q+\frac pM\dot p=0`} />
    <p>Con el cero de energía y el reposo inicial escogidos, H = 0. Cada punto de la gráfica representa la posición y el momento en un mismo instante.</p>
    <Equation tone="wave" tex={String.raw`p^2=2MFq`} />
    <p>Durante la caída se recorre la rama en que p tiene el signo de F. Si las masas son iguales, el estado inicial permanece en el origen.</p>
    <p>La aceleración coincide con la obtenida al eliminar la tensión de las dos ecuaciones de Newton. La derivación hamiltoniana de la Universidad de Kentucky incluye la inercia de la polea. Al hacerla cero se recupera este modelo.</p>
    <ul className="atwood-sources">
      <li><a className="text-link" href="https://ocw.mit.edu/courses/6-055j-the-art-of-approximation-in-science-and-engineering-spring-2008/a26ff5e638281de15f60e075b2748c09_sol06.pdf#page=8">MIT OpenCourseWare · Máquina de Atwood ideal (PDF)</a></li>
      <li><a className="text-link" href="https://www.pa.uky.edu/~kwng/fall2011/PHY404G/Examples/class%2029.pdf">Universidad de Kentucky · Derivación hamiltoniana (PDF)</a></li>
    </ul>
  </>
}
