import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import { ctaBase, ctaSolid, focusRing } from './components/ui/styles';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Education from './pages/Education';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-dark-bg text-white pt-28 pb-20 px-4 md:px-8 text-center">
      <h1 className="text-7xl md:text-9xl font-black leading-none tracking-tighter text-lime-neon mb-4">404</h1>
      <p className="text-xl md:text-2xl font-bold uppercase tracking-widest text-zinc-400 mb-8 md:mb-10">Page Not Found</p>
      <Link to="/" className={`${ctaBase} ${ctaSolid} ${focusRing}`}>
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="experience" element={<Experience />} />
            <Route path="skills" element={<Skills />} />
            <Route path="projects" element={<Projects />} />
            <Route path="education" element={<Education />} />
            <Route path="certifications" element={<Certifications />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;