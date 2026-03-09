import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../constatns'
import { styles } from '../styles'
import { github } from '../assets'
import { StarsCanvas } from './canvas'
import { useLanguage } from '../i18n/LanguageContext'

const ProjectDetail = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { t, locale } = useLanguage()
  const project = projects.find(p => p.slug === slug)

  if (!project) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-4xl font-bold mb-4">{t('projectDetail.notFound')}</h1>
          <button
            onClick={() => navigate('/')}
            className="text-[#915eff] hover:underline text-lg"
          >
            {t('projectDetail.goBack')}
          </button>
        </div>
      </div>
    )
  }

  const fullDesc = locale !== 'en' && project[`fullDescription_${locale}`]
    ? project[`fullDescription_${locale}`]
    : project.fullDescription

  const responsibilities = locale !== 'en' && project[`responsibilities_${locale}`]
    ? project[`responsibilities_${locale}`]
    : project.responsibilities

  return (
    <div className="relative z-0 bg-primary min-h-screen">
      {/* Back button */}
      <div className={`${styles.paddingX} pt-24 pb-4 max-w-7xl mx-auto`}>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-secondary hover:text-white transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          {t('projectDetail.backToProjects')}
        </button>
      </div>

      {/* Hero section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`${styles.paddingX} max-w-7xl mx-auto pb-10`}
      >
        <div className="relative w-full h-[300px] sm:h-[400px] rounded-2xl overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="tag-pill text-xs mb-3 inline-block">{project.role}</span>
            <h1 className="text-white text-3xl sm:text-5xl font-bold">{project.name}</h1>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className={`${styles.paddingX} max-w-7xl mx-auto pb-20`}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Description */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-white text-2xl font-semibold mb-4">{t('projectDetail.aboutProject')}</h2>
              <p className="text-secondary text-[16px] leading-[28px]">
                {fullDesc}
              </p>
            </div>

            {/* Responsibilities */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-white text-2xl font-semibold mb-4">{t('projectDetail.whatIDid')}</h2>
              <ul className="space-y-3">
                {responsibilities.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-3 text-secondary text-[15px] leading-[24px]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#915eff] mt-2 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Screenshots */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-white text-2xl font-semibold mb-4">{t('projectDetail.screenshots')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(project.screenshots || [project.image]).map((src, i) => (
                  <div key={i} className="rounded-xl overflow-hidden border border-white/5">
                    <img
                      src={src}
                      alt={`${project.name} screenshot ${i + 1}`}
                      className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Tech stack */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-white text-lg font-semibold mb-4">{t('projectDetail.techStack')}</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag.name} className="tag-pill text-[13px]">
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-white text-lg font-semibold mb-4">{t('projectDetail.links')}</h3>
              <div className="space-y-3">
                {project.source_code_link && (
                  <a
                    href={project.source_code_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                  >
                    <img src={github} alt="github" className="w-6 h-6" />
                    {t('projectDetail.sourceCode')}
                  </a>
                )}
                {project.live_link && (
                  <a
                    href={project.live_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-secondary hover:text-white transition-colors"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                    {t('projectDetail.liveWebsite')}
                  </a>
                )}
                {!project.source_code_link && !project.live_link && (
                  <p className="text-secondary text-sm">{t('projectDetail.privateProject')}</p>
                )}
              </div>
            </div>

            {/* Role */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-white text-lg font-semibold mb-2">{t('projectDetail.myRole')}</h3>
              <p className="text-[#915eff] font-medium">{project.role}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stars background */}
      <StarsCanvas />
    </div>
  )
}

export default ProjectDetail
