import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

import { github } from '../assets'
import { projects } from '../constatns'
import { SectionWrapper } from '../hoc'
import { styles } from '../styles'
import { fadeIn, textVariant } from '../utils/motion'
import { useLanguage } from '../i18n/LanguageContext'

const ProjectCard = (props) => {
	const {
		index,
		name,
		slug,
		description,
		tags,
		image,
		source_code_link,
		live_link,
		locale,
	} = props
	const navigate = useNavigate()
	const desc = locale !== 'en' && props[`description_${locale}`]
		? props[`description_${locale}`]
		: description

	return (
		<motion.div variants={fadeIn('up', 'spring', index * 0.5, 0.75)}>
			<div
				className='project-card rounded-2xl sm:w-[360px] w-full overflow-hidden cursor-pointer'
				onClick={() => navigate(`/project/${slug}`)}
			>
				<div className='relative w-full h-[230px]'>
					<img
						src={image}
						alt={name}
						className='w-full h-full object-cover'
					/>
					<div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
					<div className='absolute inset-0 flex justify-end m-3 gap-2'>
						{live_link && (
							<div
								onClick={(e) => { e.stopPropagation(); window.open(live_link, '_blank') }}
								className='w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex justify-center items-center cursor-pointer hover:bg-black/70 transition-colors border border-white/10'
								title='Live site'
							>
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
									<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
								</svg>
							</div>
						)}
						{source_code_link && (
							<div
								onClick={(e) => { e.stopPropagation(); window.open(source_code_link, '_blank') }}
								className='w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex justify-center items-center cursor-pointer hover:bg-black/70 transition-colors border border-white/10'
								title='Source code'
							>
								<img
									src={github}
									alt='github'
									className='w-1/2 h-1/2 object-contain'
								/>
							</div>
						)}
					</div>
				</div>
				<div className='p-5'>
					<h3 className='text-white font-semibold text-[22px]'>{name}</h3>
					<p className='mt-2 text-secondary text-[14px] leading-[22px]'>{desc}</p>
				</div>
				<div className='px-5 pb-5 flex flex-wrap gap-2'>
					{tags.map(tag => (
						<span
							key={tag.name}
							className='tag-pill text-[12px] py-1 px-3'
						>
							{tag.name}
						</span>
					))}
				</div>
			</div>
		</motion.div>
	)
}

const Works = () => {
	const { t, locale } = useLanguage()

	return (
		<>
			<motion.div variants={textVariant()}>
				<p className={styles.sectionSubText}>{t('works.subText')}</p>
				<h2 className={styles.sectionHeadText}>{t('works.headText')}</h2>
			</motion.div>

			<div className='w-full flex'>
				<motion.p
					variants={fadeIn('', '', 0.1, 1)}
					className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
				>
					{t('works.intro')}
				</motion.p>
			</div>

			<div className='mt-20 flex flex-wrap gap-7 justify-center'>
				{projects.map((project, index) => (
					<ProjectCard key={`project-${index}`} index={index} {...project} locale={locale} />
				))}
			</div>
		</>
	)
}

export default SectionWrapper(Works, '')
