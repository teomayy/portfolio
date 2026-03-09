import React from "react";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constatns";
import { styles } from "../styles";
import { motion } from "framer-motion";
import { textVariant } from "../utils/motion";
import { useLanguage } from '../i18n/LanguageContext';

const Tech = () => {
  const { t } = useLanguage()

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t('tech.subText')}</p>
        <h2 className={styles.sectionHeadText}>{t('tech.headText')}</h2>
      </motion.div>
      <div className="mt-14 flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology) => (
          <div className="w-28 h-28" key={technology.name}>
            <BallCanvas icon={technology.icon}/>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "")
