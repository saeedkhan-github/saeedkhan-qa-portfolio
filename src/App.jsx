import React, { useState } from 'react';
import './styles.css';

/* ------------------------------------------------------------------
 * Edit your details here. Empty strings are hidden on the page.
 * ------------------------------------------------------------------ */
const profile = {
  name: 'Saeed Ullah',
  initials: 'SU',
  role: 'SQA Engineer',
  location: 'Islamabad, Pakistan',
  email: 'saeedullah321@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saeedullah89/',
  github: 'https://github.com/saeedkhan-github',
  resume: './Saeed-Ullah-SQA-Engineer-Resume.pdf',
};

const stats = [
  ['5+', 'Years in software QA'],
  ['3', 'Platforms: Web, Android, iOS'],
  ['3', 'Browser engines in CI'],
  ['2', 'Public automation frameworks'],
];

const skills = [
  ['Test automation', 'Playwright', 'Selenium', 'Cypress', 'Appium', 'Puppeteer', 'TypeScript / JavaScript'],
  ['CI/CD & tooling', 'GitHub Actions', 'Jenkins', 'Docker', 'Allure Reports', 'Git'],
  ['API, data & performance', 'Postman', 'REST APIs', 'MySQL', 'SQL Server', 'JMeter'],
  ['Testing types', 'Functional', 'Regression', 'Smoke & Sanity', 'End-to-End', 'Visual regression', 'Exploratory', 'Release testing'],
  ['QA process', 'Test plans', 'Test cases & scenarios', 'Defect tracking (Jira)', 'QA metrics', 'Requirement reviews', 'Agile / Scrum'],
  ['AI-assisted testing', 'Claude for Playwright scripts', 'CI pipeline setup', 'AI browser testing', 'Test case generation'],
];

const projects = [
  {
    id: 'jetzy',
    type: 'PRODUCTION E2E SUITE · SUBSCRIPTIONS & PAYMENTS',
    title: 'Jetzy Select Member Portal',
    summary:
      'End-to-end and visual regression suite for a live membership portal: sign-up, free trials, Stripe subscriptions, and plan upgrades, running on Chromium, Firefox, and WebKit in the same Docker image locally and in CI.',
    highlights: [
      ['Real payment flows', 'Creates a fresh account, starts a free trial, and pays on Stripe Checkout with a test card inside the embedded Stripe Elements iframe. Then it confirms the new plan state in the app and in the Stripe billing portal.'],
      ['Business rules, not just clicks', 'Checks that buying Concierge (monthly or annual) includes Premium for free: Premium can’t be bought separately, and the subscription can be cancelled.'],
      ['Visual regression', 'Snapshot tests of all four plan cards in monthly and annual views, with baselines per environment and browser. Trial-end dates from the server are masked so tests don’t fail every day.'],
      ['Identical local & CI runs', 'Docker Compose and Dev Containers use the official Playwright image, so WebKit runs even on macOS 13 and CI results match local ones. Staging and production each have their own config, and CI only runs against staging.'],
      ['CI that catches regressions', 'GitHub Actions on every push and PR, nightly at 02:00 UTC, and on demand. HTML reports, traces, and screenshots are uploaded as artifacts.'],
      ['Flake control', 'Reusable fixtures for test users and Stripe cards, plus waits for slow iframes. Pins checkout country and ZIP, which change with the CI runner’s IP, and records a trace on retry.'],
    ],
    coverage: ['Free trial → sign-up → Stripe checkout → current plan & upgrade', 'Concierge (monthly & annual) includes free Premium → cancel in Stripe portal', '4 plan cards visual snapshots, monthly & annual'],
    stack: ['Playwright 1.59', 'TypeScript', 'Docker', 'Dev Containers', 'GitHub Actions', 'Stripe test mode'],
    repo: 'https://github.com/saeedkhan-github/JetzySelectPortal',
    live: '',
    file: 'signup-trial.spec.ts',
    code: [
      ['k', "test('Select Hotels trial: sign up, pay…',"],
      ['', '  async ({ page, testCard, newUser }) => {'],
      ['i', "await hotels().getByRole('button',"],
      ['i', "  { name: 'Start 1-month free trial' }).click();"],
      ['i', 'await signUp(page, newUser);'],
      ['i', 'await payWithTestCard(page, testCard);'],
      ['i', "await expect(hotels().getByRole('button',"],
      ['i', "  { name: 'Current Plan' })).toBeVisible();"],
      ['', '});'],
    ],
    result: 'chromium · firefox · webkit ✓',
  },
  {
    id: 'orangehrm',
    type: 'FRAMEWORK · PAGE OBJECT MODEL · REPORTING',
    title: 'Playwright E2E Framework — OrangeHRM',
    summary:
      'A Playwright and TypeScript framework for the OrangeHRM demo app. It uses the Page Object Model, logs in once and reuses the session, verifies email codes with MailSlurp, and runs on two CI systems with Allure reports published to GitHub Pages.',
    highlights: [
      ['Page Object Model', 'LoginPage, AdminPage, PimPage, and a shared LeftMenu component keep selectors in one place and tests readable.'],
      ['Log in once, reuse the session', 'A setup project signs in once and saves storageState. Admin and PIM tests start already signed in, while login tests always use a fresh context.'],
      ['Email verification testing', 'Uses MailSlurp to create a real inbox, receive the verification code, and complete the login with it.'],
      ['Two CI pipelines', 'GitHub Actions with node_modules caching, plus a parameterized Jenkins pipeline in the Playwright Docker image that can run a single spec or the full suite.'],
      ['Published reports', 'Allure reports are generated even when tests fail and deployed to GitHub Pages on every run.'],
      ['Clean config', 'Secrets come from environment variables, with a .env.example template. Separate configs for the full suite and E2E runs, with retries and traces on CI.'],
    ],
    coverage: ['Valid login and logout', 'Invalid credentials', 'Add Employee form validation (PIM)', 'Search user (Admin)', 'Login with email verification code'],
    stack: ['Playwright', 'TypeScript', 'MailSlurp', 'Allure', 'GitHub Actions', 'Jenkins', 'Docker'],
    repo: 'https://github.com/saeedkhan-github/TEST-WITH-PLAYWRIGHT',
    live: 'https://saeedkhan-github.github.io/TEST-WITH-PLAYWRIGHT/',
    file: 'e2e-pim.spec.ts',
    code: [
      ['k', "test.use({ storageState: authFile });"],
      ['', ''],
      ['k', "test.beforeEach(async ({ page }) => {"],
      ['i', 'list = new LeftMenu(page);'],
      ['i', "await page.goto('/');"],
      ['i', "await list.ListItem('PIM').click();"],
      ['', '});'],
    ],
    result: 'allure report → gh-pages ✓',
  },
];

const experience = [
  {
    role: 'SQA Engineer',
    company: 'SZ Global (Jetzy)',
    date: 'JAN 2025 — PRESENT · REMOTE',
    points: [
      'Own end-to-end QA for multiple web applications and the Jetzy mobile app on Android and iOS, across browsers, devices, and OS versions.',
      'Plan and run smoke, sanity, functional, regression, and release testing for new features and production deployments.',
      'Build and maintain Playwright tests for key web user flows, reducing repetitive manual regression work before releases.',
      'Use Claude to write Playwright scripts, set up CI/CD pipelines, run AI-driven browser testing, and draft test scenarios faster.',
      'Test REST APIs with Postman, checking responses, status codes, and data integrity between web and mobile clients.',
      'Log, prioritize, and track defects in Jira, and work with developers and product managers to verify fixes.',
    ],
  },
  {
    role: 'SQA Engineer',
    company: 'Hucu.ai',
    date: 'APR 2022 — DEC 2025 · REMOTE',
    points: [
      'Exploratory, functional, smoke, and regression testing of web and mobile applications, from test design to execution.',
      'Built and ran automated E2E tests with Cypress, reducing repeated manual checks on core user flows.',
      'Tested APIs with Postman for functionality, error handling, and reliability.',
      'Tracked QA metrics such as defect density and open defect counts to guide release decisions.',
    ],
  },
  {
    role: 'Junior SQA Engineer',
    company: 'Nai Zindagi Trust',
    date: 'JAN 2021 — APR 2022 · PESHAWAR',
    points: [
      'Tested the organization’s MIS (JavaScript, MySQL, SQL Server): functional, regression, usability, performance, and security testing.',
      'Wrote test cases, scripts, and plans, and validated data directly in the database with SQL.',
      'Logged and re-tested defects in Jira, tested APIs with Postman, and reviewed requirements for testability.',
    ],
  },
];

const certifications = [
  ['Postman API Fundamentals Student Expert', 'Postman'],
  ['30 Days of Postman – For Developers', 'Postman'],
  ['Software Quality Assurance', 'National Youth Development Program'],
];

const nav = [
  ['about', 'About'],
  ['work', 'Projects'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
];

const ext = { target: '_blank', rel: 'noreferrer' };

function ContactButtons() {
  return (
    <div className="contact-actions">
      {profile.email && <a className="button primary" href={`mailto:${profile.email}`}>Email me ↗</a>}
      {profile.linkedin && <a className="button secondary" href={profile.linkedin} {...ext}>LinkedIn ↗</a>}
      {profile.github && <a className="button secondary" href={profile.github} {...ext}>GitHub ↗</a>}
      {profile.resume && <a className="button secondary" href={profile.resume} {...ext}>Résumé (PDF) ↓</a>}
    </div>
  );
}

function CodeWindow({ file, code, result }) {
  return (
    <div className="browser-window">
      <div className="browser-bar"><i></i><i></i><i></i><span>{file}</span></div>
      <div className="code-lines">
        {code.map(([kind, line], i) => (
          <span key={i} className={kind === 'i' ? 'indent' : kind === 'k' ? 'kw' : ''}>{line}</span>
        ))}
        <div className="terminal-line"><span>✓</span> {result}</div>
      </div>
    </div>
  );
}

function Project({ p, index }) {
  return (
    <article className="case" id={p.id}>
      <div className="case-head">
        <div>
          <div className="case-label"><span className="case-index">0{index + 1}</span><span className="project-type">{p.type}</span></div>
          <h3>{p.title}</h3>
          <p className="case-summary">{p.summary}</p>
          <div className="case-links">
            <a className="button primary" href={p.repo} {...ext}>View code on GitHub ↗</a>
            {p.live && <a className="button secondary" href={p.live} {...ext}>Live Allure report ↗</a>}
          </div>
        </div>
        <div className="project-art" aria-hidden="true"><CodeWindow {...p} /></div>
      </div>

      <div className="case-body">
        <div className="highlight-grid">
          {p.highlights.map(([title, text]) => (
            <div className="highlight" key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <aside className="case-side">
          <div className="side-label">AUTOMATED SCENARIOS</div>
          <ul className="coverage">{p.coverage.map(c => <li key={c}>{c}</li>)}</ul>
          <div className="side-label">STACK</div>
          <div className="project-tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
        </aside>
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home">{profile.initials}<span>.</span></a>
        <nav className={menuOpen ? 'open' : ''} aria-label="Primary">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={close}>{label}</a>)}
          <a className="nav-cta mobile-only" href="#contact" onClick={close}>Let's talk ↗</a>
        </nav>
        <a className="nav-cta desktop-only" href="#contact">Let's talk <span>↗</span></a>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(o => !o)}>
          <span></span><span></span>
        </button>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"></span> OPEN TO QA & AUTOMATION OPPORTUNITIES</div>
            <h1>Building confidence<br />through <em>quality</em>.</h1>
            <p className="hero-lead">I'm {profile.name}, an {profile.role} with 5+ years of manual and automated testing across web, Android, and iOS. I build Playwright suites that run in CI and help teams ship with confidence.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">See my automation work <span>↘</span></a>
              {profile.resume && <a className="button secondary" href={profile.resume} {...ext}>Download résumé</a>}
            </div>
            <div className="hero-meta"><span>{profile.location.toUpperCase()}</span><span className="meta-line"></span><span>REMOTE · AGILE · QUALITY-DRIVEN</span></div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="core-card">
              <div className="core-top"><span className="tiny-label">QUALITY ENGINEERING</span><span className="pulse">●</span></div>
              <div className="checkmark">✓</div>
              <div className="core-title">Test. Learn.<br /><strong>Improve.</strong></div>
              <div className="core-bottom"><span>WEB</span><span>ANDROID</span><span>iOS</span></div>
            </div>
            <div className="float-tag tag-playwright">◈ &nbsp; Playwright</div>
            <div className="float-tag tag-docker">▣ &nbsp; Docker + CI</div>
            <div className="float-tag tag-mobile">⌁ &nbsp; Appium</div>
          </div>
        </section>

        <section className="stats" aria-label="At a glance">
          {stats.map(([n, label]) => <div key={label}><strong>{n}</strong><span>{label}</span></div>)}
        </section>

        <section className="section two-col" id="about">
          <div><div className="section-kicker">01 / ABOUT</div><h2>Quality is not a phase.<br /><em>It's the approach.</em></h2></div>
          <div className="about-copy">
            <p>I'm an SQA Engineer with 5+ years of manual and automated testing of web applications and native Android and iOS apps. I've owned end-to-end QA for several products at once in remote Agile teams, from test planning through release sign-off.</p>
            <p>For automation I use Playwright, Selenium, Cypress, and Appium, run suites in Docker on GitHub Actions and Jenkins, and test APIs with Postman. I use Claude to speed up writing Playwright scripts, setting up CI pipelines, and generating test cases.</p>
            <p className="muted">I value clear test coverage, actionable defect reports, and close collaboration with developers and product teams.</p>
          </div>
        </section>

        <section className="section projects" id="work">
          <div className="section-kicker">02 / SELECTED WORK</div>
          <div className="section-heading"><h2>Automation projects</h2><p>Two public Playwright frameworks: real flows, real CI, readable code.</p></div>
          {projects.map((p, i) => <Project key={p.id} p={p} index={i} />)}
        </section>

        <section className="section" id="skills">
          <div className="section-kicker">03 / TOOLKIT</div>
          <div className="section-heading"><h2>Skills & tools</h2><p>Everything I use from test plan to release sign-off.</p></div>
          <div className="skill-grid">
            {skills.map(([title, ...items], i) => (
              <article className="skill-card" key={title}>
                <div className="skill-number">0{i + 1}</div><h3>{title}</h3>
                <div className="pills">{items.map(item => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-kicker">04 / EXPERIENCE</div>
          <div className="experience-row">
            <div className="experience-intro">
              <h2>Professional<br /><em>experience</em></h2>
              <div className="creds">
                <div className="side-label">CERTIFICATIONS</div>
                <ul>{certifications.map(([c, by]) => <li key={c}><strong>{c}</strong><span>{by}</span></li>)}</ul>
                <div className="side-label">EDUCATION</div>
                <ul><li><strong>Bachelor of Computer Science (BCS Hons)</strong><span>CECOS University · 2012</span></li></ul>
              </div>
            </div>
            <div className="timeline">
              {experience.map(job => (
                <div className="experience-detail" key={job.company}>
                  <div className="experience-date">{job.date}</div>
                  <h3>{job.role}</h3><div className="company">{job.company}</div>
                  <ul>{job.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-kicker">05 / CONTACT</div>
          <h2>Let's make software<br /><em>work better.</em></h2>
          <p>Have a QA challenge, an automation opportunity, or a team that cares about quality? I'd be glad to connect.</p>
          <ContactButtons />
          <p className="contact-mail"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </section>
      </main>
      <footer>
        <a className="brand" href="#home">{profile.initials}<span>.</span></a>
        <span suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
