import { useMemo, useState } from 'react'
import type { Observation } from './data'
import { useTranslation } from './i18n'

// Each ridge is one day's residual distribution, smoothed with a 1.5 nm Gaussian kernel.
// Use a common vertical scale so the relative heights of different days stay meaningful.
function makeRidges(data: Observation[]) {
  const days = new Map<string, Observation[]>()
  let extent = 10
  for (const row of data) {
    const rows = days.get(row.date) ?? []
    rows.push(row)
    days.set(row.date, rows)
    extent = Math.max(extent, Math.ceil((Math.abs(row.residual) + 3) / 5) * 5)
  }
  const groups = [...days].sort(([a], [b]) => a.localeCompare(b))
  const densities = groups.map(([, rows]) =>
    Array.from({ length: 109 }, (_, i) => {
      const x = extent * (i / 54 - 1)
      return (
        rows.reduce((sum, row) => sum + Math.exp(-0.5 * ((x - row.residual) / 1.5) ** 2), 0) /
        rows.length
      )
    }),
  )
  const peak = Math.max(0.01, ...densities.flat())
  return {
    extent,
    ridges: groups.map(([date, rows], i) => {
      const depth = groups.length > 1 ? i / (groups.length - 1) : 1
      const x = 74 - 60 * depth
      const y = 119 + 112 * depth
      const path = densities[i]
        .map(
          (density, j) =>
            (j === 0 ? 'M' : 'L') +
            (x + j * 3.15).toFixed(1) +
            ' ' +
            (y - (105 * density) / peak).toFixed(1),
        )
        .join(' ')
      return { date, mean: rows.reduce((sum, row) => sum + row.residual, 0) / rows.length, path }
    }),
  }
}

export function ResidualAtlas({ data }: { data: Observation[] }) {
  const { t } = useTranslation()
  const { extent, ridges } = useMemo(() => makeRidges(data), [data])
  const [day, setDay] = useState(18)
  const index = Math.min(day, ridges.length - 1)
  const selected = ridges[index]
  if (!selected)
    return <p className="atlas-figure">{t('선택한 조건에 해당하는 샘플이 없습니다.')}</p>
  return (
    <figure className="atlas-figure">
      <figcaption>
        <span className="atlas-key" />
        {t('날짜별 잔차 분포')}
        <span className="atlas-unit">nm</span>
      </figcaption>
      <svg
        className="atlas-ridges"
        viewBox="0 0 432 254"
        role="img"
        aria-label={t('각 곡선은 하루의 잔차 분포를 나타냅니다.')}
      >
        {ridges.map(({ path, date }, i) => (
          <path
            key={date}
            d={path}
            className="atlas-ridge"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setDay(i)
            }}
          />
        ))}
        <path className="atlas-trace" d={selected.path} />
        <g className="atlas-axis" aria-hidden="true">
          <text x="14" y="249">
            −{extent}
          </text>
          <text x="184" y="249" textAnchor="middle">
            0
          </text>
          <text x="354" y="249" textAnchor="end">
            +{extent}
          </text>
        </g>
      </svg>
      <div className="atlas-readout">
        <time dateTime={selected.date}>{selected.date.slice(5).replace('-', '.')}</time>
        <input
          type="range"
          min="0"
          max={ridges.length - 1}
          value={index}
          onChange={(e) => setDay(Number(e.target.value))}
          aria-label={t('분포를 살펴볼 날짜')}
          aria-valuetext={selected.date}
          disabled={ridges.length < 2}
        />
        <span>
          {t('평균 잔차')} <b>{selected.mean.toFixed(1)} nm</b>
        </span>
      </div>
    </figure>
  )
}
