import Image from "next/image";
import ThemeToggle from "../components/ThemeToggle";
import PortfolioInteractions from "../components/PortfolioInteractions";
import ProjectCaseStudy from "../components/ProjectCaseStudy";

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lauren Parker",
  jobTitle: "Full-Stack Software Developer",
  sameAs: [
    "https://github.com/laurenabigailparker",
    "https://linkedin.com/in/lauren-parker-9a7a10381",
  ],
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "REST APIs", "SQL", "Prisma", "Supabase"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="nav wrap">
          <a className="brand" href="#home">
            <span className="logo developer-signature" aria-hidden="true">
              <i>&lt;</i>
              <b>LP</b>
              <i>/&gt;</i>
            </span>
            <span>
              LAUREN
              <br />
              PARKER
            </span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#lab">Lab</a>
            <a href="#architecture">Systems</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
          <button id="command" className="command" aria-label="Open navigation menu" aria-haspopup="dialog">
            {"Explore "}
            <kbd id="commandShortcut">⌘ K</kbd>
          </button>
          </div>
        </div>
        <div className="progress" id="progress"></div>
      </header>
      <main id="main">
        <section id="home" className="hero wrap">
          <div className="hero-text">
            <div className="overline">
              <span className="status"></span>
              {" FULL-STACK SOFTWARE DEVELOPER"}
            </div>
            <p className="hero-name">Lauren Parker</p>
            <h1>
              Building
              <br />
              {"what "}
              <span>works.</span>
            </h1>
            <p className="lead">I turn complex problems into thoughtful software — from production learning platforms to full-stack products.</p>
            <div className="hero-actions">
              <a className="primary" href="#work">Explore my work</a>
              <button type="button" className="secondary recruiter-trigger" data-recruiter="">Recruiter snapshot</button>
            </div>
            <div className="hero-meta">
              <span>USAF veteran</span>
              <span>Secret clearance · Dec 2026</span>
              <span>Albuquerque, NM</span>
              <span>React · Next.js · TypeScript</span>
            </div>
          </div>
          <div className="portrait-layout">
            <figure className="portrait-frame">
              <Image className="hero-portrait" src="/portfolio/portrait.jpg" alt="Lauren Parker in a black blazer" width={1122} height={1402} loading="eager" fetchPriority="high" />
            </figure>
            <div className="portrait-line">
              <span>LAUREN PARKER</span>
              <span>FULL-STACK DEVELOPER</span>
            </div>
          </div>
        </section>
        <section className="cred wrap" aria-label="Experience highlights">
          <div>
            <strong>5+ years</strong>
            <span>Software development experience</span>
          </div>
          <div>
            <strong>Production</strong>
            <span>LMS engineering team</span>
          </div>
          <div>
            <strong>12</strong>
            <span>Portfolio projects</span>
          </div>
          <div>
            <strong>USAF</strong>
            <span>Mission-driven background</span>
          </div>
        </section>
        <section id="work" className="section wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>
                Proof, not
                <br />
                promises
                <span>.</span>
              </h2>
            </div>
            <p>Explore 12 projects spanning production engineering, SaaS dashboards, API-powered applications, and client websites.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            <button className="filter active" data-filter="all" aria-pressed="true">All work</button>
            <button className="filter" data-filter="engineering" aria-pressed="false">Product engineering</button>
            <button className="filter" data-filter="client" aria-pressed="false">Client work</button>
          </div>
          <div className="project-grid" id="projectGrid">
            <article className="project featured" data-type="engineering">
              <div className="project-copy">
                <div className="project-label">PRODUCTION · ERA ACADEMY</div>
                <h3>
                  Student
                  <br />
                  Showcase
                </h3>
                <p>Public student portfolios, cohort discovery and moderation workflows within a production LMS.</p>
                <div className="tags">
                  <span>Next.js</span>
                  <span>React</span>
                  <span>Prisma</span>
                  <span>RBAC</span>
                </div>
              </div>
              <div className="project-visual lms">
                <div className="window">
                  <div className="window-top">
                    <span className="dots">● ● ●</span>
                    <span>Student showcase</span>
                  </div>
                  <div className="window-body">
                    <div className="mock-side">
                      <b>ERA</b>
                      <span>Overview</span>
                      <span className="selected">Showcase</span>
                      <span>Students</span>
                      <span>Moderation</span>
                    </div>
                    <div className="mock-main">
                      <small>COHORT SHOWCASE</small>
                      <h4>Meet the builders.</h4>
                      <div className="mock-students">
                        <div>
                          <div className="avatar a">JS</div>
                          <b>Frontend project</b>
                          <i>Published</i>
                        </div>
                        <div>
                          <div className="avatar b">UI</div>
                          <b>Interactive lesson</b>
                          <i>In review</i>
                        </div>
                      </div>
                      <div className="mock-line">
                        <span>Visibility</span>
                        <strong>Published</strong>
                      </div>
                      <div className="mock-line">
                        <span>Consent verified</span>
                        <strong>Yes</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="mock-note">Illustrative interface</span>
              </div>
              <ProjectCaseStudy project="showcase" />
            </article>
            <article className="project" data-type="engineering">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/warrior-dad-stories.jpg" alt="Warrior Dad Stories project screenshot" loading="lazy" decoding="async" width={1100} height={538} />
              </div>
              <div className="project-copy">
                <div className="project-label">MEDIA + COMMERCE</div>
                <h3>Warrior Dad Stories</h3>
                <p>A CMS-powered platform combining publishing, commerce, podcasts and email workflows.</p>
                <div className="tags">
                  <span>React</span>
                  <span>Supabase</span>
                  <span>Stripe</span>
                </div>
              </div>
              <ProjectCaseStudy project="warrior" />
            </article>
            <article className="project" data-type="engineering">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/invoiceflow.jpg" alt="InvoiceFlow project screenshot" loading="lazy" decoding="async" width={1200} height={585} />
              </div>
              <div className="project-copy">
                <div className="project-label">FULL-STACK SAAS · FINTECH</div>
                <h3>InvoiceFlow</h3>
                <p>A full-stack invoicing dashboard with JWT authentication, an Express API, MongoDB persistence and revenue analytics.</p>
                <div className="tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>MongoDB</span>
                  <span>JWT</span>
                </div>
              </div>
              <ProjectCaseStudy project="invoice" />
            </article>
            <article className="project" data-type="engineering">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/clientflow-crm.jpg" alt="ClientFlow CRM project screenshot" loading="lazy" decoding="async" width={1100} height={536} />
              </div>
              <div className="project-copy">
                <div className="project-label">FULL-STACK SAAS · CRM</div>
                <h3>ClientFlow CRM</h3>
                <p>A CRM dashboard with live database workflows for clients, projects and analytics in a responsive admin interface.</p>
                <div className="tags">
                  <span>React</span>
                  <span>Supabase</span>
                  <span>PostgreSQL</span>
                  <span>Recharts</span>
                </div>
              </div>
              <ProjectCaseStudy project="clientflow" />
            </article>
            <article className="project" data-type="engineering">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/skycast.jpg" alt="SkyCast project screenshot" loading="lazy" decoding="async" width={1100} height={543} />
              </div>
              <div className="project-copy">
                <div className="project-label">FRONTEND · API APPLICATION</div>
                <h3>SkyCast</h3>
                <p>A live weather dashboard emphasizing asynchronous fetching, loading states, error handling and dynamic rendering.</p>
                <div className="tags">
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>REST API</span>
                </div>
              </div>
              <ProjectCaseStudy project="skycast" />
            </article>
            <article className="project" data-type="engineering">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/budget-app.jpg" alt="Budget App project screenshot" loading="lazy" decoding="async" width={1100} height={544} />
              </div>
              <div className="project-copy">
                <div className="project-label">PRODUCT · PERSONAL FINANCE</div>
                <h3>Budget App</h3>
                <p>A budgeting and expense-tracking application with organized categories, state logic and a clear dashboard.</p>
                <div className="tags">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>State Management</span>
                </div>
              </div>
              <ProjectCaseStudy project="budget" />
            </article>
            <article className="project" data-type="client">
              <div className="project-visual photo">
                <Image src="/portfolio/pmp-inc.jpg" alt="PMP Inc website preview" loading="lazy" width={1024} height={1024} decoding="async" />
              </div>
              <div className="project-copy">
                <div className="project-label">CLIENT · PROFESSIONAL SERVICES</div>
                <h3>PMP Inc</h3>
                <p>Responsive business website focused on credibility and a premium digital presence.</p>
                <div className="tags">
                  <span>Next.js</span>
                  <span>Tailwind</span>
                  <span>Supabase</span>
                </div>
              </div>
              <ProjectCaseStudy project="pmp" />
            </article>
            <article className="project" data-type="client">
              <div className="project-visual photo">
                <Image src="/portfolio/gateway-rock-design.jpg" alt="Gateway Rock Design website preview" loading="lazy" width={1024} height={1024} decoding="async" />
              </div>
              <div className="project-copy">
                <div className="project-label">CLIENT · INTERIOR DESIGN</div>
                <h3>Gateway Rock Design</h3>
                <p>A responsive, visually refined website for an interior design business.</p>
                <div className="tags">
                  <span>Next.js</span>
                  <span>Tailwind CSS</span>
                </div>
              </div>
              <ProjectCaseStudy project="gateway" />
            </article>
            <article className="project" data-type="client">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/golden-life-adult-care.jpg" alt="Golden Life Adult Care project screenshot" loading="lazy" decoding="async" width={1100} height={533} />
              </div>
              <div className="project-copy">
                <div className="project-label">CLIENT · HEALTHCARE</div>
                <h3>Golden Life Adult Care</h3>
                <p>A care-services website with warm branding, structured service information and clear contact pathways.</p>
                <div className="tags">
                  <span>React</span>
                  <span>Tailwind CSS</span>
                  <span>Responsive UI</span>
                </div>
              </div>
              <ProjectCaseStudy project="golden" />
            </article>
            <article className="project" data-type="client">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/mags-towing.jpg" alt="Mag's Towing project screenshot" loading="lazy" decoding="async" width={1100} height={551} />
              </div>
              <div className="project-copy">
                <div className="project-label">CLIENT · LOCAL SERVICES</div>
                <h3>Mag's Towing</h3>
                <p>A mobile-first towing and roadside assistance site with service information and customer-focused contact pathways.</p>
                <div className="tags">
                  <span>React</span>
                  <span>Tailwind CSS</span>
                  <span>Vercel</span>
                </div>
              </div>
              <ProjectCaseStudy project="towing" />
            </article>
            <article className="project" data-type="client">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/native-wildlife-solutions.jpg" alt="Native Wildlife Solutions project screenshot" loading="lazy" decoding="async" width={1100} height={545} />
              </div>
              <div className="project-copy">
                <div className="project-label">CLIENT · LOCAL SERVICES</div>
                <h3>Native Wildlife Solutions</h3>
                <p>A professional wildlife removal website with responsive navigation, structured service pages and clear calls to action.</p>
                <div className="tags">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>Tailwind CSS</span>
                </div>
              </div>
              <ProjectCaseStudy project="wildlife" />
            </article>
            <article className="project" data-type="client">
              <div className="project-visual photo project-screen">
                <Image src="/portfolio/sullys-rodent-removal.jpg" alt="Sully's Rodent Removal project screenshot" loading="lazy" decoding="async" width={1100} height={543} />
              </div>
              <div className="project-copy">
                <div className="project-label">CLIENT · LOCAL SERVICES</div>
                <h3>Sully's Rodent Removal</h3>
                <p>A responsive pest control website focused on customer trust, local-service visibility and inquiry conversion.</p>
                <div className="tags">
                  <span>React</span>
                  <span>Tailwind CSS</span>
                  <span>Responsive UI</span>
                </div>
              </div>
              <ProjectCaseStudy project="sully" />
            </article>
          </div>
        </section>
        <section id="architecture" className="section wrap architecture-section">
          <div className="section-head">
            <div>
              <p className="eyebrow">SYSTEM ARCHITECTURE</p>
              <h2>
                How the pieces
                <br />
                fit together
                <span>.</span>
              </h2>
            </div>
            <p>Explore the high-level architecture behind selected builds. Choose a project and inspect a system component to see its responsibilities and engineering trade-offs.</p>
          </div>
          <div className="architecture">
            <div className="arch-toolbar">
              <div className="arch-tabs" role="group" aria-label="Choose architecture">
                <button type="button" className="arch-tab active" data-arch="showcase" aria-pressed="true">Student Showcase</button>
                <button type="button" className="arch-tab" data-arch="invoice" aria-pressed="false">InvoiceFlow</button>
                <button type="button" className="arch-tab" data-arch="clientflow" aria-pressed="false">ClientFlow CRM</button>
                <button type="button" className="arch-tab" data-arch="warrior" aria-pressed="false">Warrior Dad Stories</button>
              </div>
              <p className="arch-note">Conceptual diagrams based on documented project technologies; proprietary implementation details are omitted.</p>
            </div>
            <div className="arch-board">
              <div className="arch-flow" id="archFlow" role="group" aria-label="System components"></div>
              <div className="arch-detail" id="archDetail" aria-live="polite"></div>
            </div>
            <div className="arch-footer">
              <span>Component responsibilities · request flow · design boundaries</span>
              <button type="button" className="secondary" id="archCase">Read project case study</button>
            </div>
          </div>
        </section>
        <section id="lab" className="section lab-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">INTERACTIVE ENGINEERING LAB</p>
                <h2>
                  Think like
                  <br />
                  an engineer
                  <span>.</span>
                </h2>
              </div>
              <div className="lab-intro">
                <p>Explore an example of the authorization logic behind a real product. Change the role and see what the system should allow.</p>
                <div className="hero-visual lab-network" aria-label="Interactive network visualization">
                  <canvas id="field" aria-hidden="true"></canvas>
                  <div className="visual-top">
                    <span>DISCRETE SYSTEMS</span>
                    <span className="live">●</span>
                  </div>
                  <div className="visual-bottom">
                    <span>INTERACTIVE MODEL</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lab">
              <div className="lab-controls">
                <div className="project-label">ACCESS CONTROL SIMULATOR</div>
                <h3>Who can do what?</h3>
                <p>Role-based access control is more than hiding a button. The server must enforce access on every protected request.</p>
                <div className="role-buttons" role="group" aria-label="Choose a role">
                  <button className="role active" data-role="student" aria-pressed="true">Student</button>
                  <button className="role" data-role="moderator" aria-pressed="false">Moderator</button>
                  <button className="role" data-role="admin" aria-pressed="false">Admin</button>
                </div>
                <div className="role-info" id="roleInfo" aria-live="polite">Students can view public content and submit their own projects.</div>
                <div className="lab-foot">Demonstration only · no network requests</div>
              </div>
              <div className="lab-output">
                <div className="terminal-head">
                  <span className="dots">● ● ●</span>
                  <span>authorization.test.ts</span>
                  <span className="term-count" id="termCount"></span>
                </div>
                <div className="requests" id="requests" aria-live="polite"></div>
                <div className="code-log" id="codeLog"></div>
              </div>
            </div>
            <div className="playground">
              <div className="playground-head">
                <div>
                  <p className="eyebrow">DEVELOPER PLAYGROUND</p>
                  <h3>Build a valid invoice.</h3>
                  <p>Change the inputs and watch a pure JavaScript validator return an API-style response. Money is calculated in integer cents; try an invalid value or run the test suite.</p>
                </div>
                <span className="mini-label">LOCAL DEMO · NO NETWORK</span>
              </div>
              <div className="playground-grid">
                <form id="invoiceForm" className="invoice-form" noValidate>
                  <label>
                    Line item
                    <input id="invoiceItem" name="item" defaultValue="Frontend development" maxLength={80} autoComplete="off" />
                  </label>
                  <div className="form-pair">
                    <label>
                      Quantity
                      <input id="invoiceQty" name="quantity" type="number" min="1" max="1000" defaultValue="3" step="1" inputMode="numeric" />
                    </label>
                    <label>
                      Unit price (USD)
                      <input id="invoicePrice" name="price" type="text" defaultValue="125.00" inputMode="decimal" autoComplete="off" />
                    </label>
                  </div>
                  <div className="invoice-total">
                    <span>Calculated total</span>
                    <strong id="invoiceTotal">$375.00</strong>
                  </div>
                  <div className="playground-actions">
                    <button className="primary" type="submit">Validate invoice</button>
                    <button className="secondary" type="button" id="invoiceReset">Reset</button>
                  </div>
                  <p className="lab-foot">Illustrative validation logic; not the InvoiceFlow production source.</p>
                </form>
                <div className="playground-output">
                  <div className="terminal-head">
                    <span className="dots">● ● ●</span>
                    <span>invoice.response.json</span>
                    <span id="invoiceStatus" className="term-count">200 OK</span>
                  </div>
                  <pre id="invoiceResponse" aria-live="polite"></pre>
                  <details>
                    <summary>Read the actual demo validator</summary>
                    <pre id="invoiceCode"></pre>
                  </details>
                </div>
              </div>
              <div className="test-suite">
                <div className="test-head">
                  <div>
                    <h4>Validation test suite</h4>
                    <p>Run six deterministic tests against the same function.</p>
                  </div>
                  <button type="button" className="secondary" id="runTests">Run six tests</button>
                </div>
                <div className="test-results" id="testResults" aria-live="polite">
                  <span>Ready to run.</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="section wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">ABOUT ME</p>
              <h2>
                Discipline
                <br />
                meets craft
                <span>.</span>
              </h2>
            </div>
            <p>My military background shaped how I approach software: take ownership, solve the right problem, and build things people can depend on.</p>
          </div>
          <div className="about-grid">
            <article className="bio">
              <h3>From mission-critical operations to software engineering.</h3>
              <p>I'm a full-stack developer with 5+ years of software development experience, including production LMS development, independently built client products, and interactive learning experiences. I work across frontend, API integration, relational data, testing, and delivery.</p>
              <p>During my military service, I administered enterprise medical logistics systems and supported 52 clinics and 29 geographically separated units, maintaining accountability in high-trust environments.</p>
              <a href="https://github.com/laurenabigailparker" target="_blank" rel="noopener noreferrer" className="secondary">View my GitHub</a>
            </article>
            <div className="timeline" aria-label="Career timeline">
              <div className="mb-4">
                <p className="timeline-role">5+ years of software development experience</p>
              </div>
              <details className="timeline-entry">
                <summary>
                  <span className="timeline-date">AUG 2026 — PRESENT</span>
                  <span className="timeline-role">Software Engineering Apprentice</span>
                  <span className="timeline-company">ERA Academy</span>
                  <span className="timeline-chevron" aria-hidden="true" />
                </summary>
                <div className="timeline-achievements">
                  <ul>
                    <li>Contribute features and fixes to a production LMS using Next.js, React, TypeScript, Prisma, MySQL and REST APIs.</li>
                    <li>Led frontend implementation for Student Showcase: public cohort and student pages, project workflows, uploads, previews and responsive carousels.</li>
                    <li>Collaborated on consent-aware visibility, moderation and role-based authorization; tested data integrity and diagnosed administrative filtering issues.</li>
                    <li>Develop interactive learning activities, including Java lesson experiences, and support accessibility improvements and responsive layouts.</li>
                    <li>Participate in Git-based collaboration, pull requests, automated testing, code review and Agile delivery.</li>
                  </ul>
                </div>
              </details>
              <details className="timeline-entry">
                <summary>
                  <span className="timeline-date">2025 — AUG 2026</span>
                  <span className="timeline-role">Software Engineering Intern</span>
                  <span className="timeline-company">ERA Solutions</span>
                  <span className="timeline-chevron" aria-hidden="true" />
                </summary>
                <div className="timeline-achievements">
                  <ul>
                    <li>Developed React and JavaScript features, responsive components and API integrations in a structured full-stack internship.</li>
                    <li>Collaborated on Vetess, a veteran-focused workforce-resource application, contributing to frontend components, responsive UI, and application workflows.</li>
                    <li>Worked with Next.js, Supabase, SQL and GitHub to strengthen frontend and backend development skills.</li>
                    <li>Practiced sprint planning, pull requests, feature testing, debugging, defect analysis and project demonstrations.</li>
                    <li>Progressed from the internship into the software engineering apprenticeship in August 2026.</li>
                  </ul>
                </div>
              </details>
              <details className="timeline-entry">
                <summary>
                  <span className="timeline-date">2025 — PRESENT</span>
                  <span className="timeline-role">Independent Full-Stack Developer</span>
                  <span className="timeline-company">Client projects</span>
                  <span className="timeline-chevron" aria-hidden="true" />
                </summary>
                <div className="timeline-achievements">
                  <ul>
                    <li>Designed and developed responsive client websites and independently built full-stack applications.</li>
                    <li>Created database-backed CRM and invoicing dashboards with authentication, API integrations and analytics.</li>
                    <li>Built Warrior Dad Stories, a CMS-driven media and commerce platform with administrative publishing and management workflows.</li>
                    <li>Translate client requirements into scoped features, test releases and manage deployment and revisions.</li>
                  </ul>
                </div>
              </details>
              <details className="timeline-entry">
                <summary>
                  <span className="timeline-date">FEB 2022 — AUG 2025</span>
                  <span className="timeline-role">U.S. Air Force</span>
                  <span className="timeline-company">Medical Logistics Specialist · Enterprise systems administrator</span>
                  <span className="timeline-chevron" aria-hidden="true" />
                </summary>
                <div className="timeline-achievements">
                  <ul>
                    <li>Recognized as the top female physical training performer in basic training.</li>
                    <li>Served as a Senior Airman (E-4) in medical logistics and administered enterprise logistics systems.</li>
                    <li>Managed accountability for a $112M medical materiel program supporting 52 clinics and 29 geographically separated units.</li>
                    <li>Supported approximately 4,300 personnel across mission-critical medical logistics operations.</li>
                    <li>Coordinated distribution of 695,000 medical items valued at $12.5M and reconciled inventory discrepancies.</li>
                  </ul>
                </div>
              </details>
            </div>
          </div>
          <div className="credentials-panel">
            <div>
              <p className="eyebrow">CREDENTIALS &amp; EDUCATION</p>
              <h3>Continuous learning.</h3>
              <p>Central New Mexico Community College · Pre-Law, in progress.</p>
              <p>U.S. Secret clearance: active as of December 2026.</p>
            </div>
            <div className="credential-grid">
              <div>
                <small>COITB</small>
                <strong>JavaScript Professional Developer</strong>
              </div>
              <div>
                <small>COITB</small>
                <strong>React Framework Developer</strong>
              </div>
              <div>
                <small>COITB</small>
                <strong>HTML/CSS Web Designer</strong>
              </div>
              <div>
                <small>COITB</small>
                <strong>SQL Developer</strong>
              </div>
            </div>
          </div>
          <div className="stack">
            <h3>Tools of the trade.</h3>
            <div className="stack-grid">
              <div>
                <small>FRONTEND</small>
                <strong>React · Next.js</strong>
                <p>TypeScript, Tailwind CSS, responsive accessibility</p>
              </div>
              <div>
                <small>BACKEND &amp; DATA</small>
                <strong>Node · SQL</strong>
                <p>Express, REST APIs, Prisma, Supabase, MySQL</p>
              </div>
              <div>
                <small>DELIVERY</small>
                <strong>Git · Testing</strong>
                <p>GitHub, Vercel, API testing, code review, Agile</p>
              </div>
            </div>
          </div>
        </section>
        <section id="reviews" className="section wrap client-feedback" aria-labelledby="reviewsTitle">
          <div className="feedback-heading">
            <p className="eyebrow">CLIENT FEEDBACK</p>
            <h2 id="reviewsTitle">Built on trust<span>.</span></h2>
          </div>
          <article className="testimonial">
            <figure className="testimonial-excerpt">
              <span className="testimonial-quote-mark" aria-hidden="true">“</span>
              <blockquote>
                <p>Over the past couple of months, you helped turn that vision into a website that is organized, easy to navigate, and built to grow. More importantly, you built a dashboard that allows me to manage the site moving forward.</p>
              </blockquote>
              <figcaption className="testimonial-credit">
                <span className="testimonial-initials" aria-hidden="true">TJ</span>
                <div><strong>TJ</strong><span>Warrior Dad Stories</span></div>
                <a href="#case-warrior" className="testimonial-project">View project</a>
              </figcaption>
            </figure>
            <details className="testimonial-full">
              <summary><span>Read the full testimonial</span><span className="case-chevron" aria-hidden="true" /></summary>
              <blockquote>
                <p>I wanted to take a minute to thank you for everything you have done throughout this project.</p>
                <p>When we started, I had a vision for Warrior Dad Stories. Over the past couple of months, you helped turn that vision into a website that is organized, easy to navigate, and built to grow. More importantly, you built a dashboard that allows me to manage the site moving forward. That was one of my biggest goals from the beginning.</p>
                <p>Thank you for your patience, your ideas, and your willingness to work through every revision along the way. You kept me focused on building the architecture first, knowing the content would continue to grow over time.</p>
                <p>I appreciate how responsive you were throughout the project and how you always looked for solutions instead of obstacles. It made this project enjoyable.</p>
                <p>I'm proud of what we built together, and I appreciate everything you did to help bring Warrior Dad Stories to life.</p>
                <p>Thank you again.</p>
              </blockquote>
            </details>
          </article>
        </section>
        <section id="contact" className="contact wrap">
          <div>
            <p className="eyebrow">LET'S BUILD SOMETHING</p>
            <h2>
              Ready when
              <br />
              you are
              <span>.</span>
            </h2>
            <p>Engineering opportunities, collaborations, and independent projects.</p>
          </div>
          <div className="contact-actions">
            <button className="primary recruiter-trigger" type="button" data-recruiter="">Recruiter snapshot &amp; résumé</button>
            <a className="secondary" href="mailto:laurenabigailparker@gmail.com">Email me</a>
            <a className="secondary" href="https://linkedin.com/in/lauren-parker-9a7a10381" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <button className="secondary" id="copyEmail">Copy email address</button>
            <span id="copyStatus" role="status"></span>
            <a href="https://github.com/laurenabigailparker" target="_blank" rel="noopener noreferrer" className="github">GitHub / laurenabigailparker</a>
            <details>
              <summary>Client project inquiry</summary>
              <p>Custom website projects start at $3,500, with scope determined together.</p>
              <a href="mailto:laurenabigailparker@gmail.com?subject=Website%20project%20inquiry">Get in touch</a>
            </details>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <a className="brand" href="#home">
          <span className="logo developer-signature" aria-hidden="true">
            <i>&lt;</i>
            <b>LP</b>
            <i>/&gt;</i>
          </span>
          {" Lauren Parker"}
        </a>
        <span>Built with intention. © 2026 Lauren Parker</span>
        <a href="#home">Back to top</a>
      </footer>
      <dialog id="recruiterDialog" aria-labelledby="recruiterTitle" className="recruiter-palette">
        <div className="recruiter-inner">
          <header className="recruiter-header">
            <Image className="recruiter-portrait" src="/portfolio/portrait.jpg" alt="Lauren Parker" width={1122} height={1402} />
            <div className="recruiter-identity">
              <p className="eyebrow">RECRUITER SNAPSHOT</p>
              <h2 id="recruiterTitle">Lauren Parker</h2>
              <p className="recruiter-subtitle">Full-stack software developer</p>
              <p className="recruiter-location">U.S. Air Force veteran · Albuquerque, NM</p>
            </div>
            <button type="button" className="command-close recruiter-close" id="closeRecruiter" aria-label="Close recruiter snapshot">×</button>
          </header>
          <div className="recruiter-body">
            <div className="recruiter-stat-grid">
              <div><strong>5+ years</strong><span>Software development experience</span></div>
              <div><strong>12 projects</strong><span>Portfolio projects</span></div>
              <div><strong>Secret clearance</strong><span>Active as of Dec 2026</span></div>
            </div>
            <div className="recruiter-overview">
              <section aria-labelledby="recruiterSkills">
                <h3 id="recruiterSkills">Technical skills</h3>
                <div className="tags recruiter-tags">
                  <span>React</span><span>Next.js</span><span>TypeScript</span>
                  <span>Node.js</span><span>SQL</span><span>Prisma</span>
                  <span>Supabase</span><span>REST APIs</span><span>RBAC</span><span>Testing</span>
                </div>
              </section>
              <section aria-labelledby="recruiterExperience">
                <h3 id="recruiterExperience">Experience</h3>
                <ol className="recruiter-experience">
                  <li><strong>Software Engineering Apprentice</strong><span>ERA Academy · Aug 2026 – present</span></li>
                  <li><strong>Software Engineering Intern</strong><span>ERA Solutions · 2025 – Aug 2026</span></li>
                  <li><strong>Full-Stack Developer</strong><span>Independent client work · 2025 – present</span></li>
                  <li><strong>U.S. Air Force</strong><span>Feb 2022 – Aug 2025</span></li>
                </ol>
              </section>
            </div>
            <section aria-labelledby="recruiterWork">
              <h3 id="recruiterWork">Selected technical evidence</h3>
              <div className="recruiter-projects">
                <button type="button" data-recruiter-case="showcase"><strong>Student Showcase</strong><span>Production LMS</span><i aria-hidden="true">↗</i></button>
                <button type="button" data-recruiter-case="invoice"><strong>InvoiceFlow</strong><span>Full-stack SaaS</span><i aria-hidden="true">↗</i></button>
                <button type="button" data-recruiter-case="clientflow"><strong>ClientFlow CRM</strong><span>Database-backed CRM</span><i aria-hidden="true">↗</i></button>
                <button type="button" data-recruiter-case="warrior"><strong>Warrior Dad Stories</strong><span>CMS + commerce</span><i aria-hidden="true">↗</i></button>
              </div>
            </section>
          </div>
          <footer className="recruiter-actions">
            <a className="primary" href="/portfolio/Lauren_Parker_Resume.pdf" download="Lauren_Parker_Resume.pdf">Download résumé (PDF)</a>
            <div className="recruiter-socials">
              <a className="secondary" href="https://linkedin.com/in/lauren-parker-9a7a10381" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="secondary" href="https://github.com/laurenabigailparker" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="secondary" href="mailto:laurenabigailparker@gmail.com">Email</a>
            </div>
          </footer>
        </div>
      </dialog>
      <dialog id="commandDialog" aria-labelledby="commandTitle" className="command-palette">
        <div className="command-inner">
          <div className="command-header">
            <h2 id="commandTitle">Explore portfolio</h2>
            <button type="button" className="command-close" id="closeCommand" aria-label="Close menu">×</button>
          </div>
          <div className="command-search">
            <span className="command-search-icon" aria-hidden="true" />
            <input id="commandSearch" type="search" role="combobox" placeholder="Search sections or projects..."
              autoComplete="off" aria-label="Search portfolio" aria-controls="commandItems" aria-expanded="false" aria-autocomplete="list" />
          </div>
          <div className="command-results" id="commandItems" role="listbox" aria-label="Portfolio destinations" />
          <p className="command-empty" id="commandEmpty" role="status" hidden>No matching results.</p>
          <div className="command-footer" aria-hidden="true">
            <span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
            <span><kbd>↵</kbd> Open</span>
            <span className="command-escape"><kbd>Esc</kbd> Close</span>
          </div>
        </div>
      </dialog>
      <PortfolioInteractions />
    </>
  );
}
