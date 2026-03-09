import React from 'react'
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { services } from '../constatns';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';
import { useLanguage } from '../i18n/LanguageContext';

const serviceKeys = ['service_backend', 'service_web3', 'service_mobile', 'service_fullstack']

const ServiceCard = ({index, title, icon}) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", 0.5 * index, 0.75)}
      className="xs:w-[250px] w-full"
    >
      <div className="glass-card rounded-2xl py-8 px-8 min-h-[280px] flex justify-evenly items-center flex-col cursor-pointer">
        <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
          <img src={icon} alt={title} className="w-12 h-12 object-contain"/>
        </div>
        <h3 className="text-white text-[18px] font-semibold text-center">{title}</h3>
      </div>
    </motion.div>
  )
}

const About = () => {
  const { t } = useLanguage()

  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>{t('about.subText')}</p>
      <h2 className={styles.sectionHeadText}>{t('about.headText')}</h2>
    </motion.div>

    <motion.p
      variants={fadeIn("", "", 0.1, 1)}
      className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
    >
        {t('about.bio')}
    </motion.p>

    <div className="mt-20 flex flex-wrap gap-10 justify-center">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} icon={service.icon} title={t(`about.${serviceKeys[index]}`)} />
      ))}
    </div>
    </>
  )
}

export default SectionWrapper(About, "about");
