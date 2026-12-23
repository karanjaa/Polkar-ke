import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CARGO_CLASSES, ESTIMATOR_DEFAULTS, MODES, ORIGINS } from '../data/freight.js'
import { billingNote, estimateFreight } from '../lib/freight.js'
import { formatMoney } from '../lib/money.js'
import { pick } from '../lib/i18n.js'
import { useI18n } from '../i18n.jsx'

function NumField({ label, value, onChange, min = 0, step = 1, suffix }) {
  return (
    <label className="estimator__field">
      <span>{label}</span>
      <span className="estimator__input">
        <input
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix && <em>{suffix}</em>}
      </span>
    </label>
  )
}

export default function FreightEstimator({ compact = false }) {
  const { lang, t } = useI18n()
  const [originId, setOriginId] = useState(ESTIMATOR_DEFAULTS.originId)
  const [cargo, setCargo] = useState(ESTIMATOR_DEFAULTS.cargo)
  const [pieces, setPieces] = useState(String(ESTIMATOR_DEFAULTS.pieces))
  const [weightKg, setWeightKg] = useState(String(ESTIMATOR_DEFAULTS.weightKg))
  const [lengthCm, setLengthCm] = useState(String(ESTIMATOR_DEFAULTS.lengthCm))
  const [widthCm, setWidthCm] = useState(String(ESTIMATOR_DEFAULTS.widthCm))
  const [heightCm, setHeightCm] = useState(String(ESTIMATOR_DEFAULTS.heightCm))

  const result = useMemo(
    () =>
      estimateFreight({
        originId,
        cargo,
        pieces,
        weightKg,
        lengthCm,
        widthCm,
        heightCm,
      }),
    [originId, cargo, pieces, weightKg, lengthCm, widthCm, heightCm],
  )

  const origin = ORIGINS.find((item) => item.id === originId) ?? ORIGINS[0]
  const modeInfo = MODES[0]
  const cargoInfo = CARGO_CLASSES.find((item) => item.id === cargo) ?? CARGO_CLASSES[0]
  const dimsFilled = Number(lengthCm) > 0 && Number(widthCm) > 0 && Number(heightCm) > 0
  const nairobi = t({ en: 'Nairobi', zh: '内罗毕' })

  return (
    <div className={compact ? 'estimator estimator--compact' : 'estimator'}>
      <form className="estimator__form" onSubmit={(event) => event.preventDefault()}>
        <div className="estimator__row">
          {ORIGINS.length > 1 ? (
            <label className="estimator__field">
              <span>{t({ en: 'Shipping from', zh: '发货地' })}</span>
              <select value={originId} onChange={(event) => setOriginId(event.target.value)}>
                {ORIGINS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {t(item.label)}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div className="estimator__field">
              <span>{t({ en: 'Shipping from', zh: '发货地' })}</span>
              <p className="estimator__static">
                {t(origin.label)} → {nairobi}
              </p>
            </div>
          )}

          <div className="estimator__field">
            <span>{t({ en: 'Mode', zh: '运输方式' })}</span>
            <p className="estimator__static">{t(modeInfo.label)}</p>
          </div>
        </div>

        <div className="estimator__field">
          <span>{t({ en: 'What is in the parcel?', zh: '包裹里是什么？' })}</span>
          <div
            className="segmented segmented--wide"
            role="group"
            aria-label={t({ en: 'Cargo class', zh: '货物类型' })}
          >
            {CARGO_CLASSES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === cargo ? 'seg is-active' : 'seg'}
                aria-pressed={item.id === cargo}
                onClick={() => setCargo(item.id)}
              >
                {t(item.short)}
              </button>
            ))}
          </div>
          <p className="estimator__hint">{t(cargoInfo.note)}</p>
        </div>

        <div className="estimator__row estimator__row--tight">
          <NumField label={t({ en: 'Parcels', zh: '包裹件数' })} value={pieces} onChange={setPieces} min={1} />
          <NumField
            label={t({ en: 'Total weight', zh: '总重量' })}
            value={weightKg}
            onChange={setWeightKg}
            step={0.1}
            suffix="kg"
          />
        </div>

        <div className="estimator__row estimator__row--tight">
          <NumField label={t({ en: 'Length', zh: '长' })} value={lengthCm} onChange={setLengthCm} suffix="cm" />
          <NumField label={t({ en: 'Width', zh: '宽' })} value={widthCm} onChange={setWidthCm} suffix="cm" />
          <NumField label={t({ en: 'Height', zh: '高' })} value={heightCm} onChange={setHeightCm} suffix="cm" />
        </div>

        <p className="estimator__hint">
          {t({
            en: `Dimensions are per parcel; weight is the whole consignment. ${pick(modeInfo.note, 'en')}.`,
            zh: `尺寸为单件包裹的尺寸；重量为整批货的总重。${pick(modeInfo.note, 'zh')}。`,
          })}
        </p>
      </form>

      <div className="estimator__result">
        <p className="eyebrow">
          {t({ en: 'Estimate', zh: '估算' })} · {t(origin.short)} → {nairobi}
        </p>
        <p className="estimator__amount">{formatMoney(result.billedCents)}</p>
        <p className="estimator__rate">
          {result.rateLine}
          {result.surchargeApplied && t({ en: ' · restricted cargo', zh: ' · 受限货物' })}
        </p>

        <dl className="metrics">
          <div>
            <dt>{t({ en: 'Actual weight', zh: '实际重量' })}</dt>
            <dd>{result.actualKg} kg</dd>
          </div>
          <div>
            <dt>{t({ en: 'Volumetric weight', zh: '体积重量' })}</dt>
            <dd>{result.volumetricKg} kg</dd>
          </div>
          <div className="metrics__hero">
            <dt>{t({ en: 'Chargeable weight', zh: '计费重量' })}</dt>
            <dd>{result.chargeableKg} kg</dd>
          </div>
        </dl>

        <p className="estimator__note">{billingNote(result, lang)}</p>

        {result.surchargeApplied && (
          <p className="estimator__note estimator__note--surcharge">
            {t({
              en: 'Batteries and liquids are restricted cargo and carry a higher air rate. Some carriers will not accept loose lithium cells at all — we check before booking.',
              zh: '电池和液体属于受限货物，空运费率更高。部分承运人完全不接收散装锂电池——我们会在订舱前先确认。',
            })}
          </p>
        )}

        {dimsFilled && (
          <p className="estimator__formula">
            {`${lengthCm}×${widthCm}×${heightCm} × ${result.pieces} ÷ 6000 = ${result.volumetricKg} kg`}
          </p>
        )}

        {!result.confirmed && (
          <p className="estimator__pending">
            {t({ en: 'This rate is still being confirmed — treat the figure as indicative.', zh: '该费率仍在确认中——此数字仅供参考。' })}
          </p>
        )}

        <p className="estimator__disclaimer">
          {t({
            en: 'Estimate only — excludes product cost, duty, VAT and insurance. The firm quote follows verified weight and measurements.',
            zh: '仅为估算——不含货款、关税、增值税和保险。正式报价以核实后的重量和尺寸为准。',
          })}
        </p>

        <Link to="/request?tier=personal-shopping" className="btn btn--primary btn--block">
          {t({ en: 'Get a firm quote', zh: '获取正式报价' })}
        </Link>
      </div>
    </div>
  )
}
