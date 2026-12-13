import { resumeData } from './data/resumeData';
import Contact from './components/Contact';
import CardLayoutEditor from './components/CardLayoutEditor';
import Education from './components/Education';
import Experience from './components/Experience';
import Hero from './components/Hero';
import NavBar from './components/NavBar';
import Projects from './components/Projects';
import Skills from './components/Skills';

const App = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <main className="page">
        <div className="page-ambience" aria-hidden="true">
          <span className="ambient-blob blob-red" />
          <span className="ambient-blob blob-green" />
          <span className="ambient-blob blob-rust" />
          <span className="ambient-bubble bubble-one" />
          <span className="ambient-bubble bubble-two" />
          <span className="ambient-bubble bubble-three" />
          <span className="ambient-bubble bubble-four" />
        </div>

        <div className="wrap">
          <NavBar />
          <Hero />

          <div className="bento details-grid">
            <Experience />
            <Skills />
          </div>

          <Projects />
          <Education />
          <Contact />

          <footer className="site-footer mono" data-layout-anchor-id="footer">
            <span>© {year} {resumeData.personalDetails.name}</span>
            <a href="#top">Back to top ↑</a>
          </footer>
        </div>
      </main>
      <CardLayoutEditor />
    </>
  );
};

export default App;
