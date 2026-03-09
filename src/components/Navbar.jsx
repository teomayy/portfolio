import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { styles } from '../styles';
import { navLinks } from '../constatns';
import { logo, menu, close} from '../assets';
import { useLanguage } from '../i18n/LanguageContext';

const locales = ['EN', 'RU', 'UZ']

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navTitles = {
    about: t('nav.about'),
    work: t('nav.work'),
    contact: t('nav.contact'),
  };

  return (
    <nav
     className={`
        ${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-20 transition-all duration-500
        ${scrolled
          ? 'bg-primary/80 backdrop-blur-lg border-b border-white/5'
          : 'bg-transparent'
        }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0,0);
          }}
        >
          <img src={logo} alt="logo" className="w-9 h-9 object-contain"/>
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            Ruziev &nbsp;
            <span className="sm:block hidden text-secondary font-normal">| Web3 Dev</span>
          </p>
        </Link>

        <div className="hidden sm:flex flex-row items-center gap-8">
          <ul className="list-none flex flex-row gap-8">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className={`${
                  active === link.id ? "text-white" : "text-secondary"
                } hover:text-white text-[16px] font-medium cursor-pointer transition-colors duration-300`}
                onClick={() => setActive(link.id)}
              >
                <a href={`#${link.id}`}>{navTitles[link.id]}</a>
              </li>
            ))}
          </ul>

          <div className="flex gap-1">
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l.toLowerCase())}
                className={`px-2.5 py-1 text-[13px] font-medium rounded-full transition-all duration-300 ${
                  locale === l.toLowerCase()
                    ? 'bg-[#915eff] text-white'
                    : 'bg-white/5 text-secondary hover:text-white border border-white/10'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:hidden flex flex-1 justify-end items-center gap-3">
          <div className="flex gap-1">
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l.toLowerCase())}
                className={`px-2 py-0.5 text-[12px] font-medium rounded-full transition-all duration-300 ${
                  locale === l.toLowerCase()
                    ? 'bg-[#915eff] text-white'
                    : 'bg-white/5 text-secondary border border-white/10'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer"
            onClick={() => setToggle(!toggle)}
          />
          <div className={`${!toggle ? 'hidden' : 'flex'} p-6 absolute top-16 right-0 mx-4 my-2 min-w-[160px] z-10 rounded-2xl bg-primary/90 backdrop-blur-xl border border-white/10`}>
            <ul className="list-none flex flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.id ? "text-white" : "text-secondary"
                  } font-medium cursor-pointer text-[16px] hover:text-white transition-colors`}
                  onClick={() => {
                    setToggle(false);
                    setActive(link.id);
                  }}
                >
                  <a href={`#${link.id}`}>{navTitles[link.id]}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
