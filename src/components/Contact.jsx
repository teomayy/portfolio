import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'

import { faTelegram } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { SectionWrapper } from '../hoc'
import { styles } from '../styles'
import { slideIn } from '../utils/motion'
import { EarthCanvas } from './canvas'
import { useLanguage } from '../i18n/LanguageContext'

const Contact = () => {
	const { t } = useLanguage()
	const formRef = useRef()
	const [form, setForm] = useState({
		name: '',
		email: '',
		message: '',
	})

	const [loading, setLoading] = useState(false)

	const handleChange = e => {
		const { name, value } = e.target
		setForm({ ...form, [name]: value })
	}

	const handleSubmit = e => {
		e.preventDefault()
		setLoading(true)
		emailjs
			.send(
				'service_i56qt1c',
				'template_9hrvirm',
				{
					from_name: form.name,
					to_name: 'Ibroximjon',
					from_email: form.email,
					to_email: 'teo.maybebaby@gmail.com',
					message: form.message,
				},
				'RHk0TlHkgXiMCznBs'
			)
			.then(
				() => {
					setLoading(false)
					alert(t('contact.successAlert'))
					setForm({ name: '', email: '', message: '' })
				},
				error => {
					setLoading(false)
					console.log(error)
					alert(t('contact.errorAlert'))
				}
			)
	}

	return (
		<div className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}>
			<motion.div
				variants={slideIn('left', 'tween', 0.2, 1)}
				className='flex-[0.75] glass-card p-8 rounded-2xl'
			>
				<p className={styles.sectionSubText}>{t('contact.subText')}</p>
				<h3 className={styles.sectionHeadText}>{t('contact.headText')}</h3>

				<div className='flex items-center gap-4 mt-4 mb-6'>
					<a
						className='flex items-center gap-2 text-secondary hover:text-white transition-colors'
						href='https://t.me/Ibrokhimjon998'
						target='_blank'
						rel='noopener noreferrer'
					>
						<FontAwesomeIcon icon={faTelegram} size='2x' color='#915eff' />
						<span>{t('contact.telegram')}</span>
					</a>
					<span className='text-secondary'>|</span>
					<span className='text-secondary'>+998 33 073 33 73</span>
				</div>

				<form ref={formRef} onSubmit={handleSubmit} className='mt-8 flex flex-col gap-6'>
					<label className='flex flex-col'>
						<span className='text-white font-medium mb-3'>{t('contact.nameLabel')}</span>
						<input
							type='text'
							name='name'
							required
							value={form.name}
							onChange={handleChange}
							placeholder={t('contact.namePlaceholder')}
							className='bg-white/5 py-4 px-6 placeholder:text-secondary text-white rounded-xl outline-none border border-white/10 font-medium focus:border-[#915eff] transition-colors'
						/>
					</label>
					<label className='flex flex-col'>
						<span className='text-white font-medium mb-3'>{t('contact.emailLabel')}</span>
						<input
							type='email'
							name='email'
							required
							value={form.email}
							onChange={handleChange}
							placeholder={t('contact.emailPlaceholder')}
							className='bg-white/5 py-4 px-6 placeholder:text-secondary text-white rounded-xl outline-none border border-white/10 font-medium focus:border-[#915eff] transition-colors'
						/>
					</label>
					<label className='flex flex-col'>
						<span className='text-white font-medium mb-3'>{t('contact.messageLabel')}</span>
						<textarea
							rows='5'
							name='message'
							value={form.message}
							onChange={handleChange}
							placeholder={t('contact.messagePlaceholder')}
							className='bg-white/5 py-4 px-6 placeholder:text-secondary text-white rounded-xl outline-none border border-white/10 font-medium resize-none focus:border-[#915eff] transition-colors'
						/>
					</label>
					<button
						type='submit'
						className='bg-[#915eff] py-3 px-8 outline-none w-fit text-white font-semibold rounded-xl hover:bg-[#7c3aed] transition-colors'
					>
						{loading ? t('contact.sending') : t('contact.send')}
					</button>
				</form>
			</motion.div>

			<motion.div
				variants={slideIn('right', 'tween', 0.2, 1)}
				className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
			>
				<EarthCanvas />
			</motion.div>
		</div>
	)
}

export default SectionWrapper(Contact, 'contact')
