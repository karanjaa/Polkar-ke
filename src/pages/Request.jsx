import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SOURCING } from '../data/site.js'
import { COMMON_FIELDS, SERVICES, getService } from '../data/services.js'
import {
  buildRequestText,
  emptyRequest,
  mailtoLink,
  sendRequest,
  validateRequest,
  whatsappLink,
} from '../lib/sourcing.js'

const hasWhatsApp = Boolean(String(SOURCING.whatsapp).replace(/\D/g, ''))
const hasInlineSend = Boolean(SOURCING.formspreeEndpoint)

function Field({ field, value, error, onChange }) {
  const wide = field.wide ? ' form__wide' : ''

  if (field.type === 'checkbox') {
    return (
      <label className={`check${wide}`}>
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{field.label}</span>
      </label>
    )
  }

  const shared = {
    id: field.name,
    value: value ?? '',
    'aria-invalid': Boolean(error),
    onChange: (event) => onChange(event.target.value),
  }

  return (
    <label className={wide}>
      <span>{field.label}</span>

      {field.type === 'textarea' && (
        <textarea rows={4} placeholder={field.placeholder} {...shared} />
      )}
      {field.type === 'select' && (
        <select {...shared}>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )}
      {(field.type === 'text' ||
        field.type === 'url' ||
        field.type === 'date' ||
        field.type === 'tel') && (
        <input type={field.type} placeholder={field.placeholder} autoComplete={field.autocomplete} {...shared} />
      )}

      {field.hint && !error && <em className="field__hint">{field.hint}</em>}
      {error && <em className="field__error">{error}</em>}
    </label>
  )
}

export default function Request() {
  const [params, setParams] = useSearchParams()
  const requestedTier = params.get('tier')
  const initialTier = SERVICES.some((service) => service.id === requestedTier)
    ? requestedTier
    : SERVICES[0].id

  const [serviceId, setServiceId] = useState(initialTier)
  const [form, setForm] = useState(() => emptyRequest(initialTier))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ kind: 'idle', message: '' })
  const [copied, setCopied] = useState(false)

  const service = useMemo(() => getService(serviceId), [serviceId])
  const preview = useMemo(() => buildRequestText(form, serviceId), [form, serviceId])

  function selectService(id) {
    setServiceId(id)
    setForm((current) => ({ ...emptyRequest(id), name: current.name, contact: current.contact }))
    setErrors({})
    setStatus({ kind: 'idle', message: '' })
    setParams(id === SERVICES[0].id ? {} : { tier: id }, { replace: true })
  }

  function update(fieldName, value) {
    setForm((current) => ({ ...current, [fieldName]: value }))
    setErrors((current) => ({ ...current, [fieldName]: undefined }))
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(preview)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setStatus({
        kind: 'error',
        message: 'Your browser blocked the clipboard. Select the text below and copy it manually.',
      })
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateRequest(form, serviceId)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ kind: 'error', message: 'A couple of fields need fixing before this can send.' })
      return
    }

    if (!hasInlineSend) {
      setStatus({
        kind: 'hint',
        message:
          'Nothing is submitted from this page — press “Send on WhatsApp” and the brief opens in your chat, ready to send.',
      })
      return
    }

    setStatus({ kind: 'sending', message: 'Sending…' })
    try {
      await sendRequest(SOURCING.formspreeEndpoint, form, serviceId)
      setStatus({ kind: 'ok', message: 'Sent. You will get a reply within one working day.' })
      setForm(emptyRequest(serviceId))
    } catch (error) {
      setStatus({ kind: 'error', message: error.message })
    }
  }

  const briefReady = String(form.item ?? '').trim().length > 0

  return (
    <section className="section section--top">
      <div className="shell">
        <header className="page-head">
          <p className="eyebrow">Sourcing</p>
          <h1>Tell us what you need</h1>
          <p className="page-head__lede">
            Pick the service that fits, send the brief, and we come back with options and a full
            landed cost. Nothing is bought or booked until you approve the quote.
          </p>
        </header>

        <div className="tabs" role="tablist" aria-label="Service">
          {SERVICES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === serviceId}
              className={item.id === serviceId ? 'tab is-active' : 'tab'}
              onClick={() => selectService(item.id)}
            >
              <span className="tab__name">{item.name}</span>
              <span className="tab__audience">{item.audience}</span>
            </button>
          ))}
        </div>

        <div className="request">
          <div className="panel">
            <div className="service-intro">
              <h2>{service.tagline}</h2>
              <p>{service.summary}</p>
              <ul className="service-intro__includes">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="form__grid">
                {service.fields.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    value={form[field.name]}
                    error={errors[field.name]}
                    onChange={(value) => update(field.name, value)}
                  />
                ))}

                <div className="form__wide form__divider">
                  <span>How we reply</span>
                </div>

                {COMMON_FIELDS.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    value={form[field.name]}
                    error={errors[field.name]}
                    onChange={(value) => update(field.name, value)}
                  />
                ))}
              </div>

              <div className="request__actions">
                {hasInlineSend && (
                  <button type="submit" className="btn btn--primary" disabled={status.kind === 'sending'}>
                    {status.kind === 'sending' ? 'Sending…' : 'Send request'}
                  </button>
                )}

                {hasWhatsApp ? (
                  briefReady ? (
                    <a
                      className="btn btn--primary"
                      href={whatsappLink(form, serviceId)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Send on WhatsApp
                    </a>
                  ) : (
                    <button type="button" className="btn btn--primary" disabled>
                      Send on WhatsApp
                    </button>
                  )
                ) : briefReady ? (
                  <a className="btn btn--primary" href={mailtoLink(form, serviceId)}>
                    Send by email
                  </a>
                ) : (
                  <button type="button" className="btn btn--primary" disabled>
                    Send by email
                  </button>
                )}

                <button type="button" className="btn btn--ghost" onClick={handleCopy}>
                  {copied ? 'Copied ✓' : 'Copy the brief'}
                </button>
              </div>

              <p className="request__sendhint">
                Opens WhatsApp with the brief filled in. Nothing is sent until you press send in the
                chat — and the quote comes back the same way.
              </p>

              {status.kind !== 'idle' && (
                <p
                  className={
                    status.kind === 'ok'
                      ? 'status status--ok'
                      : status.kind === 'error'
                        ? 'status status--error'
                        : 'status'
                  }
                  role={status.kind === 'error' ? 'alert' : 'status'}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>

          <aside className="request__aside">
            <div className="panel">
              <h2>What happens next</h2>
              <ol className="steps">
                <li>
                  <strong>We read the brief.</strong> If something is unclear we ask before
                  searching, not after.
                </li>
                <li>
                  <strong>You get options and a landed cost.</strong> Goods, freight, duty and
                  delivery, itemised.
                </li>
                <li>
                  <strong>You approve, then we spend.</strong> No purchase and no booking until you
                  say yes to the quote.
                </li>
              </ol>
              <p className="request__note">{SOURCING.responseNote}</p>
            </div>

            <div className="panel">
              <h2>What makes a good brief</h2>
              <ul className="notice-list">
                <li>Dimensions or a size reference — “about the size of a large mug”.</li>
                <li>Material and colour, especially what you want to avoid.</li>
                <li>Your real deadline, including shipping time.</li>
                <li>A budget per item, not per order.</li>
              </ul>
            </div>

            <div className="panel panel--notice">
              <h2>Not sure it exists?</h2>
              <p>
                Send it anyway. Half of what we source started as a request with no obvious
                supplier. If you already know the parcel size, the{' '}
                <Link to="/shipping">freight estimate</Link> will tell you roughly what shipping
                costs before you commit.
              </p>
            </div>
          </aside>
        </div>

        <details className="request__preview">
          <summary>See exactly what gets sent</summary>
          <pre className="code-block">{preview}</pre>
        </details>
      </div>
    </section>
  )
}
