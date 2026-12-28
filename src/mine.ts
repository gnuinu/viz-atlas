import { quantile } from './data'
import type { Observation } from './data'

/** 이보다 긴 표는 앞에서부터 이만큼만 읽는다. */
export const MAX_ROWS = 20000

export type Table = { headers: string[]; rows: string[][]; delimiter: string; cut: boolean }
/** 열 번호. 없으면 -1. */
export type Columns = {
  actual: number
  predicted: number
  lower: number
  upper: number
  group: number
}

/** 따옴표와 따옴표 안의 줄바꿈까지 읽는 표 읽기. 스프레드시트에서 복사한 것은 탭으로 나뉘어 있다. */
function split(text: string, delimiter: string): string[][] {
  const rows: string[][] = []
  let row: string[] = [],
    cell = '',
    quoted = false
  const endCell = () => {
    row.push(cell.trim())
    cell = ''
  }
  const endRow = () => {
    endCell()
    if (row.some((v) => v !== '')) rows.push(row)
    row = []
  }
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c !== '"') cell += c
      else if (text[i + 1] === '"') {
        cell += '"'
        i++
      } else quoted = false
    } else if (c === '"' && cell.trim() === '') {
      cell = ''
      quoted = true
    } else if (c === delimiter) endCell()
    else if (c === '\n') {
      endRow()
      if (rows.length > MAX_ROWS + 1) return rows
    } else if (c !== '\r') cell += c
  }
  endRow()
  return rows
}

/** 숫자로 읽는다. 읽지 못하면 NaN. 세미콜론으로 나눈 표는 쉼표가 소수점이다. */
export function toNumber(text: string | undefined, delimiter = ','): number {
  let s = (text ?? '').replace(/[\s\u00a0]/g, '').replace(/\u2212/g, '-')
  if (delimiter === ';' && /^[+-]?[\d.]*,\d+$/.test(s)) s = s.replace(/\./g, '').replace(',', '.')
  else if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '')
  return s === '' ? NaN : Number(s)
}

export function parseTable(text: string): Table {
  const clean = text.replace(/^\uFEFF/, '')
  const first = clean.split(/\r?\n/).find((l) => l.trim() !== '') ?? ''
  const delimiter = ['\t', ';', ',', '|']
    .map((d) => ({ d, n: first.split(d).length }))
    .reduce((a, b) => (b.n > a.n ? b : a)).d
  const rows = split(clean, delimiter)
  const width = Math.max(0, ...rows.slice(0, 50).map((r) => r.length))
  // 첫 줄에 숫자가 둘 이상이면 이름 줄이 없는 표로 본다
  const named =
    rows.length > 0 && rows[0].filter((v) => Number.isFinite(toNumber(v, delimiter))).length < 2
  const headers = Array.from({ length: width }, (_, i) => (named && rows[0][i]) || `#${i + 1}`)
  const body = named ? rows.slice(1) : rows
  return { headers, rows: body.slice(0, MAX_ROWS), delimiter, cut: body.length > MAX_ROWS }
}

const NAMES: Record<keyof Omit<Columns, 'group'>, RegExp> = {
  actual:
    /(^|[^a-z])(actual|true|truth|target|observed|y|label|measured)([^a-z]|$)|실제|정답|실측|관측|実測|実際|实际|真实/i,
  predicted: /pred|forecast|estimat|fitted|y_?hat|예측|추정|予測|预测/i,
  lower: /(^|[^a-z])(lower|low|lo|min)([^a-z]|$)|하한|下限/i,
  upper: /(^|[^a-z])(upper|high|hi|max)([^a-z]|$)|상한|上限/i,
}

/** 이름과 값을 보고 어느 열이 무엇인지 짐작한다. */
export function guessColumns(table: Table): Columns {
  const sample = table.rows.slice(0, 200)
  const numeric = table.headers.map(
    (_, i) =>
      sample.length > 0 &&
      sample.filter((r) => Number.isFinite(toNumber(r[i], table.delimiter))).length >=
        sample.length * 0.6,
  )
  const used = new Set<number>()
  const find = (re: RegExp) => {
    const i = table.headers.findIndex((h, n) => numeric[n] && !used.has(n) && re.test(h))
    if (i >= 0) used.add(i)
    return i
  }
  // predicted 를 먼저 찾는다. "y_pred" 가 y 로 잡히지 않게
  let predicted = find(NAMES.predicted)
  let actual = find(NAMES.actual)
  const lower = find(NAMES.lower),
    upper = find(NAMES.upper)
  const free = () => {
    const i = numeric.findIndex((ok, n) => ok && !used.has(n))
    if (i >= 0) used.add(i)
    return i
  }
  if (actual < 0) actual = free()
  if (predicted < 0) predicted = free()
  // 나누어 볼 열은 글자로 된 것 가운데 서로 다른 값이 둘에서 열둘 사이인 첫 열
  const group = table.headers.findIndex((_, i) => {
    if (numeric[i] || used.has(i)) return false
    const kinds = new Set(sample.map((r) => r[i] ?? ''))
    return kinds.size >= 2 && kinds.size <= 12 && kinds.size < sample.length
  })
  return { actual, predicted, lower: upper < 0 ? -1 : lower, upper: lower < 0 ? -1 : upper, group }
}

export type Mine = {
  data: Observation[]
  /** 숫자가 아니어서 뺀 줄 수 */
  skipped: number
  hasInterval: boolean
  groups: string[]
}

export function toObservations(table: Table, columns: Columns): Mine {
  const { actual, predicted, lower, upper, group } = columns
  const hasInterval = lower >= 0 && upper >= 0
  const data: Observation[] = []
  let skipped = 0
  if (actual < 0 || predicted < 0) return { data, skipped: 0, hasInterval, groups: [] }
  table.rows.forEach((row, index) => {
    const num = (i: number) => toNumber(row[i], table.delimiter)
    const a = num(actual),
      p = num(predicted),
      lo = hasInterval ? num(lower) : p,
      hi = hasInterval ? num(upper) : p
    if (![a, p, lo, hi].every(Number.isFinite)) {
      skipped++
      return
    }
    data.push({
      id: `#${index + 1}`,
      index,
      actual: a,
      predicted: p,
      residual: a - p,
      absoluteError: Math.abs(a - p),
      machine: (group >= 0 ? row[group] || '—' : '') as Observation['machine'],
      date: '',
      lower: Math.min(lo, hi),
      upper: Math.max(lo, hi),
    })
  })
  return { data, skipped, hasInterval, groups: [...new Set(data.map((d) => String(d.machine)))] }
}

/** 결정계수. 실제값이 모두 같으면 셈할 수 없다. */
export function rSquared(data: Observation[]): number | null {
  if (data.length < 2) return null
  const mean = data.reduce((s, d) => s + d.actual, 0) / data.length
  const total = data.reduce((s, d) => s + (d.actual - mean) ** 2, 0)
  return total === 0 ? null : 1 - data.reduce((s, d) => s + d.residual ** 2, 0) / total
}

/** 1, 2, 5 로 시작하는 가까운 수로 맞춘다. */
export function niceStep(value: number): number {
  if (!(value > 0)) return 1
  const base = 10 ** Math.floor(Math.log10(value))
  const n = value / base
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * base
}

/** 허용 오차 막대의 칸과 끝, 처음 값. 처음 값은 절대오차의 80% 지점 가까이에 둔다. */
export function toleranceRange(data: Observation[]) {
  const errors = data.map((d) => d.absoluteError)
  const step = niceStep((quantile(errors, 0.98) || 1) / 50)
  const max = Math.max(step * 10, Math.ceil((quantile(errors, 0.98) * 1.3) / step) * step)
  const start = Math.max(step, Math.round(quantile(errors, 0.8) / step) * step)
  return { step, max, start: Math.min(max, start) }
}

/** 점이 너무 많으면 고르게 덜어 그린다. 지표는 늘 전체로 셈한다. */
export function thin(data: Observation[], limit = 2500): Observation[] {
  if (data.length <= limit) return data
  // 가장 크게 벗어난 점은 빠지지 않게 먼저 담는다
  const worst = new Set(
    [...data]
      .sort((a, b) => b.absoluteError - a.absoluteError)
      .slice(0, 100)
      .map((d) => d.index),
  )
  const every = data.length / (limit - 100)
  let next = 0
  return data.filter((d, i) => {
    if (worst.has(d.index)) return true
    if (i < next) return false
    next += every
    return true
  })
}
