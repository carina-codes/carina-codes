/* eslint-disable @next/next/no-img-element */

export const metadata = {
  title: 'Resume – Carina Rivera',
  description: 'Resume of Carina Rivera, Senior Full-Stack Software Engineer.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ResumePage() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="content">
            <h1>
              Carina Rivera
            </h1>
            <div className="contact-info">
              <a href="tel:702.480.1363" className="btn"><i className="bi bi-telephone"></i> 702.480.1363</a>
              <a href="mailto:hello@carinarivera.com" className="btn"><i className="bi bi-envelope"></i> hello@carinarivera.com</a>
              <a href="/assets/carina-rivera-resume-2025.pdf" className="btn" download><i className="bi bi-filetype-pdf"></i> Download Resume</a>
            </div>
          </div>
        </div>
      </header>

      <main className="page">
        <section className="resume-section">
          <div className="container">
            <div className="content">
              <h2>
                Summary
              </h2>
              <p>
                Hands-on technical leader with 8+ years of experience building fast, reliable web applications that users love. Skilled in leading teams, solving complex technical problems, and translating requirements into clean, scalable code. Proven ability to ship impactful products and drive best practices across engineering organizations.
              </p>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <div className="container">
            <div className="content">
              <h2>
                Technical Skills
              </h2>
              <h3>
                Frontend:
              </h3>
              <p>
                React, React Native, Next.js, JavaScript, TypeScript, Tailwind CSS, Bootstrap, HTML5, CSS3
              </p>
              <h3>
                Backend:
              </h3>
              <p>
                Node.js, PHP, Supabase, MySQL
              </p>
              <h3>
                Platforms:
              </h3>
              <p>
                WordPress, WooCommerce, Shopify
              </p>
              <h3>
                Tools:
              </h3>
              <p>
                Git, GitLab CI/CD, Vercel, Render, Figma, Adobe XD, Canva, Moqups
              </p>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <div className="container">
            <div className="content">
              <h2>
                Professional Experience
              </h2>
              <h3>
                Senior Software Engineer - MGL (Las Vegas, NV)
              </h3>
              <h4>
                Aug 2016 - Present
              </h4>
              <p>
                — Architected and deployed enterprise-grade websites using modern HTML5, CSS3, JavaScript, and PHP.
              </p>
              <p>
                — Built custom WordPress CMS solutions with custom fields and post types, reducing client content update time by 40%.
              </p>
              <p>
                — Developed high-performing Shopify storefronts using Liquid and metafields, increasing AOV by 25%.
              </p>
              <p>
                — Implemented QA protocols to maintain 90+ PageSpeed scores, SEO compliance, and site security.
              </p>
              <div className="resume-spacer"></div>
              <h3>
                Lead Software Engineer - Nom Nom AI (Austin, TX)
              </h3>
              <h4>
                Feb 2022 - Feb 2024
              </h4>
              <p>
                — Modernized data management platform with full-stack improvements across multiple repos.
              </p>
              <p>
                — Built AI-powered data processing interface, cutting manual entry by 60%.
              </p>
              <p>
                — Led UI/UX enhancements and platform refactors, reducing technical debt by 30%.
              </p>
              <p>
                — Achieved 90% customer satisfaction through stakeholder-driven improvements and issue resolution.
              </p>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <div className="container">
            <div className="content">
              <h2>
                Certificates
              </h2>
              <div className="certificates">
                <img src="/assets/images/cert-01-html.jpg" alt="html certificate" />
                <img src="/assets/images/cert-02-css.jpg" alt="css certificate" />
                <img src="/assets/images/cert-03-javascript.jpg" alt="javascript certificate" />
                <img src="/assets/images/cert-05-php.jpg" alt="php certificate" />
                <img src="/assets/images/cert-06-ruby.jpg" alt="ruby certificate" />
                <img src="/assets/images/cert-07-swift.jpg" alt="swift certificate" />
              </div>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <div className="container">
            <div className="content">
              <h2>
                Portfolio
              </h2>
              <p>
                See below to view my portfolio.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
