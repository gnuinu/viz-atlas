import { describe, expect, it } from 'vitest'
import { createDataset, defaults, metrics, toCSV } from './data'
import {
  guessColumns,
  MAX_ROWS,
  niceStep,
  parseTable,
  rSquared,
  thin,
  toleranceRange,
  toNumber,
  toObservations,
} from './mine'

const read = (text: string) => {
  const table = parseTable(text)
  const columns = guessColumns(table)
  return { table, columns, ...toObservations(table, columns) }
}

describe('my data', () => {
  it('finds columns by name, in any order', () => {
    const r = read('site,y_pred,y_true\nA,2,1\nB,4,5\nA,3,3')
    expect(r.columns).toMatchObject({ actual: 2, predicted: 1, group: 0 })
    expect(r.data.map((d) => d.residual)).toEqual([-1, 1, 0])
    expect(r.groups).toEqual(['A', 'B'])
  })
  it('reads spreadsheets pasted with tabs, Korean names and thousands separators', () => {
    const r = read('실제값\t예측값\n"1,200"\t1,150.5\n900\t950')
    expect(r.data.map((d) => [d.actual, d.predicted])).toEqual([
      [1200, 1150.5],
      [900, 950],
    ])
  })
  it('reads semicolon files with decimal commas', () => {
    expect(read('actual;pred\n1,5;2\n1.234,5;3').data.map((d) => d.actual)).toEqual([1.5, 1234.5])
    expect(toNumber('1,5')).toBeNaN()
  })
  it('works without a header row and skips broken rows', () => {
    const r = read('1,2\n3,4\n\n5,x\n7,8')
    expect(r.table.headers).toEqual(['#1', '#2'])
    expect(r.data).toHaveLength(3)
    expect(r.skipped).toBe(1)
  })
  it('keeps quoted delimiters and line breaks inside one cell', () => {
    const t = parseTable('name,actual,predicted\n"a, ""b""\nc",1,2')
    expect(t.rows).toEqual([['a, "b"\nc', '1', '2']])
  })
  it('uses intervals only when both ends exist', () => {
    expect(read('actual,pred,lower\n1,2,0').hasInterval).toBe(false)
    const r = read('actual,pred,lower,upper\n1,2,0,3\n9,2,0,3')
    expect(r.hasInterval).toBe(true)
    expect(metrics(r.data, 1).coverage).toBe(50)
  })
  it('round-trips the CSV exported by this app', () => {
    const data = createDataset('equipment', 'A')
    const r = read(toCSV(data, defaults))
    expect(r.data).toHaveLength(360)
    expect(r.hasInterval).toBe(true)
    expect(metrics(r.data, 5).mae).toBeCloseTo(metrics(data, 5).mae, 3)
    expect(new Set(r.groups)).toEqual(new Set(['EQ-01', 'EQ-02', 'EQ-03']))
  })
  it('cuts very long tables and says so', () => {
    const t = parseTable('a,b\n' + '1,2\n'.repeat(MAX_ROWS + 5))
    expect(t.rows).toHaveLength(MAX_ROWS)
    expect(t.cut).toBe(true)
  })
  it('gives nothing for empty or wordy input', () => {
    expect(read('').data).toEqual([])
    expect(read('hello world').data).toEqual([])
    expect(read('a,b\nx,y').data).toEqual([])
  })
  it('scores fit and picks a usable tolerance at any scale', () => {
    expect(rSquared(read('a,p\n1,1\n2,2\n3,3').data)).toBe(1)
    expect(rSquared(read('a,p\n2,1\n2,2').data)).toBeNull()
    expect([0.03, 0.2, 17, 480].map(niceStep).map((v) => Number(v.toPrecision(3)))).toEqual([
      0.02, 0.2, 20, 500,
    ])
    for (const k of [0.001, 1, 1e6]) {
      const data = createDataset('balanced', 'A').map((d) => ({
        ...d,
        absoluteError: d.absoluteError * k,
      }))
      const r = toleranceRange(data)
      expect(r.start).toBeGreaterThan(0)
      expect(r.start).toBeLessThanOrEqual(r.max)
      expect(r.max / r.step).toBeLessThan(200)
    }
  })
  it('thins dense plots but keeps the worst errors', () => {
    const data = Array.from({ length: 9000 }, (_, i) => ({
      ...createDataset('balanced', 'A')[0],
      index: i,
      absoluteError: i === 4321 ? 99 : 1,
    }))
    const few = thin(data)
    expect(few.length).toBeLessThan(2700)
    expect(few.some((d) => d.index === 4321)).toBe(true)
  })
})
