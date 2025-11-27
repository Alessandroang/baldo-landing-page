import { createContext, useContext } from 'react'

export type Locale = 'it' | 'en'
export const dict: Record<string, Record<Locale, string>> = {
  brand: { it: 'Andrea Baldoffei', en: 'Andrea Baldoffei' },
  nav_home: { it: 'Home', en: 'Home' },
  nav_bio: { it: 'Bio', en: 'Bio' },
  nav_showreel: { it: 'Showreel', en: 'Showreel' },
  nav_gallery: { it: 'Foto', en: 'Photos' },
  nav_credits: { it: 'Crediti', en: 'Credits' },
  nav_media: { it: 'Media', en: 'Media' },
  nav_contact: { it: 'Contatti', en: 'Contact' },
  hero_role: { it: 'Attore • Teatro • Cinema • TV', en: 'Actor • Theatre • Cinema • TV' },
  hero_cta_showreel: { it: 'Guarda il showreel', en: 'Watch showreel' },
  hero_cta_book: { it: 'Prenota', en: 'Book' },
  section_bio: { it: 'Biografia', en: 'Biography' },
  section_showreel: { it: 'Showreel', en: 'Showreel' },
  section_gallery: { it: 'Photo Gallery', en: 'Photo Gallery' },
  section_credits: { it: 'Crediti', en: 'Credits' },
  section_media: { it: 'Media', en: 'Media' },
  section_contact: { it: 'Contatti', en: 'Contact' },
  about_p1: {
    it: 'Attore professionista con esperienza in teatro, cinema e televisione. Formazione accademica completa e lavoro con compagnie e registi tra Italia ed Europa.',
    en: 'Professional actor with experience in theatre, cinema and television. Academic training and work with companies and directors across Italy and Europe.'
  },
  about_p2: {
    it: 'Specializzato in ruoli drammatici e contemporanei, con attenzione a movimento scenico, improvvisazione e costruzione del personaggio. Disponibile per casting, tour e progetti audiovisivi.',
    en: 'Specialised in dramatic and contemporary roles, focusing on movement, improvisation and character building. Available for casting, tours and audiovisual projects.'
  },
  spot_rit_title: { it: 'Ritratto', en: 'Portrait' },
  spot_rit_text: { it: 'Scatto promozionale in studio, luce morbida e taglio cinematografico.', en: 'Studio promotional shot, soft light and cinematic cut.' },
  spot_onl_title: { it: 'On Location', en: 'On Location' },
  spot_onl_text: { it: 'Riprese in esterna per una produzione indipendente ambientata in città.', en: 'Outdoor shooting for an independent production set in the city.' },
  spot_pal_title: { it: 'Palcoscenico', en: 'On Stage' },
  spot_pal_text: { it: 'Momento live in scena con compagnia, intensità e presenza scenica.', en: 'Live moment on stage with company, intensity and presence.' },
  spot_bac_title: { it: 'Backstage', en: 'Backstage' },
  spot_bac_text: { it: 'Durante le riprese di un corto drammatico, direzione attoriale sul set.', en: 'During the shooting of a dramatic short, acting direction on set.' },
  press_note: { it: 'Per materiali aggiuntivi o richieste specifiche, contattare la sezione Contatti.', en: 'For additional materials or specific requests, please contact the Contact section.' },
  form_name: { it: 'Nome', en: 'Name' },
  form_email: { it: 'Email', en: 'Email' },
  form_message: { it: 'Messaggio', en: 'Message' },
  form_send: { it: 'Invia', en: 'Send' },
  mail_subject: { it: 'Richiesta di contatto da', en: 'Contact request from' }
}

export type I18nValue = { locale: Locale; setLocale: (l: Locale) => void; t: (k: keyof typeof dict) => string }
export const I18nCtx = createContext<I18nValue | null>(null)

export function useI18n() {
  const ctx = useContext(I18nCtx)
  if (!ctx) throw new Error('I18nProvider missing')
  return ctx
}