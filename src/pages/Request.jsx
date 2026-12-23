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
import { useI18n } from '../i18n.jsx'
import { pick } from '../lib/i18n.js'

const hasWhatsApp = Boolean(String(SOURCING.whatsapp).replace(/\D/g, ''))
const hasInlineSend = Boolean(SOURCING.formspreeEndpoint)

function Field({ field, value, error, onChange }) {
  const { t } = useI18n()
  const wide = field.wide ? ' form__wide' : ''

  if (field.type === 'checkbox') {
    return (
      <label className={`check${wide}`}>
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{t(field.label)}</span>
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
      <span>{t(field.label)}</span>

      {field.type === 'textarea' && (
        <textarea rows={4} placeholder={t(field.placeholder)} {...shared} />
      )}
      {field.type === 'select' && (
        <select {...shared}>
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {t(option.label)}
            </option>
          ))}
        </select>
      )}
      {(field.type === 'text' ||
        field.type === 'url' ||
        field.type === 'date' ||
        field.type === 'tel') && (
        <input type={field.type} placeholder={t(field.placeholder)} autoComplete={field.autocomplete} {...shared} />
      )}

      {field.hint && !error && <em className="field__hint">{t(field.hint)}</em>}
      {error && <em className="field__error">{error}</em>}
    </label>
  )
}

export default function Request() {
  const { lang, t } = useI18n()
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
  const preview = useMemo(() => buildRequestText(form, serviceId, lang), [form, serviceId, lang])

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
        message: {
          en: 'Your browser blocked the clipboard. Select the text below and copy it manually.',
          zh: '您的浏览器阻止了剪贴板访问。请选中下方文字手动复制。',
        },
      })
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateRequest(form, serviceId, lang)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        kind: 'error',
        message: { en: 'A couple of fields need fixing before this can send.', zh: '发送前有几项需要修正。' },
      })
      return
    }

    if (!hasInlineSend) {
      setStatus({
        kind: 'hint',
        message: {
          en: 'Nothing is submitted from this page — press “Send on WhatsApp” and the brief opens in your chat, ready to send.',
          zh: '此页面不会直接提交任何内容——请按「通过 WhatsApp 发送」，需求单会在您的聊天窗口中打开，随时可以发送。',
        },
      })
      return
    }

    setStatus({ kind: 'sending', message: { en: 'Sending…', zh: '发送中…' } })
    try {
      await sendRequest(SOURCING.formspreeEndpoint, form, serviceId, lang)
      setStatus({
        kind: 'ok',
        message: { en: 'Sent. You will get a reply within one working day.', zh: '已发送。我们会在一个工作日内回复。' },
      })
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
          <p className="eyebrow">{t({ en: 'Sourcing', zh: '采购' })}</p>
          <h1>{t({ en: 'Tell us what you need', zh: '告诉我们您需要什么' })}</h1>
          <p className="page-head__lede">
            {t({
              en: 'Pick the service that fits, send the brief, and we come back with options and a full landed cost. Nothing is bought or booked until you approve the quote.',
              zh: '选择最适合的服务，提交需求单，我们会带着可选方案和完整的到岸成本回复您。在您确认报价之前，我们不会购买任何东西，也不会预订任何舱位。',
            })}
          </p>
        </header>

        <div className="tabs" role="tablist" aria-label={t({ en: 'Service', zh: '服务' })}>
          {SERVICES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === serviceId}
              className={item.id === serviceId ? 'tab is-active' : 'tab'}
              onClick={() => selectService(item.id)}
            >
              <span className="tab__name">{t(item.name)}</span>
              <span className="tab__audience">{t(item.audience)}</span>
            </button>
          ))}
        </div>

        <div className="request">
          <div className="panel">
            <div className="service-intro">
              <h2>{t(service.tagline)}</h2>
              <p>{t(service.summary)}</p>
              <ul className="service-intro__includes">
                {service.includes.map((item) => (
                  <li key={pick(item)}>{t(item)}</li>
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
                  <span>{t({ en: 'How we reply', zh: '如何联系您' })}</span>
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
                    {status.kind === 'sending'
                      ? t({ en: 'Sending…', zh: '发送中…' })
                      : t({ en: 'Send request', zh: '提交需求' })}
                  </button>
                )}

                {hasWhatsApp ? (
                  briefReady ? (
                    <a
                      className="btn btn--primary"
                      href={whatsappLink(form, serviceId, lang)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t({ en: 'Send on WhatsApp', zh: '通过 WhatsApp 发送' })}
                    </a>
                  ) : (
                    <button type="button" className="btn btn--primary" disabled>
                      {t({ en: 'Send on WhatsApp', zh: '通过 WhatsApp 发送' })}
                    </button>
                  )
                ) : briefReady ? (
                  <a className="btn btn--primary" href={mailtoLink(form, serviceId, lang)}>
                    {t({ en: 'Send by email', zh: '通过邮件发送' })}
                  </a>
                ) : (
                  <button type="button" className="btn btn--primary" disabled>
                    {t({ en: 'Send by email', zh: '通过邮件发送' })}
                  </button>
                )}

                <button type="button" className="btn btn--ghost" onClick={handleCopy}>
                  {copied ? t({ en: 'Copied ✓', zh: '已复制 ✓' }) : t({ en: 'Copy the brief', zh: '复制需求单' })}
                </button>
              </div>

              <p className="request__sendhint">
                {t({
                  en: 'Opens WhatsApp with the brief filled in. Nothing is sent until you press send in the chat — and the quote comes back the same way.',
                  zh: '会打开 WhatsApp 并填好需求单。在聊天里按下发送之前不会发出任何内容——报价也通过同一个聊天发回。',
                })}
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
                  {t(status.message)}
                </p>
              )}
            </form>
          </div>

          <aside className="request__aside">
            <div className="panel">
              <h2>{t({ en: 'What happens next', zh: '接下来会发生什么' })}</h2>
              <ol className="steps">
                <li>
                  <strong>{t({ en: 'We read the brief.', zh: '我们阅读需求单。' })}</strong>{' '}
                  {t({
                    en: 'If something is unclear we ask before searching, not after.',
                    zh: '有不明确的地方，我们会在开始寻找之前先问清楚，而不是事后再说。',
                  })}
                </li>
                <li>
                  <strong>{t({ en: 'You get options and a landed cost.', zh: '您会收到可选方案和到岸成本。' })}</strong>{' '}
                  {t({
                    en: 'Goods, freight, duty and delivery, itemised.',
                    zh: '货款、运费、关税和送货费，逐项列明。',
                  })}
                </li>
                <li>
                  <strong>{t({ en: 'You approve, then we spend.', zh: '您确认后，我们才付款。' })}</strong>{' '}
                  {t({
                    en: 'No purchase and no booking until you say yes to the quote.',
                    zh: '在您同意报价之前，不采购、不订舱。',
                  })}
                </li>
              </ol>
              <p className="request__note">{t(SOURCING.responseNote)}</p>
            </div>

            <div className="panel">
              <h2>{t({ en: 'What makes a good brief', zh: '怎样写好一份需求单' })}</h2>
              <ul className="notice-list">
                <li>
                  {t({
                    en: 'Dimensions or a size reference — “about the size of a large mug”.',
                    zh: '尺寸或大小参照——比如「大约一个马克杯那么大」。',
                  })}
                </li>
                <li>{t({ en: 'Material and colour, especially what you want to avoid.', zh: '材质和颜色，尤其是您不想要的。' })}</li>
                <li>{t({ en: 'Your real deadline, including shipping time.', zh: '真实的截止时间，包括运输时间。' })}</li>
                <li>{t({ en: 'A budget per item, not per order.', zh: '单品预算，而不是整单预算。' })}</li>
              </ul>
            </div>

            <div className="panel panel--notice">
              <h2>{t({ en: 'Not sure it exists?', zh: '不确定它是否存在？' })}</h2>
              <p>
                {t({
                  en: 'Send it anyway. Half of what we source started as a request with no obvious supplier. If you already know the parcel size, the',
                  zh: '照样发过来。我们采购的东西里，有一半最初都是没有明显供应商的请求。如果您已经知道包裹的尺寸，',
                })}{' '}
                <Link to="/shipping">{t({ en: 'freight estimate', zh: '运费估算' })}</Link>{' '}
                {t({
                  en: 'will tell you roughly what shipping costs before you commit.',
                  zh: '会告诉您大概的运费，再决定也不迟。',
                })}
              </p>
            </div>
          </aside>
        </div>

        <details className="request__preview">
          <summary>{t({ en: 'See exactly what gets sent', zh: '查看实际发送的内容' })}</summary>
          <pre className="code-block">{preview}</pre>
        </details>
      </div>
    </section>
  )
}
