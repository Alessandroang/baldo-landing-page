import { content } from '../content'
import { useI18n } from '../i18nCore'
import { motion } from 'framer-motion'

export default function Spotlight() {
  const { t } = useI18n()
  const items = [
    { image: content.spotlight[0].image, title: t('spot_rit_title'), text: t('spot_rit_text') },
    { image: content.spotlight[1].image, title: t('spot_onl_title'), text: t('spot_onl_text') },
    { image: content.spotlight[2].image, title: t('spot_pal_title'), text: t('spot_pal_text') },
    { image: content.spotlight[3].image, title: t('spot_bac_title'), text: t('spot_bac_text') },
  ]
  return (
    <div className="container">
      <h2>Spotlight</h2>
      <div className="spotlight">
        {items.map((item, i) => (
          <motion.div
            key={item.image}
            className="spotlight-row"
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {i % 2 === 0 ? (
              <>
                <div className="spotlight-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <motion.div
                  className="spotlight-text"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              </>
            ) : (
              <>
                <motion.div
                  className="spotlight-text"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
                <div className="spotlight-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}