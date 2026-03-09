import React from 'react'
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant} from '../utils/motion';
import { testimonials } from '../constatns';
import { useLanguage } from '../i18n/LanguageContext';

const FeedbackCard = ({index, testimonial, name, designation, company, image, locale, item}) => {
  const text = locale !== 'en' && item[`testimonial_${locale}`]
    ? item[`testimonial_${locale}`]
    : testimonial

  return (
    <motion.div
      variants={fadeIn("", "spring", index * 0.5, 0.75)}
      className="glass-card p-8 rounded-2xl xs:w-[320px] w-full"
    >
      <p className="text-[#915eff] font-bold text-[42px] leading-none">"</p>
      <div className="mt-1">
        <p className="text-white tracking-wider text-[16px] leading-[26px]">{text}</p>
        <div className="mt-7 flex justify-between items-center gap-1">
          <div className="flex-1 flex flex-col">
            <p className="text-white font-medium text-[15px]">
              <span className="purple-text-gradient">@</span>{name}
            </p>
            <p className="mt-1 text-secondary text-[12px]">
              {designation} of {company}
            </p>
          </div>
          <img
            src={image}
            alt={`feedback-by-${name}`}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-white/10"
          />
        </div>
      </div>
    </motion.div>
  )
}

const Feedbacks = () => {
  const { t, locale } = useLanguage()

  return (
    <div className="mt-12 rounded-2xl">
      <div className={`${styles.padding} rounded-2xl min-h-[300px]`}>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>{t('feedbacks.subText')}</p>
          <h2 className={styles.sectionHeadText}>{t('feedbacks.headText')}</h2>
        </motion.div>
      </div>
      <div className={`${styles.paddingX} -mt-20 pb-14 flex flex-wrap gap-7 justify-center`}>
        {testimonials.map((testimonial, index) => (
          <FeedbackCard
            key={testimonial.name}
            index={index}
            {...testimonial}
            item={testimonial}
            locale={locale}
          />
        ))}
      </div>
    </div>
  )
}

export default SectionWrapper(Feedbacks, "")
