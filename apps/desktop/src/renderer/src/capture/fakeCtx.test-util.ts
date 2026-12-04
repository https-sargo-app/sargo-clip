/** Contexte 2D factice pour les tests : journal des appels de dessin. */
export function fakeCtx(name = 'ctx') {
  const calls: string[] = []
  const ctx = {
    name,
    fillStyle: '' as unknown,
    filter: 'none',
    globalCompositeOperation: 'source-over',
    shadowColor: '',
    shadowBlur: 0,
    shadowOffsetY: 0,
    save: () => calls.push('save'),
    restore: () => calls.push('restore'),
    beginPath: () => undefined,
    ellipse: (x: number, y: number, rx: number, ry: number) =>
      calls.push(`ellipse ${round(x)},${round(y)},${round(rx)},${round(ry)}`),
    roundRect: (x: number, y: number, w: number, h: number, r: number) =>
      calls.push(`roundRect ${[x, y, w, h, r].map(round).join(',')}`),
    fill: () => calls.push(`fill ${String(ctx.fillStyle)}`),
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    moveTo: (x: number, y: number) => calls.push(`moveTo ${round(x)},${round(y)}`),
    lineTo: (x: number, y: number) => calls.push(`lineTo ${round(x)},${round(y)}`),
    strokeStyle: '' as unknown,
    stroke: () => calls.push(`stroke ${String(ctx.strokeStyle)} ${ctx.lineWidth}`),
    clip: () => calls.push('clip'),
    createLinearGradient: (x0: number, y0: number, x1: number, y1: number) => {
      const stops: string[] = []
      return {
        addColorStop: (_at: number, color: string) => stops.push(color),
        toString: () => `gradient(${[x0, y0, x1, y1].map(round).join(',')} ${stops.join('→')})`,
      }
    },
    clearRect: () => calls.push('clearRect'),
    fillRect: () =>
      calls.push(
        `fillRect ${String(ctx.fillStyle)}${ctx.globalCompositeOperation === 'source-over' ? '' : ` ${ctx.globalCompositeOperation}`}`,
      ),
    translate: (x: number) => calls.push(`translate ${round(x)}`),
    scale: (x: number) => calls.push(`scale ${x}`),
    drawImage: (src: { name: string }, ...args: number[]) =>
      calls.push(
        `draw ${src.name} ${args.map((n) => Math.round(n)).join(',')}` +
          (ctx.filter !== 'none' ? ` [${ctx.filter}]` : '') +
          (ctx.globalCompositeOperation !== 'source-over'
            ? ` (${ctx.globalCompositeOperation})`
            : ''),
      ),
  }
  return { ctx, calls }
}

const round = (n: number) => Math.round(n * 100) / 100
