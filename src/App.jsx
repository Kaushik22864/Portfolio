import React, { useEffect, useState } from 'react'


function Header({onNavClick, active}){
  const [menuOpen, setMenuOpen] = useState(false)
  const handleNavClick = (e, id) => {
    setMenuOpen(false)
    onNavClick(e, id)
  }

  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="#home" onClick={e=>handleNavClick(e,'home')}>Kaushik Raj Joshi</a>
        <nav className={"nav " + (menuOpen ? 'open' : '')}>
          {['home','about','skills','projects','experience','education','certificates','contact'].map(k=> (
            <a key={k} href={'#'+k} onClick={e=>handleNavClick(e,k)} className={active===k? 'active':''}>{k[0].toUpperCase()+k.slice(1)}</a>
          ))}
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={()=>setMenuOpen(open=>!open)}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>
    </header>
  )
}

function Section({id, children, className}){
  return (
    <section id={id} className={"section " + (className||'')}>{children}</section>
  )
}

export default function App(){
  const [active, setActive] = useState('home')
  const year = new Date().getFullYear()

  useEffect(()=>{
    const sections = Array.from(document.querySelectorAll('main section'))
    function onScroll(){
      const pos = window.scrollY + 120
      let current = sections[0]
      for(const s of sections){ if(s.offsetTop <= pos) current = s }
      setActive(current.id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  function scrollTo(e, id){
    e.preventDefault()
    const el = document.getElementById(id)
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'})
  }



  return (
    <div>
      <Header onNavClick={scrollTo} active={active} />
      <main>
        <section id="home" className="hero">
          <div className="wrap hero-inner">
            <div className="hero-text">
              <h1>Hi, I'm Kaushik - a Computer Science undergraduate building reliable, usable software</h1>
              <p className="lead">I create thoughtful front-ends and testable back-ends, write clear docs, and help make software more reliable through practical QA and careful review.</p>
              <p className="cta-row">
                <a className="btn" href="#projects" onClick={e=>scrollTo(e,'projects')}>View projects</a>
                <a className="btn ghost" href="#contact" onClick={e=>scrollTo(e,'contact')}>Get in touch</a>
              </p>
            </div>
            <aside className="hero-card">
              <h2>Contact</h2>
              <p><strong>Email:</strong> <a href="mailto:joshirajkaushik@gmail.com">joshirajkaushik@gmail.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+9779823781999">+977 9823781999</a></p>
              <p><strong>Location:</strong> Bhaktapur, Nepal</p>
              <hr />
              <h3>Quick facts</h3>
              <ul>
                <li>BSc Computer Science (Hons.) - IIMS College</li>
                <li>Languages: Python, Java, JavaScript, PHP</li>
                <li>QA tools: Postman, Figma, MS Excel</li>
                <li>Data & databases: Tableau, MongoDB, MySQL</li>
              </ul>
            </aside>
          </div>
        </section>

        <Section id="about">
          <div className="wrap">
            <h2>About</h2>
            <p className="muted">I’m a Computer Science (Hons.) undergraduate with strong analytical, problem-solving, documentation, and communication skills. I have experience working across web and application projects and understanding the Software Development Life Cycle (SDLC). I enjoy turning complex requirements into clear, testable solutions.</p>
            <h3>Professional summary</h3>
            <p>I have foundational knowledge of Quality Assurance, including exploratory testing, test case and checklist preparation, bug reporting, and API testing using Postman. I am also interested in data analysis and motivated to develop skills in data interpretation, analysis, and reporting. Detail-oriented and eager to learn, I aim to contribute to software quality and data-driven decision-making through practical experience.</p>
          </div>
        </Section>

        <Section id="skills">
          <div className="wrap">
            <h2>Skills</h2>
            <ul className="skills-grid">
              {[
                'Documentation & communication',
                'Analytical problem-solving',
                'Detail-oriented review',
                'Software Development Life Cycle (SDLC)',
                'Debugging & logical analysis',
                'Exploratory testing',
                'Test case & checklist writing',
                'Simple test planning',
                'Bug reporting (steps to reproduce)',
                'API testing (Postman)',
                'Figma (UI creation & review)',
                'Python (Intermediate)',
                'Java (Intermediate)',
                'JavaScript (Basic)',
                'PHP (Basic)',
                'HTML & CSS',
                'MySQL & MongoDB (Basics)',
                'MS Excel',
                'Tableau'
              ].map(s=> <li key={s}>{s}</li>)}
            </ul>
          </div>
        </Section>

        <Section id="projects">
          <div className="wrap">
            <h2>Projects</h2>
            <div className="projects">
              <article className="project">
                <h3>VeggieScan - AI Veggie Disease Detector & Market Tracker</h3>
                <p>Hackathon AI web application that detects vegetable diseases from uploaded images and shows real-time market price information for vegetables in Nepal. Owned the front-end design and implementation, including image upload flows, a bilingual English/Nepali UI, and a market price trends dashboard.</p>
                <p className="meta">Tech: FastAPI, Python, HTML, CSS, JavaScript, MongoDB, Google Gemini (AI), Postman, Figma</p>
                <p><a href="https://github.com/Kaushik22864/VeggieScan" target="_blank" rel="noopener noreferrer">Repository</a></p>
              </article>

              <article className="project">
                <h3>PSE - SageCure Website Project</h3>
                <p>Web project demonstrating front-end and back-end fundamentals using HTML/CSS/SCSS and PHP. Identified and fixed a UI/visual consistency issue caused by incorrect objects being referenced across multiple pages.</p>
                <p className="meta">Tech: HTML, CSS, SCSS, PHP</p>
                <p><a href="https://github.com/Kaushik22864/PSE" target="_blank" rel="noopener noreferrer">Repository</a></p>
              </article>

              <article className="project">
                <h3>AP - Nepal Tourism System</h3>
                <p>Java tourism management system for tourist and travel-guide booking, scheduling, and activity management, with visualizations for administrators. Resolved incorrect code references through tracing and updated calls to restore correct behavior.</p>
                <p className="meta">Tech: Java</p>
                <p><a href="https://github.com/Kaushik22864/AP" target="_blank" rel="noopener noreferrer">Repository</a></p>
              </article>

              <article className="project">
                <h3>OptiScan - OCT Eye Disease Detector</h3>
                <p>Capstone AI web application that diagnoses diseases from uploaded OCT eye images and displays results and result graphs. Owned the front-end design and implementation, including image upload, an admin user-management dashboard, and a doctor disease-trend dashboard.</p>
                <p className="meta">Tech: FastAPI, Python, MERN Stack, Postman, Figma</p>
                <p><a href="https://github.com/Kaushik22864/CapstoneV2" target="_blank" rel="noopener noreferrer">Repository</a></p>
              </article>

              <article className="project">
                <h3>Rainfall Dashboard - Nepal Monsoon Rainfall Analysis</h3>
                <p>Interactive Tableau dashboard analysing CHIRPS satellite rainfall data for Nepal from January 2024 to September 2026 against the 1989–2018 average. Includes national KPI cards, province maps, district rankings, seasonal comparisons, monthly trends, and district drill-down.</p>
                <p className="meta">Tech: Tableau (parameters, calculated fields, LOD expressions, maps)</p>
                <p><a href="https://public.tableau.com/app/profile/kaushik.joshi1202/viz/0369834IndividualAssignment/RainfallDashboard" target="_blank" rel="noopener noreferrer">View on Tableau Public</a></p>
              </article>

              <article className="project">
                <h3>Food Price Overview - Nepal Food Price Dashboards</h3>
                <p>Four-dashboard Tableau project for Nepal food price data, covering records and markets, year-on-year change, commodity price rankings, categories, trends, monitoring alerts, and province/district comparisons.</p>
                <p className="meta">Tech: Tableau (parameters, calculated fields, maps)</p>
                <p><a href="https://public.tableau.com/app/profile/kaushik.joshi1202/viz/DV_GROUPW_Assignment/FoodPriceOverview" target="_blank" rel="noopener noreferrer">View on Tableau Public</a></p>
              </article>
            </div>
          </div>
        </Section>

        <Section id="experience">
          <div className="wrap">
            <h2>Experience</h2>
            <div className="timeline">
              <div className="item">
                <h3>Freelance Video Script Writer - YouTube Content Creation</h3>
                <p className="meta">May 2024 - December 2024 (Part-Time)</p>
                <ul>
                  <li>Wrote clear, structured scripts for educational content, strengthening documentation and audience-focused communication.</li>
                  <li>Reviewed scripts for logical flow, consistency and accuracy - building a QA-style review mindset.</li>
                </ul>
              </div>
            </div>

            <div className="timeline">
              <div className="item">
                <h3>Data Analyst Intern - Hamrobazaar</h3>
                <p className="meta">December 9 2026</p>
                <ul>
                  <li></li>
                  <li></li>
                </ul>
              </div>
            </div>
          </div>
          
        </Section>

        <Section id="education">
          <div className="wrap">
            <h2>Education</h2>
            <ul>
              <li><strong>Bachelor of Computer Science (Hons.)</strong> - IIMS College (Affiliated with Taylor’s University), 2023 - Present</li>
              <li><strong>+2 Science (Physics)</strong> - Uniglobe Secondary School, 2021-2023</li>
              <li><strong>Secondary Education</strong> - Bhanubhakta Memorial School, 2011-2021</li>
            </ul>
          </div>
        </Section>

        <Section id="certificates">
          <div className="wrap">
            <h2>Certificates</h2>
            <ul>
              <li>MERN Stack Certification - Deerwalk Institute</li>
            </ul>
          </div>
        </Section>

        <Section id="contact" className="contact-section">
          <div className="wrap">
            <h2>Contact</h2>
            <p>If you'd like to work together or discuss opportunities, please reach out.</p>
            <p>Email: <a href="mailto:joshirajkaushik@gmail.com">joshirajkaushik@gmail.com</a></p>
            <p>Phone: <a href="tel:+9779823781999">+977 9823781999</a></p>
            <p>GitHub: <a href="https://github.com/Kaushik22864" target="_blank">github.com/Kaushik22864</a></p>
          </div>
        </Section>
      </main>

      <footer className="site-footer">
  <div className="wrap">
    Kaushik Raj Joshi
  </div>
</footer>
    </div>
  )
}
