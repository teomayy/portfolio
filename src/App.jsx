import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {About, Contact, Experience, Feedbacks, Hero, Navbar, Tech, Works, StarsCanvas} from './components';
import ProjectDetail from './components/ProjectDetail';
import { LanguageProvider } from './i18n/LanguageContext';

const Home = () => (
  <>
    <Hero />
    <div className="section-divider" />
    <About />
    <div className="section-divider" />
    <Experience />
    <div className="section-divider" />
    <Tech />
    <div className="section-divider" />
    <Works />
    <div className="section-divider" />
    <Feedbacks />
    <div className="relative z-0">
      <Contact />
      <StarsCanvas />
    </div>
  </>
)

const App = () => {
  return (
   <BrowserRouter>
    <LanguageProvider>
    <div className="relative z-0 bg-primary">
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:slug" element={<ProjectDetail />} />
      </Routes>
    </div>
    </LanguageProvider>
   </BrowserRouter>
  )
}

export default App
