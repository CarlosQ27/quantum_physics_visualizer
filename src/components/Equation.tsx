import katex from 'katex'
import 'katex/dist/katex.min.css'

export function Equation({ tex }: { tex: string }) {
  const html = katex.renderToString(tex, { displayMode: true, output: 'htmlAndMathml', trust: false })
  return <div className="equation" dangerouslySetInnerHTML={{ __html: html }} />
}
