import { useState, type FormEvent } from 'react'
import { useI18n } from '../i18nCore'

export default function Contact() {
  const { t } = useI18n()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const to = 'official@andreabaldoffei.com'
    const subject = `${t('mail_subject')} ${name || 'Sito'}`
    const body = `Nome: ${name}\nEmail: ${email}\n\n${message}`
    const url = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = url
  }

  return (
    <div className="container narrow">
      <h2>{t('section_contact')}</h2>
      <form className="form" onSubmit={submit}>
        <div className="field">
          <label>{t('form_name')}</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Il tuo nome" />
        </div>
        <div className="field">
          <label>{t('form_email')}</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nome@email.com" />
        </div>
        <div className="field">
          <label>{t('form_message')}</label>
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Scrivi qui" rows={5} />
        </div>
        <button className="btn primary" type="submit">{t('form_send')}</button>
      </form>
    </div>
  )
}