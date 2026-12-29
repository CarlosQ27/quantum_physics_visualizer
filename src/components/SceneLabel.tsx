import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

export function useLabelTexture(label: string, color: string) {
  const texture = useMemo(() => {
    const image = document.createElement('canvas')
    image.width = 160
    image.height = 80
    const context = image.getContext('2d')
    if (!context) throw new Error('No se pudo dibujar la etiqueta del modelo.')
    context.fillStyle = color
    context.font = '600 58px monospace'
    const textWidth = context.measureText(label).width
    if (textWidth > 150) context.font = `600 ${58 * 150 / textWidth}px monospace`
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(label, image.width / 2, image.height / 2)
    const result = new CanvasTexture(image)
    result.colorSpace = SRGBColorSpace
    return result
  }, [label, color])
  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

export function SceneLabel({ label, color, position, width }: {
  label: string; color: string; position: [number, number, number]; width: number
}) {
  const map = useLabelTexture(label, color)
  return <sprite position={position} scale={[width, width / 2, 1]}>
    <spriteMaterial map={map} transparent depthWrite={false} toneMapped={false} />
  </sprite>
}
