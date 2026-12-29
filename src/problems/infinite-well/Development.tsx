import { Equation } from '../../components/Equation'
import type { Values } from '../types'
import { JOULES_PER_EV, NM } from './model'
import { explorationFrom, fmt, intervalFrom, normalizationFrom, stateFrom, texNum, TRIAL_PHASE, trialFrom } from './parameters'

type Props = { values: Values }
const math = String.raw

export function Setup({ values }: Props) {
  return <>
    <p>Imagina dos paredes rígidas y fijas. La coordenada <i>x</i> mide la posición desde la pared izquierda y <i>L</i> es la distancia hasta la derecha. Buscamos los estados de energía definida de una sola partícula de masa <i>m</i>.</p>
    <Equation tex="0<x<L,\qquad m>0" />
    <p>Suponemos movimiento en una dimensión, velocidades no relativistas y ausencia de fuerzas en el interior. Las paredes son impenetrables. La función de onda espacial ψ(x) se anula en ellas y en el exterior.</p>
    <p>ψ asigna una amplitud a cada posición. El cuadrado de su módulo da la densidad de probabilidad de una medición de posición.</p>
    <p className="well-note">La caja mide {fmt(values.length)} nm. Un nanómetro equivale a 10⁻⁹ m. Expresamos la masa en múltiplos de la masa del electrón mₑ ≈ 9,109 × 10⁻³¹ kg. Aquí m = {fmt(values.mass)} mₑ.</p>
  </>
}

export function Potential() {
  return <>
    <p>La energía potencial V(x) describe el efecto de las paredes. En el interior es constante porque no hay fuerza. Podemos escoger esa constante como origen de la energía.</p>
    <Equation tex="V(x)=\begin{cases}0 & 0<x<L\\+\infty & x\leq 0\ \text{o}\ x\geq L\end{cases}" />
    <p>Una pared infinita idealiza el límite de una barrera cada vez más alta. Una partícula de energía finita queda confinada y la probabilidad de medirla fuera es cero. Por eso allí ψ(x) = 0.</p>
    <Equation tex="\psi(0)=\psi(L)=0" />
    <p>Estas igualdades son las condiciones de frontera. Para que una solución interior describa este confinamiento, debe llegar a cero en ambos extremos.</p>
  </>
}

export function Schrodinger() {
  return <>
    <p>Un estado estacionario tiene una energía definida E. En el interior de la caja, la ecuación de Schrödinger independiente del tiempo relaciona su amplitud espacial con esa energía. Las paredes se incorporan mediante las condiciones de frontera.</p>
    <Equation tex="-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi" />
    <p>El primer término representa la energía cinética actuando sobre ψ. La segunda derivada mide la curvatura de la onda. El segundo término incorpora la energía potencial. La constante de Planck reducida es ℏ = h/(2π), con unidades de J·s.</p>
    <p>Dentro de la caja V = 0. Multiplicamos ambos lados por −2m/ℏ² para aislar la segunda derivada.</p>
    <Equation tex="\psi''=-\frac{2mE}{\hbar^2}\psi" />
    <p>La energía de una onda confinada no nula debe ser positiva. Multiplicamos la ecuación interior por el conjugado ψ* e integramos por partes. El término de borde se anula porque ψ vale cero en las paredes.</p>
    <Equation tex="E\int_0^L|\psi|^2\,dx=\frac{\hbar^2}{2m}\int_0^L|\psi'|^2\,dx" />
    <p>Ambas integrales son positivas para una onda no nula. Si la derivada fuera cero en todo el interior, la onda sería constante y las paredes la obligarían a valer cero.</p>
    <p>Llamamos k a la raíz positiva de 2mE/ℏ². Es el número de onda, en rad/m. Una vuelta completa de fase ocupa una longitud de onda λ = 2π/k.</p>
    <Equation tex="k^2=\frac{2mE}{\hbar^2},\qquad \psi''+k^2\psi=0" />
    <p>Para las soluciones reales de la gráfica, la curvatura tiene signo opuesto a la amplitud. Esta propiedad permite reconocer las soluciones oscilatorias.</p>
  </>
}

export function GeneralSolution({ values }: Props) {
  return <>
    <p>Al derivar sen(kx) dos veces se obtiene −k² sen(kx). Lo mismo ocurre con cos(kx). Como la ecuación es lineal, también admite la suma de ambas funciones multiplicadas por constantes.</p>
    <Equation tex="\psi(x)=A\sin(kx)+B\cos(kx)" />
    <p>Las dos constantes permiten elegir por separado la altura inicial y la pendiente inicial. Usamos coeficientes reales para dibujar las candidatas. A y B tienen las mismas unidades que ψ.</p>
    <Equation tex="\psi(0)=B,\qquad \psi'(0)=kA" />
    <p>Cambia un coeficiente a la vez. Con los controles actuales, A = {fmt(values.a)} nm⁻¹⁄² y B = {fmt(values.b)} nm⁻¹⁄². Fijamos la fase en la pared derecha en kL = {fmt(TRIAL_PHASE)}π rad para comparar las formas.</p>
    <p className="well-note">Resolver la ecuación en el interior produce una familia de candidatas. Las paredes y la normalización determinarán cuáles describen estados de la caja.</p>
  </>
}

export function FirstBoundary({ values }: Props) {
  return <>
    <p>Evaluamos la solución general en la pared izquierda. Al sustituir x = 0, el seno vale cero y el coseno vale uno.</p>
    <Equation tone="wave" tex="\psi(0)=A\sin(0)+B\cos(0)" />
    <Equation tone="wave" tex="\psi(0)=A\cdot 0+B\cdot 1=B" />
    <p>La pared exige ψ(0) = 0. Por tanto, B debe ser cero, independientemente de A. En la gráfica, el círculo muestra dónde empieza la candidata.</p>
    <Equation tone="wave" tex="B=0\quad\Longrightarrow\quad\psi(x)=A\sin(kx)" />
    <p className="well-note">Con el B seleccionado, ψ(0) = {fmt(trialFrom(values).left * Math.sqrt(NM))} nm⁻¹⁄². Prueba B = 0 y observa el extremo izquierdo.</p>
  </>
}

export function SecondBoundary({ values }: Props) {
  return <>
    <p>Con B = 0 ya se cumple la condición izquierda. En el otro extremo sustituimos x = L y exigimos de nuevo amplitud cero.</p>
    <Equation tone="wave" tex="\psi(L)=A\sin(kL)=0" />
    <p>Buscamos una onda con A distinto de cero. Al dividir entre A queda sen(kL) = 0. El seno se anula cada media oscilación, cuando su argumento es un múltiplo entero de π.</p>
    <Equation tone="wave" tex="kL=n\pi,\qquad k_n=\frac{n\pi}{L}" />
    <p>Así caben exactamente n medias longitudes de onda. El valor n = 0 da la función nula en la familia de senos. También, si E = 0, la ecuación da una recta y la única recta que vale cero en ambas paredes es ψ = 0. Su probabilidad total sería cero.</p>
    <p>Cambiar n por −n solo cambia el signo global de la onda. Basta contar n = 1, 2, 3, … para identificar estados distintos.</p>
    <p className="well-note">Mueve kL alrededor de π. Para kL = {fmt(values.phase)}π rad, compara el punto de la pared derecha con la línea de amplitud cero.</p>
  </>
}

export function Energy({ values }: Props) {
  const state = stateFrom(values)
  return <>
    <p>Despejamos E de la definición de k². La energía depende del cuadrado del número de onda porque la energía cinética contiene una segunda derivada.</p>
    <Equation tone="energy" tex="E=\frac{\hbar^2 k^2}{2m}" />
    <p>Las paredes ya fijaron kₙ = nπ/L. Al sustituir, solo quedan energías discretas. Duplicar n cuadruplica la energía porque se duplica k.</p>
    <Equation tone="energy" tex="E_n=\frac{\hbar^2\pi^2 n^2}{2mL^2}=n^2 E_1" />
    <p>Duplicar L reduce cada energía a la cuarta parte. Duplicar m la reduce a la mitad. Compara los valores en electronvoltios de los niveles al cambiar los controles.</p>
    <Equation tone="energy" tex={math`E_{${state.n}}\approx ${texNum(state.energy / JOULES_PER_EV)}\ \mathrm{eV}`} />
    <p>Un electronvoltio equivale a 1,602 176 634 × 10⁻¹⁹ J. La menor energía posible corresponde a n = 1 y es positiva aun en el pozo vacío de fuerzas.</p>
  </>
}

export function Normalization({ values }: Props) {
  const { amplitude, integral } = normalizationFrom(values)
  return <>
    <p>Para que una medición encuentre a la partícula en algún lugar de la caja con certeza, el área bajo |ψ|² debe valer uno. Sustituimos la candidata con un k permitido.</p>
    <Equation tone="density" tex="1=\int_0^L|\psi|^2\,dx=|A|^2\int_0^L\sin^2(k_n x)\,dx" />
    <p>Usamos sen²(u) = [1 − cos(2u)]/2 para integrar. Como kₙL = nπ, el término sinusoidal de la primitiva se anula en ambos extremos.</p>
    <Equation tex="\left[\frac{x}{2}-\frac{\sin(2k_n x)}{4k_n}\right]_0^L=\frac{L}{2}" />
    <p>Despejamos la magnitud de A y elegimos una amplitud real positiva. Cualquier fase global da las mismas probabilidades.</p>
    <Equation tone="density" tex="|A|^2\frac{L}{2}=1,\qquad A=\sqrt{\frac{2}{L}}" />
    <p className="well-note">Con la amplitud de prueba A = {fmt(amplitude * Math.sqrt(NM))} nm⁻¹⁄², la integral vale {fmt(integral)}. Duplicar A multiplica el área por cuatro.</p>
  </>
}

export function Interpretation({ values }: Props) {
  const { state, left, right, probability } = intervalFrom(values)
  return <>
    <p>La onda normalizada puede cambiar de signo. Para convertirla en una densidad de probabilidad ρ tomamos el cuadrado de su módulo. Sus unidades pasan de longitud⁻¹⁄² a longitud⁻¹.</p>
    <Equation tone="wave" tex="\psi_n(x)=\sqrt{\frac{2}{L}}\sin\!\left(\frac{n\pi x}{L}\right)" />
    <Equation tone="density" tex="\rho_n(x)=|\psi_n(x)|^2=\frac{2}{L}\sin^2\!\left(\frac{n\pi x}{L}\right)" />
    <p>En un nodo se anula la onda y también la densidad. Además de las paredes, hay n − 1 nodos interiores en x = jL/n para j = 1, …, n − 1. El estado seleccionado tiene {state.nodes.length} nodos interiores.</p>
    <p>La densidad es probabilidad por unidad de longitud. Para obtener la probabilidad entre dos posiciones a y b, integramos la densidad en ese intervalo.</p>
    <Equation tone="density" tex="P(a\le x\le b)=\int_a^b\rho_n(x)\,dx" />
    <p className="well-note">Entre {fmt(left / NM)} y {fmt(right / NM)} nm, el área sombreada corresponde al {fmt(probability * 100)} % de probabilidad.</p>
    <p>En un solo estado estacionario el tiempo t introduce el factor de fase exp(−iEₙt/ℏ). Su módulo vale uno y la densidad permanece constante en el tiempo. En la superficie, el eje temporal usa t/T con T = h/Eₙ.</p>
  </>
}

export function Exploration({ values }: Props) {
  const state = stateFrom(values)
  const lab = explorationFrom(values, state)
  const { stationaryLevel, period } = lab.evolution
  if (lab.mixing) {
    return <>
      <p>La función Ψ(x,t) combina los autoestados normalizados ψₐ y ψᵦ de índices a = {state.n} y b = {lab.secondLevel}. Cada componente adquiere su propia fase temporal.</p>
      <Equation tone="wave" tex={math`\begin{aligned}\Psi(x,t)&=\sqrt{1-w}\,\psi_a(x)e^{-iE_at/\hbar}\\ &\quad+\sqrt w\,\psi_b(x)e^{i\delta}e^{-iE_bt/\hbar}\end{aligned}`} />
      <p>El peso w = {fmt(lab.weight)} es la probabilidad de medir Eᵦ. La probabilidad de medir Eₐ es 1 − w. La ortogonalidad de los dos modos conserva la norma. La fase inicial relativa es δ = {fmt(lab.phase)}°.</p>
      <Equation tone="density" tex={math`\begin{aligned}|\Psi|^2&=(1-w)\psi_a^2+w\psi_b^2\\ &\quad+2\sqrt{w(1-w)}\,\psi_a\psi_b\cos\theta(t)\\\theta(t)&=\delta-\frac{(E_b-E_a)t}{\hbar}\end{aligned}`} />
      <p className="well-note">{stationaryLevel === null
        ? `El producto de las dos ondas genera interferencia. La densidad repite su patrón con T = h/|Eᵦ − Eₐ| ≈ ${fmt(period * 1e15)} fs. La parte real puede tener un periodo distinto.`
        : `Con el peso en un extremo solo contribuye n = ${stationaryLevel}. La densidad queda fija y T = h/Eₙ ≈ ${fmt(period * 1e15)} fs es el periodo de su fase.`}</p>
      <p>La lámina sitúa cada modo a la altura de su energía. La superficie toma x/L como posición y t/T como tiempo. La altura es un valor de la función. La partícula está confinada a la dirección x.</p>
    </>
  }
  const amplitude = state.amplitude * Math.sqrt(NM)
  const k = state.k * NM
  return <>
    <p>Elige n, L y m. Las paredes fijan la forma mediante kₙ y la normalización fija la amplitud. La lámina desplaza cada curva a la altura de su energía. A n y L fijos, cambiar la masa modifica la energía y conserva las dos curvas espaciales.</p>
    <p>Para n = {state.n}, L = {fmt(values.length)} nm y m = {fmt(values.mass)} mₑ, introduce el valor numérico de x en nanómetros en estas expresiones para el interior.</p>
    <Equation tone="wave" tex={math`\psi_{${state.n}}(x)\approx ${texNum(amplitude)}\sin(${texNum(k)}\,x)\ \mathrm{nm}^{-1/2}`} />
    <Equation tone="density" tex={math`\rho_{${state.n}}(x)\approx ${texNum(amplitude ** 2)}\sin^2(${texNum(k)}\,x)\ \mathrm{nm}^{-1}`} />
    <p>Las dos funciones valen cero en las paredes y en el exterior. El coeficiente de x en el seno es kₙ ≈ {fmt(k)} rad/nm.</p>
    <Equation tone="energy" tex={math`E_{${state.n}}=\frac{\hbar^2 k_{${state.n}}^2}{2m}\approx ${texNum(state.energy / JOULES_PER_EV)}\ \mathrm{eV}`} />
    <p>En el tiempo, la fase exp(−iEₙt/ℏ) cambia la parte real mostrada en el corte y conserva la densidad. En la superficie, T = h/Eₙ ≈ {fmt(period * 1e15)} fs es el periodo de la fase.</p>
    <dl className="well-metrics">
      <div><dt>Energía seleccionada</dt><dd>{fmt(state.energy / JOULES_PER_EV)} eV</dd></div>
      <div><dt>Nodos interiores</dt><dd>{state.nodes.length}</dd></div>
    </dl>
  </>
}
