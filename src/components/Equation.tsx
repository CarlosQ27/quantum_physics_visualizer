import katex from 'katex'
import 'katex/dist/katex.min.css'

export function Equation({ tex, tone }: { tex: string; tone?: 'wave' | 'density' | 'energy' | 'potential' }) {
  const html = katex.renderToString(tex, { displayMode: true, output: 'htmlAndMathml', trust: false })
  return <div className="equation" data-tone={tone} dangerouslySetInnerHTML={{ __html: html }} />
}
