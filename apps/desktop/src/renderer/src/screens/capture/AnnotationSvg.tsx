import type { PointerEvent as ReactPointerEvent, Ref } from 'react'
import type { Annotation } from '../../../../shared/capture'

/** Unité de dessin : 1 px pour une image de 1440 px de large (traits de 4 px, comme la maquette). */
export function unitFor(width: number, height: number): number {
  return Math.max(1, Math.min(width, (height * 16) / 9) / 1440)
}

export interface AnnotationSvgProps {
  width: number
  height: number
  /** Image d'origine (URL `sargo-media://` à l'écran, `data:` à l'export). */
  href: string
  annotations: Annotation[]
  selectedId?: string | null
  /** Texte en cours de saisie : masqué dans le dessin (le champ le remplace). */
  editingId?: string | null
  svgRef?: Ref<SVGSVGElement>
  className?: string
  /** Outil actif (curseur). */
  tool?: string
  onPointerDown?: (e: ReactPointerEvent<SVGSVGElement>) => void
  onPointerMove?: (e: ReactPointerEvent<SVGSVGElement>) => void
  onPointerUp?: (e: ReactPointerEvent<SVGSVGElement>) => void
}

/**
 * Image et annotations dans un même SVG. Sert à l'écran et à l'export PNG (le même balisage
 * est rendu dans un canevas), pour que l'image exportée soit celle que l'on voit.
 */
export function AnnotationSvg({
  width,
  height,
  href,
  annotations,
  selectedId = null,
  editingId = null,
  svgRef,
  className,
  tool,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}: AnnotationSvgProps) {
  const u = unitFor(width, height)
  const stroke = 4 * u
  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
      data-tool={tool}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <defs>
        <filter id="sc-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={14 * u} />
        </filter>
        {annotations
          .filter((a) => a.kind === 'blur')
          .map((a) =>
            a.kind === 'blur' ? (
              <clipPath key={a.id} id={`sc-clip-${a.id}`}>
                <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={6 * u} />
              </clipPath>
            ) : null,
          )}
      </defs>
      <image href={href} x={0} y={0} width={width} height={height} />
      {annotations.map((a) => {
        const selected = a.id === selectedId
        const common = { 'data-annotation': a.id, style: { cursor: 'move' } }
        switch (a.kind) {
          case 'blur':
            return (
              <g key={a.id} {...common}>
                <image
                  href={href}
                  x={0}
                  y={0}
                  width={width}
                  height={height}
                  filter="url(#sc-blur)"
                  clipPath={`url(#sc-clip-${a.id})`}
                />
                <rect
                  x={a.x}
                  y={a.y}
                  width={a.w}
                  height={a.h}
                  rx={6 * u}
                  fill="rgba(229,229,229,0.35)"
                  stroke={selected ? '#0A0A0A' : 'none'}
                  strokeWidth={2 * u}
                />
              </g>
            )
          case 'mark':
            return (
              <rect
                key={a.id}
                {...common}
                x={a.x}
                y={a.y}
                width={a.w}
                height={a.h}
                rx={3 * u}
                fill={a.color}
                fillOpacity={0.28}
                stroke={selected ? a.color : 'none'}
                strokeWidth={2 * u}
              />
            )
          case 'rect':
            return (
              <rect
                key={a.id}
                {...common}
                x={a.x}
                y={a.y}
                width={a.w}
                height={a.h}
                rx={10 * u}
                fill="transparent"
                stroke={a.color}
                strokeWidth={stroke}
                strokeDasharray={selected ? `${8 * u} ${5 * u}` : undefined}
              />
            )
          case 'arrow': {
            const angle = Math.atan2(a.y2 - a.y1, a.x2 - a.x1)
            const head = 18 * u
            const p = (da: number) =>
              `${a.x2 - head * Math.cos(angle + da)},${a.y2 - head * Math.sin(angle + da)}`
            return (
              <g key={a.id} {...common}>
                {/* Zone de clic plus large que le trait. */}
                <line
                  x1={a.x1}
                  y1={a.y1}
                  x2={a.x2}
                  y2={a.y2}
                  stroke="transparent"
                  strokeWidth={stroke * 4}
                />
                <line
                  x1={a.x1}
                  y1={a.y1}
                  x2={a.x2}
                  y2={a.y2}
                  stroke={a.color}
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  strokeDasharray={selected ? `${8 * u} ${6 * u}` : undefined}
                />
                <polyline
                  points={`${p(-0.5)} ${a.x2},${a.y2} ${p(0.5)}`}
                  fill="none"
                  stroke={a.color}
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )
          }
          case 'num': {
            const r = 13 * u
            return (
              <g key={a.id} {...common}>
                <circle
                  cx={a.x}
                  cy={a.y}
                  r={r}
                  fill={a.color}
                  stroke={selected ? '#0A0A0A' : '#FFFFFF'}
                  strokeWidth={2 * u}
                />
                <text
                  x={a.x}
                  y={a.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#FFFFFF"
                  fontFamily="Inter, system-ui, sans-serif"
                  fontWeight={500}
                  fontSize={12 * u}
                >
                  {a.n}
                </text>
              </g>
            )
          }
          case 'text': {
            if (a.id === editingId) return null
            const fs = 13 * u
            const lines = (a.text || ' ').split('\n')
            // Largeur estimée (le SVG ne mesure pas le texte) : 0,56 em par caractère.
            const w = Math.max(...lines.map((l) => l.length)) * fs * 0.56 + 24 * u
            const h = lines.length * fs * 1.4 + 16 * u
            return (
              <g key={a.id} {...common}>
                <rect
                  x={a.x}
                  y={a.y}
                  width={w}
                  height={h}
                  rx={8 * u}
                  fill={a.color}
                  stroke={selected ? '#0A0A0A' : 'none'}
                  strokeWidth={2 * u}
                />
                <text
                  x={a.x + 12 * u}
                  y={a.y + 8 * u + fs}
                  fill="#FFFFFF"
                  fontFamily="Inter, system-ui, sans-serif"
                  fontWeight={500}
                  fontSize={fs}
                >
                  {lines.map((l, i) => (
                    <tspan key={i} x={a.x + 12 * u} dy={i === 0 ? 0 : fs * 1.4}>
                      {l}
                    </tspan>
                  ))}
                </text>
              </g>
            )
          }
        }
      })}
    </svg>
  )
}
