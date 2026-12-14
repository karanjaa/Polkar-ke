import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CARGO_CLASSES, ESTIMATOR_DEFAULTS, MODES, ORIGINS } from '../data/freight.js'
import { billingNote, estimateFreight } from '../lib/freight.js'
import { formatMoney } from '../lib/money.js'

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

  return (
    <div className={compact ? 'estimator estimator--compact' : 'estimator'}>
      <form className="estimator__form" onSubmit={(event) => event.preventDefault()}>
        <div className="estimator__row">
          {ORIGINS.length > 1 ? (
            <label className="estimator__field">
              <span>Shipping from</span>
              <select value={originId} onChange={(event) => setOriginId(event.target.value)}>
                {ORIGINS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div className="estimator__field">
              <span>Shipping from</span>
              <p className="estimator__static">{origin.label} → Nairobi</p>
            </div>
          )}

          <div className="estimator__field">
            <span>Mode</span>
            <p className="estimator__static">{modeInfo.label}</p>
          </div>
        </div>

        <div className="estimator__field">
          <span>What is in the parcel?</span>
          <div className="segmented segmented--wide" role="group" aria-label="Cargo class">
            {CARGO_CLASSES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === cargo ? 'seg is-active' : 'seg'}
                aria-pressed={item.id === cargo}
                onClick={() => setCargo(item.id)}
              >
                {item.short}
              </button>
            ))}
          </div>
          <p className="estimator__hint">{cargoInfo.note}</p>
        </div>

        <div className="estimator__row estimator__row--tight">
          <NumField label="Parcels" value={pieces} onChange={setPieces} min={1} />
          <NumField label="Total weight" value={weightKg} onChange={setWeightKg} step={0.1} suffix="kg" />
        </div>

        <div className="estimator__row estimator__row--tight">
          <NumField label="Length" value={lengthCm} onChange={setLengthCm} suffix="cm" />
          <NumField label="Width" value={widthCm} onChange={setWidthCm} suffix="cm" />
          <NumField label="Height" value={heightCm} onChange={setHeightCm} suffix="cm" />
        </div>

        <p className="estimator__hint">
          Dimensions are per parcel; weight is the whole consignment. {modeInfo.note}.
        </p>
      </form>

      <div className="estimator__result">
        <p className="eyebrow">
          Estimate · {origin.short} → Nairobi
        </p>
        <p className="estimator__amount">{formatMoney(result.billedCents)}</p>
        <p className="estimator__rate">
          {result.rateLine}
          {result.surchargeApplied && ' · restricted cargo'}
        </p>

        <dl className="metrics">
          <div>
            <dt>Actual weight</dt>
            <dd>{result.actualKg} kg</dd>
          </div>
          <div>
            <dt>Volumetric weight</dt>
            <dd>{result.volumetricKg} kg</dd>
          </div>
          <div className="metrics__hero">
            <dt>Chargeable weight</dt>
            <dd>{result.chargeableKg} kg</dd>
          </div>
        </dl>

        <p className="estimator__note">{billingNote(result)}</p>

        {result.surchargeApplied && (
          <p className="estimator__note estimator__note--surcharge">
            Batteries and liquids are restricted cargo and carry a higher air rate. Some carriers
            will not accept loose lithium cells at all — we check before booking.
          </p>
        )}

        {dimsFilled && (
          <p className="estimator__formula">
            {`${lengthCm}×${widthCm}×${heightCm} × ${result.pieces} ÷ 6000 = ${result.volumetricKg} kg`}
          </p>
        )}

        {!result.confirmed && (
          <p className="estimator__pending">
            This rate is still being confirmed — treat the figure as indicative.
          </p>
        )}

        <p className="estimator__disclaimer">
          Estimate only — excludes product cost, duty, VAT and insurance. The firm quote follows
          verified weight and measurements.
        </p>

        <Link to="/request?tier=personal-shopping" className="btn btn--primary btn--block">
          Get a firm quote
        </Link>
      </div>
    </div>
  )
}
