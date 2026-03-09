import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import { motion } from 'framer-motion';
import 'react-vertical-timeline-component/style.min.css';

import { styles } from "../styles";
import { experiences } from "../constatns";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { useLanguage } from '../i18n/LanguageContext';

const ExperienceCard = ({ experience, locale }) => {
  const points = locale !== 'en' && experience[`points_${locale}`]
    ? experience[`points_${locale}`]
    : experience.points;

  return (
    <VerticalTimelineElement
      contentStyle={{ background: "rgba(255,255,255,0.03)", color: '#fff', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', boxShadow: 'none' }}
      contentArrowStyle={{ borderRight: '7px solid rgba(255,255,255,0.06)' }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
         <img
          src={experience.icon}
          alt={experience.company_name}
          className="w-[60%] h-[60%] object-contain"
         />
        </div>
      }
    >
      <div>
        <h3 className="text-white text-[22px] font-semibold">{experience.title}</h3>
        <p className="text-secondary text-[15px] font-medium" style={{ margin: 0 }}>
          {experience.company_name}
        </p>
      </div>

      <ul className="mt-5 list-disc ml-5 space-y-2">
        {points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 text-[14px] pl-1 tracking-wider"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
}

const Experience = () => {
  const { t, locale } = useLanguage()

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t('experience.subText')}</p>
        <h2 className={styles.sectionHeadText}>{t('experience.headText')}</h2>
      </motion.div>
      <div className="mt-20 flex flex-col">
        <VerticalTimeline lineColor="rgba(255,255,255,0.06)">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} locale={locale}/>
          ))}
        </VerticalTimeline>
      </div>
    </>
  )
}

export default SectionWrapper(Experience, "work")
