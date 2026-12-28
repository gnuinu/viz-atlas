import { useMemo, useRef, useState } from 'react'
import type { ClipboardEvent, DragEvent } from 'react'
import { ChevronDown, FileUp, RotateCcw, ScanLine, Table2 } from 'lucide-react'
import { ChartCard } from './ChartCard'
import { digitsFor, ECDFPlot, IntervalPlot, ScatterPlot, withUnit } from './Charts'
import { createDataset, metrics } from './data'
import { useTranslation } from './i18n'
import type { Language } from './i18n'
import {
  guessColumns,
  MAX_ROWS,
  parseTable,
  rSquared,
  thin,
  toleranceRange,
  toObservations,
} from './mine'
import type { Columns } from './mine'

type Input = { text: string; file: string | null; columns: Columns | null; unit: string }
const empty: Input = { text: '', file: null, columns: null, unit: '' }
/** 다른 메뉴에 다녀와도 남아 있게 둔다. 저장하지는 않으므로 새로고침하면 사라진다. */
let kept = empty

/** 글자가 깨지지 않게 읽는다. 한국어 엑셀의 CSV 는 UTF-8 이 아닐 때가 많다. */
async function readFile(file: File, language: Language) {
  const bytes = await file.arrayBuffer()
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    const old = { ko: 'euc-kr', en: 'windows-1252', ja: 'shift_jis', zh: 'gb18030' }[language]
    return new TextDecoder(old).decode(bytes)
  }
}

function example() {
  const rows = createDataset('equipment', 'A').map((d) =>
    [d.machine, d.actual, d.predicted, d.lower, d.upper]
      .map((v) => (typeof v === 'number' ? v.toFixed(2) : v))
      .join(','),
  )
  return ['line,actual,predicted,lower,upper', ...rows].join('\n')
}

export function MyData() {
  const { t, language } = useTranslation()
  const [input, setInput] = useState<Input>(kept)
  const [over, setOver] = useState(false)
  const [failed, setFailed] = useState(false)
  const [group, setGroup] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const [chosenTolerance, setTolerance] = useState<number | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const put = (patch: Partial<Input>) => {
    kept = { ...kept, ...patch }
    setInput(kept)
    setPicked(null)
    setGroup('')
    setTolerance(null)
  }
  const load = (text: string, file: string | null = null) => {
    setFailed(false)
    put({ text, file, columns: null })
  }
  async function open(file: File | undefined) {
    if (!file) return
    try {
      load(await readFile(file, language), file.name)
    } catch {
      setFailed(true)
    }
  }

  const table = useMemo(() => parseTable(input.text), [input.text])
  const guess = useMemo(() => guessColumns(table), [table])
  const columns = input.columns ?? guess
  const mine = useMemo(() => toObservations(table, columns), [table, columns])
  const range = useMemo(() => toleranceRange(mine.data), [mine])
  const tolerance = chosenTolerance ?? range.start
  const data = useMemo(
    () => (group ? mine.data.filter((d) => d.machine === group) : mine.data),
    [mine, group],
  )
  const drawn = useMemo(() => thin(data), [data])
  const m = useMemo(() => metrics(data, tolerance), [data, tolerance])
  const r2 = useMemo(() => rSquared(data), [data])
  const byGroup = useMemo(
    () =>
      mine.groups
        .map((name) => ({
          name,
          ...metrics(
            mine.data.filter((d) => d.machine === name),
            tolerance,
          ),
        }))
        .sort((a, b) => b.mae - a.mae),
    [mine, tolerance],
  )
  const errorDigits = digitsFor([0, range.max], 2)
  const num = (v: number) =>
    v.toLocaleString('en-US', {
      minimumFractionDigits: errorDigits,
      maximumFractionDigits: errorDigits,
    })
  const unit = input.unit.trim()
  const step = Number(range.step.toPrecision(3))
  const toleranceText = `±${Number(tolerance.toPrecision(6)).toLocaleString('en-US', { maximumFractionDigits: 12 })}${unit && ` ${unit}`}`
  const select = (id: string) => setPicked((old) => (old === id ? null : id))
  const ready = data.length > 1
  const worst = byGroup[0]?.mae || 1

  const column = (key: keyof Columns, label: string, optional: boolean) => (
    <label className="mine-column" key={key}>
      <span className="field-label">{label}</span>
      <span className="select-wrap">
        <select
          aria-label={label}
          value={columns[key]}
          onChange={(e) => put({ columns: { ...columns, [key]: Number(e.target.value) } })}
        >
          {(optional || columns[key] < 0) && <option value={-1}>{t('없음')}</option>}
          {table.headers.map((name, i) => (
            <option key={i} value={i}>
              {name}
            </option>
          ))}
        </select>
        <ChevronDown size={15} />
      </span>
    </label>
  )
  const legend = (
    <div className="legend">
      <span>
        <i className="teal" />
        {t('허용 오차 이내')}
      </span>
      <span>
        <i className="coral" />
        {t('허용 오차 초과')}
      </span>
    </div>
  )

  return (
    <>
      <div className="page-intro">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> {t('내 데이터')}
          </div>
          <h1>{t('내 예측은 어떤 모양일까요?')}</h1>
          <p className="intro-copy">
            {t('실제값과 예측값이 담긴 표를 붙여 넣으면 같은 차트로 보여 줍니다.')}
          </p>
        </div>
        <span className="collection-badge">{t('이 브라우저 안에서만 읽습니다')}</span>
      </div>

      <section
        className={`control-panel mine-input ${over ? 'is-over' : ''}`}
        aria-label={t('표 넣기')}
        onDragOver={(e: DragEvent) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e: DragEvent) => {
          e.preventDefault()
          setOver(false)
          void open(e.dataTransfer.files[0])
        }}
      >
        {input.file ? (
          <div className="mine-file">
            <Table2 size={18} /> <strong>{input.file}</strong>
          </div>
        ) : (
          <textarea
            value={input.text}
            onChange={(e) => load(e.target.value)}
            onPaste={(e: ClipboardEvent) => {
              // 표 전체를 바꿔 붙이는 일이 대부분이라, 글이 비었을 때는 큰 표도 한 번에 읽는다
              if (input.text) return
              e.preventDefault()
              load(e.clipboardData.getData('text/plain'))
            }}
            spellCheck={false}
            rows={6}
            aria-label={t('표 붙여 넣기')}
            placeholder={'actual,predicted\n71.2,69.8\n64.0,66.1\n…'}
          />
        )}
        <div className="mine-actions">
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.tsv,.txt,text/csv,text/plain"
            hidden
            onChange={(e) => {
              void open(e.target.files?.[0])
              e.target.value = ''
            }}
          />
          <button className="button dark" onClick={() => fileRef.current?.click()}>
            <FileUp size={15} /> {t('CSV 파일 열기')}
          </button>
          {input.text ? (
            <button className="button" onClick={() => load('')}>
              <RotateCcw size={15} /> {t('비우기')}
            </button>
          ) : (
            <button className="button" onClick={() => load(example())}>
              <ScanLine size={15} /> {t('예시로 보기')}
            </button>
          )}
          <p className="mine-hint">
            {t(
              '엑셀이나 스프레드시트에서 복사해 붙여 넣어도 됩니다. 파일을 이 칸에 끌어다 놓아도 열립니다.',
            )}
          </p>
        </div>
        {table.headers.length > 1 && (
          <div className="mine-columns">
            {column('actual', t('실제값'), false)}
            {column('predicted', t('예측값'), false)}
            {column('group', t('나누어 볼 열'), true)}
            {column('lower', t('구간 아래 끝'), true)}
            {column('upper', t('구간 위 끝'), true)}
            <label className="mine-column">
              <span className="field-label">{t('단위')}</span>
              <input
                type="text"
                value={input.unit}
                maxLength={8}
                placeholder={t('없음')}
                onChange={(e) => {
                  kept = { ...kept, unit: e.target.value }
                  setInput(kept)
                }}
              />
            </label>
          </div>
        )}
        {(input.text.trim() || failed) && (
          <p className={`mine-status ${ready && !failed ? '' : 'is-bad'}`} role="status">
            {failed
              ? t('파일을 읽지 못했습니다. CSV로 저장한 파일인지 확인해 주세요.')
              : ready || group
                ? t('{0}줄을 읽었습니다.', mine.data.length.toLocaleString('en-US'))
                : t('숫자로 된 열이 두 개 필요합니다. 실제값과 예측값 열을 골라 주세요.')}
            {!failed && mine.data.length > 0 && mine.skipped > 0 && (
              <> {t('숫자가 아닌 {0}줄은 뺐습니다.', mine.skipped.toLocaleString('en-US'))}</>
            )}
            {!failed && table.cut && (
              <> {t('길어서 앞의 {0}줄만 봅니다.', MAX_ROWS.toLocaleString('en-US'))}</>
            )}
          </p>
        )}
      </section>

      {mine.data.length > 1 && (
        <>
          <section className="control-panel mine-tune" aria-label={t('데이터 탐색 설정')}>
            <label>
              <span className="field-label">
                {t('허용 오차')} <output className="tolerance-value">{toleranceText}</output>
              </span>
              <input
                type="range"
                min={step}
                max={range.max}
                step={step}
                value={tolerance}
                onChange={(e) => setTolerance(Number(e.target.value))}
                aria-label={t('허용 오차')}
                aria-valuetext={toleranceText}
              />
            </label>
            {mine.groups.length > 1 && (
              <div className="machine-filter">
                <span className="field-label">{table.headers[columns.group]}</span>
                {['', ...mine.groups.slice(0, 12)].map((name) => (
                  <button
                    key={name}
                    aria-pressed={group === name}
                    className={group === name ? 'filter-chip active' : 'filter-chip'}
                    onClick={() => {
                      setGroup(name)
                      setPicked(null)
                    }}
                  >
                    {name || t('전체')}
                  </button>
                ))}
              </div>
            )}
          </section>

          <div className="metric-grid" aria-label={t('선택된 데이터의 평가 지표')}>
            <div className="metric">
              <div className="metric-label">
                {t('평균 절대오차')} <span>MAE</span>
              </div>
              <div className="metric-value" data-testid="mine-mae">
                {num(m.mae)}
                <small>{unit}</small>
              </div>
              <div className="metric-note">{t('예측이 평균적으로 벗어난 거리')}</div>
            </div>
            <div className="metric">
              <div className="metric-label">
                {t('제곱근 평균제곱오차')} <span>RMSE</span>
              </div>
              <div className="metric-value">
                {num(m.rmse)}
                <small>{unit}</small>
              </div>
              <div className="metric-note">
                {r2 === null ? t('큰 오차에 더 민감한 지표') : t('결정계수 R² {0}', r2.toFixed(3))}
              </div>
            </div>
            <div className="metric">
              <div className="metric-label">
                {t('평균 잔차')} <span>BIAS</span>
              </div>
              <div className="metric-value">
                {m.bias > 0 ? '+' : ''}
                {num(m.bias)}
                <small>{unit}</small>
              </div>
              <div className="metric-note">
                {Math.abs(m.bias) < m.rmse * 0.1
                  ? t('0에 가까울수록 방향성 편향이 작음')
                  : m.bias > 0
                    ? t('양수: 실제값보다 낮게 예측')
                    : t('음수: 실제값보다 높게 예측')}
              </div>
            </div>
            <div className="metric highlight">
              <div className="metric-label">
                {t('허용 오차 충족률')} <span>WITHIN {toleranceText}</span>
              </div>
              <div className="metric-value">
                {m.within.toFixed(1)}
                <small>%</small>
              </div>
              <div className="metric-note">
                {mine.hasInterval
                  ? t('구간이 실제값을 포함한 비율 {0}%', m.coverage.toFixed(1))
                  : t(
                      '{0} / {1}개 샘플이 기준 충족',
                      data.filter((d) => d.absoluteError <= tolerance).length,
                      data.length,
                    )}
              </div>
            </div>
          </div>

          <div className="chart-grid">
            <ChartCard
              number="01"
              subtitle="PARITY PLOT"
              title={t('실제값과 예측값')}
              tag={
                drawn.length < data.length
                  ? t('{0}개 표시', drawn.length.toLocaleString('en-US'))
                  : undefined
              }
              footer={
                <>
                  <span className="footer-mark">↗</span>
                  {t('대각선에 가까울수록 정확한 예측입니다. 음영은 허용 오차 범위입니다.')}
                </>
              }
            >
              {legend}
              <ScatterPlot
                data={drawn}
                tolerance={tolerance}
                selectedId={picked}
                onSelect={select}
                unit={unit}
              />
            </ChartCard>
            <ChartCard
              number="02"
              subtitle="RESIDUAL PLOT"
              title={t('오차 속 패턴')}
              tag={t('실제 − 예측')}
              footer={
                <>
                  <span className="footer-mark">±</span>
                  {t('0 위는 과소예측, 아래는 과대예측입니다. 오차의 방향과 산포를 살펴보세요.')}
                </>
              }
            >
              {legend}
              <ScatterPlot
                data={drawn}
                tolerance={tolerance}
                selectedId={picked}
                onSelect={select}
                unit={unit}
                residual
              />
            </ChartCard>
            <ChartCard
              number="03"
              subtitle="CUMULATIVE ERROR"
              title={t('어디까지 허용할 수 있을까요?')}
              className={mine.hasInterval || byGroup.length > 1 ? '' : 'is-wide'}
              footer={t('{0} 안에 {1}%가 들어옵니다.', toleranceText, m.within.toFixed(1))}
            >
              <ECDFPlot a={data} b={[]} tolerance={tolerance} model="A" unit={unit} />
            </ChartCard>
            {mine.hasInterval && (
              <ChartCard
                number="04"
                subtitle="PREDICTION INTERVALS"
                title={t('예측 구간과 실제값')}
                tag={t('{0}개 표시', Math.min(36, data.length))}
                footer={t(
                  '예측값 순서로 정렬해 고르게 뽑은 최대 36개입니다. 세로선은 예측 구간, 가로 눈금은 예측값, 점은 실제값입니다.',
                )}
              >
                <IntervalPlot
                  data={data}
                  selectedId={picked}
                  onSelect={select}
                  yLabel={withUnit(t('실제값 (nm)'), unit)}
                />
              </ChartCard>
            )}
            {byGroup.length > 1 && (
              <ChartCard
                number={mine.hasInterval ? '05' : '04'}
                subtitle="ERROR BY GROUP"
                title={t('{0}별 오차', table.headers[columns.group])}
                tag={t('오차가 큰 순서')}
                className={mine.hasInterval ? 'is-wide' : ''}
                footer={t('막대는 평균 절대오차입니다. 줄을 누르면 그 묶음만 봅니다.')}
              >
                <ul className="mine-groups">
                  {byGroup.slice(0, 12).map((g) => (
                    <li key={g.name}>
                      <button
                        aria-pressed={group === g.name}
                        onClick={() => {
                          setGroup(group === g.name ? '' : g.name)
                          setPicked(null)
                        }}
                      >
                        <strong>{g.name}</strong>
                        <span className="mine-bar">
                          <i style={{ width: `${(g.mae / worst) * 100}%` }} />
                        </span>
                        <b>{num(g.mae)}</b>
                        <small>
                          {t('표본 {0}개', g.count.toLocaleString('en-US'))} · {t('평균 잔차')}{' '}
                          {g.bias > 0 ? '+' : ''}
                          {num(g.bias)} · {t('허용 오차 이내')} {g.within.toFixed(0)}%
                        </small>
                      </button>
                    </li>
                  ))}
                </ul>
              </ChartCard>
            )}
          </div>
        </>
      )}
    </>
  )
}
