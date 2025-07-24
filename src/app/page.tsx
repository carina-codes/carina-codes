'use client';

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import Modal from '../../components/Modal';

function AnimatedProjectVisual({
  backSrc,
  backAlt,
  frontSrc,
  frontAlt,
}: {
  backSrc: string;
  backAlt: string;
  frontSrc: string;
  frontAlt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const backControls = useAnimation();
  const frontControls = useAnimation();

  useEffect(() => {
    if (inView) {
      backControls.start({ opacity: 0.05, '--motion-x': '50px' });
      frontControls.start({ opacity: 1, '--motion-x': '-50px' });
    }
  }, [inView, backControls, frontControls]);

  return (
    <div ref={ref} className="project-visual">
      <motion.img
        src={backSrc}
        alt={backAlt}
        className="back"
        initial={{ opacity: 0 }}
        animate={backControls}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
      <motion.img
        src={frontSrc}
        alt={frontAlt}
        className="front"
        initial={{ opacity: 0 }}
        animate={frontControls}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </div>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'veetrix' | 'chromeVA' | null>(null);

  useEffect(() => {
    // Overlay animations
    const p = document.querySelector('.overlay-p') as HTMLElement | null;
    const leftLine = document.querySelector('.left-line') as HTMLElement | null;
    const rightLine = document.querySelector('.right-line') as HTMLElement | null;
    const top = document.querySelector('.top-half') as HTMLElement | null;
    const bottom = document.querySelector('.bottom-half') as HTMLElement | null;
    const overlay = document.getElementById('overlay') as HTMLElement | null;

    if (p && leftLine && rightLine && top && bottom && overlay) {
      setTimeout(() => {
        p.classList.add('fade-in', 'shrink-to-normal');
      }, 200);

      setTimeout(() => {
        p.classList.remove('shrink-to-normal');
        p.classList.add('zoom-out');
      }, 1500);

      setTimeout(() => {
        leftLine.classList.add('expand-line');
        rightLine.classList.add('expand-line');
      }, 1000);

      setTimeout(() => {
        leftLine.style.display = 'none';
        rightLine.style.display = 'none';
      }, 1500);

      setTimeout(() => {
        top.classList.add('top-move-up');
        bottom.classList.add('bottom-move-down');
      }, 1800);

      setTimeout(() => {
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
      }, 2500);
    }

    // Menu toggle
    const menuToggle = document.getElementById('menu-toggle') as HTMLElement | null;
    const burger = menuToggle?.querySelector('.burger') as HTMLElement | null;
    const menuModal = document.getElementById('menu-modal') as HTMLElement | null;

    const closeMenu = () => {
      burger?.classList.remove('open');
      menuModal?.classList.remove('visible');
    };

    menuToggle?.addEventListener('click', () => {
      burger?.classList.toggle('open');
      menuModal?.classList.toggle('visible');
    });

    menuModal?.querySelectorAll('a, button').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (
        menuModal &&
        menuToggle &&
        !menuModal.contains(e.target as Node) &&
        !menuToggle.contains(e.target as Node)
      ) {
        if (menuModal.classList.contains('visible')) closeMenu();
      }
    });

    // Header theme
    setTimeout(() => {
      const headerContent = document.querySelector('header .content-container');
      headerContent?.classList.add('dark');
    }, 3000);

    // Custom cursor
    const cursor = document.querySelector('.custom-cursor') as HTMLElement | null;
    if (cursor) {
      window.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      });

      document.addEventListener('mouseover', (e) => {
        if ((e.target as HTMLElement).closest('a, button, .btn, .burger')) {
          cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        }
      });

      document.addEventListener('mouseout', (e) => {
        if ((e.target as HTMLElement).closest('a, button, .btn, .burger')) {
          cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        }
      });
    }

    // Fixed project nav
    const projNav = document.querySelector('.project-nav') as HTMLElement | null;
    const footer = document.querySelector('footer') as HTMLElement | null;

    const navLinks = document.querySelectorAll<HTMLAnchorElement>('.project-nav a');
    const sections = Array.from(navLinks).map(link =>
      document.querySelector(link.getAttribute('href')!) as HTMLElement | null
    );

    const offsetTop = projNav ? projNav.offsetTop - 150 : 0;

    const onScroll = () => {
      const scrollY = window.scrollY;
      const footerTop = footer?.offsetTop ?? 0;
      const navHeight = projNav?.offsetHeight ?? 0;

      if (projNav) {
        if (scrollY >= offsetTop) {
          projNav.classList.add('fixed');
        } else {
          projNav.classList.remove('fixed');
        }

        if ((scrollY + navHeight) >= footerTop) {
          projNav.classList.add('hide-over-footer');
        } else {
          projNav.classList.remove('hide-over-footer');
        }
      }

      let current: string | null = null;

      sections.forEach(section => {
        if (!section) return;
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.parentElement?.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.parentElement?.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', onScroll);

    // Email
    const encoded = 'aGVsbG9AY2FyaW5hcml2ZXJhLmNvbQ==';
    const decoded = atob(encoded);
    const span = document.getElementById('email');
    if (span) {
      const link = document.createElement('a');
      link.href = 'mailto:' + decoded;
      link.textContent = decoded;
      link.classList.add('btn');
      span.replaceWith(link);
    }

    // Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }

    // Footer intersection
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (footer) {
          if (entry.isIntersecting) {
            footer.classList.add('active');
          } else {
            footer.classList.remove('active');
          }
        }
      },
      { threshold: 0.1 }
    );
    if (footer) observer.observe(footer);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="custom-cursor"></div>

      <div id="overlay">
        <div className="top-half"></div>
        <div className="content">
          <p className="overlay-p">Carina Rivera</p>
          <div className="line-wrapper">
            <div className="loading-line-half left-line"></div>
            <div className="loading-line-half right-line"></div>
          </div>
        </div>
        <div className="bottom-half"></div>
      </div>

      <nav>
        <div className="container">
          <div className="row">
            <div>
              <a href="#">
                <img src="/assets/images/logo.png" alt="logo" className="logo" />
              </a>
            </div>
            <div>
              <div id="menu-toggle">
                <div className="burger" id="burger">
                  <span></span>
                  <span></span>
                </div>
                <span className="menu-text">menu</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="container menu-modal-container">
        <div id="menu-modal">
          <ul>
            <li><a href="#projects">View Projects</a></li>
            <li><a href="#contact">Contact Me</a></li>
          </ul>
        </div>
      </div>

      <header>
        <div className="container">
          <div className="content-container">
            <div className="content">
              <div>
                <img src="/assets/images/carina.jpg" alt="Carina Rivera" />
              </div>
              <div>
                <h1>
                  <span className="name">Carina Rivera</span><br />
                  Senior Full-Stack Engineer<br />
                  & <span>Creative Web Developer</span>
                </h1>
                <p>
                  Welcome to my website where I share some portfolio projects. My name is Carina, and I have worked in tech for over 5 years, helping digital agencies, companies, and start ups worldwide, by building high performing web applications with API integrations, and custom CMS solutions from the ground up.
                </p>
                <a href="#projects" className="btn">View Projects</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <div className="project-nav">
          <div className="container">
            <ul className="desktop-menu">
              <li className="active"><a href="#veetrix">Veetrix AI</a></li>
              <li><a href="#chrome-va">Chrome VA</a></li>
              <li><a href="#arkos-health">Arkos Health</a></li>
              <li><a href="#miragevision-tv">MirageVision TV</a></li>
            </ul>

            <select
              className="mobile-menu"
              defaultValue="#veetrix"
              onChange={(e) => {
                window.location.href = e.target.value;
              }}
            >
              <option value="#veetrix">Veetrix</option>
              <option value="#chrome-va">Chrome VA</option>
              <option value="#arkos-health">Arkos Health</option>
              <option value="#miragevision-tv">MirageVision TV</option>
            </select>
          </div>
        </div>

        <div id="projects"></div>

        <section className="project-section" id="veetrix">
          <div className="container">
            <div className="project">
              <AnimatedProjectVisual
                backSrc="/assets/images/logo.png"
                backAlt="logo"
                frontSrc="/assets/images/veetrix.png"
                frontAlt="veetrix"
              />
              <div className="project-content">
                <h2>
                  Veetrix
                </h2>
                <h3>
                  <span>MVP Stage</span>
                  <span>SaaS</span>
                  <span>Web App</span>
                  <span>AI-Powered</span>
                </h3>
                <p className="project-description">
                  Veetrix is the ultimate AI content generation platform for blogs, web copy, social media, and email marketing. 
                </p>
                <div className="project-details">
                  <p>
                    <strong>Role:</strong> Designer, Full-Stack Software Engineer, Startup Founder
                  </p>
                  <p>
                    <strong>Technologies:</strong> React, Supabase, OpenAI API, Stripe, JavaScript, HTML, CSS
                  </p>
                  <p>
                    <strong>Impact:</strong> Enabled businesses to generate optimized content quickly, boosting productivity, and SEO visibility through an all in one Saas platform.
                  </p>
                </div>
                <div className="project-actions">
                  <a href="https://cici-nine.vercel.app/landing.html" target="_blank" className="btn">View Live</a>
                  <button
                    className="btn"
                    onClick={() => {
                      setModalType('veetrix');
                      setModalOpen(true);
                    }}
                  >
                    Case Study
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="project-section" id="chrome-va">
          <div className="container">
            <div className="project">
              <AnimatedProjectVisual
                backSrc="/assets/images/logo.png"
                backAlt="logo"
                frontSrc="/assets/images/chrome-voice-assistant.png"
                frontAlt="chrome voice assistant"
              />
              <div className="project-content">
                <h2>
                  Chrome Voice Assistant
                </h2>
                <h3>
                  <span>Browser Extension</span> 
                  <span>Accessibility</span>
                  <span>Open Source</span>
                </h3>
                <p className="project-description">
                  A lightweight chrome browser extension to navigate google and most websites by using your voice with commands.
                </p>
                <div className="project-details">
                  <p>
                    <strong>Role:</strong> Designer & Developer
                  </p>
                  <p>
                    <strong>Technologies:</strong> JavaScript, Chrome Extension API, Web Speech API, HTML, CSS
                  </p>
                  <p>
                    <strong>Impact:</strong> Enabled hands-free navigation of Google and websites, improving accessibility, and productivity.
                  </p>
                </div>
                <div className="project-actions">
                  <a href="https://github.com/carina-codes/chrome-voice-assistant" target="_blank" className="btn">View Github</a>
                  <button
                    className="btn"
                    onClick={() => {
                      setModalType('chromeVA');
                      setModalOpen(true);
                    }}
                  >
                    Case Study
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="project-section" id="arkos-health">
          <div className="container">
            <div className="project">
              <AnimatedProjectVisual
                backSrc="/assets/images/logo.png"
                backAlt="logo"
                frontSrc="/assets/images/arkos-health.png"
                frontAlt="arkos health"
              />
              <div className="project-content">
                <h2>
                  Arkos Health
                </h2>
                <h3>
                  <span>WordPress PHP</span> 
                  <span>REST API</span>
                  <span>SEO</span>
                </h3>
                <p className="project-description">
                  Built this website to reflect Arkos Health&apos;s mission and brand while ensuring performance, usability, and scalability.
                </p>
                <div className="project-details">
                  <p>
                    <strong>Role:</strong> Senior Web Developer
                  </p>
                  <p>
                    <strong>Technologies:</strong> WordPress, PHP, HTML5, CSS3 (Sass/SCSS), JavaScript (ES6+), Custom Post Types, Custom Fields
                  </p>
                  <p>
                    <strong>Impact:</strong> The redesigned Arkos Health website elevated brand credibility, improved SEO, and supported growth with a modern, responsive, and accessible design.
                  </p>
                </div>
                <div className="project-actions">
                  <a href="https://arkoshealth.com/" target="_blank" className="btn">View Live</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="project-section" id="miragevision-tv">
          <div className="container">
            <div className="project">
              <AnimatedProjectVisual
                backSrc="/assets/images/logo.png"
                backAlt="logo"
                frontSrc="/assets/images/miragevision-tv.png"
                frontAlt="miragevision tv"
              />
              <div className="project-content">
                <h2>
                  MirageVision TV
                </h2>
                <h3>
                  <span>Shopify</span>
                  <span>Liquid Language</span>
                  <span>JavaScript</span>
                </h3>
                <p className="project-description">
                  Developed and refined their Shopify storefront to present premium products, technology, and ensure a smooth and engaging experience for shoppers.
                </p>
                <div className="project-details">
                  <p>
                    <strong>Role:</strong> Senior Web Developer
                  </p>
                  <p>
                    <strong>Technologies:</strong> Shopify, Liquid, HTML, CSS, JavaScript
                  </p>
                  <p>
                    <strong>Impact:</strong> Built Shopify theme, custom sections, and metafields, enabling the client to update content and layouts quickly without developer intervention, significantly reducing update time by 75%.
                  </p>
                </div>
                <div className="project-actions">
                  <a href="https://miragevisiontv.com/" target="_blank" className="btn">View Live</a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer id="contact">
        <div className="content">
          <h2>Thanks for visiting!</h2>
          <p><span id="email"></span></p>
        </div>
        <div className="copyright">
          <p>© <span id="year"></span> Carina Rivera. All Rights Reserved.</p>
        </div>
      </footer>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        header={
          modalType === 'veetrix'
            ? 'Veetrix Case Study'
            : modalType === 'chromeVA'
            ? 'Chrome Voice Assistant Case Study'
            : ''
        }
      >
        {modalType === 'veetrix' && (
          <>
            <p>
              Veetrix is a SaaS platform that empowers businesses to generate SEO-friendly website, blog, and
              social media content using AI. 
            </p>
            <p>
              It combines a seamless user experience with robust backend architecture, enabling users to log in,
              manage profiles, generate optimized content, and upgrade to Pro subscriptions - all within an
              intuitive web app.
            </p>
            <p>
              I am the founder of Veetrix, and led the entire lifecycle of the project: from identifying the problem
              and designing the solution, to building and deploying the platform.
            </p>
            <h3>
              Problem & Pain Points Addressed
            </h3>
            <p>
              Many small and medium-sized businesses struggle with:
            </p>
            <ul>
              <li>
                Generating high-quality, SEO-friendly content consistently.
              </li>
              <li>
                Managing time and costs associated with outsourcing content creation.
              </li>
              <li>
                Lacking technical expertise to use complex tools or manage freelancers.
              </li>
            </ul>
            <p>
              Veetrix addresses these by providing an easy-to-use, affordable, AI-powered platform that automates content creation and helps businesses improve their online presence.
            </p>
            <h3>
              Why Veetrix is Beneficial
            </h3>
            <ul>
              <li>
                Saves time by generating ready-to-use content in seconds.
              </li>
              <li>
                Reduces costs compared to hiring external writers.
              </li>
              <li>
                Improves search engine visibility with SEO-optimized outputs.
              </li>
              <li>
                Supports multiple content types (web, blog, social media), increasing flexibility.
              </li>
              <li>
                Empowers businesses to focus on their core activities instead of content production.
              </li>
            </ul>
            <h3>
              My Role
            </h3>
            <p>
              Founder, Designer & Full-Stack Software Engineer
            </p>
            <ul>
              <li>
                Conceived, designed, and executed the project from idea to deployment.
              </li>
              <li>
                Architected the system: frontend, backend, database schema, and infrastructure.
              </li>
              <li>
                Integrated third-party APIs securely and effectively.
              </li>
            </ul>
            <h3>
              Key Contributions
            </h3>
            <ul>
              <li>
                Designed & implemented the complete platform architecture (React + Supabase + OpenAI + Stripe).
              </li>
              <li>
                Built responsive, accessible UI with React 19 and CSS.
              </li>
              <li>
                Integrated OpenAI API for natural language generation.
              </li>
              <li>
                Implemented authentication & authorization (Supabase Auth).
              </li>
              <li>
                Created a usage-tracking system to enforce Free vs. Pro quotas.
              </li>
              <li>
                Built Stripe integration for subscription management.
              </li>
              <li>
                Deployed on Vercel with CI/CD workflow and production-ready configuration.
              </li>
              <li>
                Designed database schema to support profiles, content history, subscriptions, and analytics.
              </li>
              <li>
                Ensured security best practices (e.g., sensitive data management, SSRF protection).
              </li>
            </ul>
            <h3>
              Tech Stack
            </h3>
            <ul>
              <li>
                Frontend: React 19, React Router, HTML5, CSS3
              </li>
              <li>
                Backend: Supabase (Postgres, Auth, Edge Functions), OpenAI API, Stripe API
              </li>
              <li>
                Build & Deployment: Vercel, GitHub
              </li>
              <li>
                Tools & Libraries: Axios, UUID, Date-fns, jsPDF, Web Speech API
              </li>
            </ul>
            <h3>
              Outcome & Impact
            </h3>
            <p>
              Delivered a functional SaaS MVP enabling businesses to:
            </p>
            <ul>
              <li>
                Sign up, log in, and manage profiles.
              </li>
              <li>
                Generate high-quality, SEO-friendly content within seconds.
              </li>
              <li>
                Track usage & upgrade seamlessly from Free to Pro.
              </li>
              <li>
                Save and view content history, boosting productivity & consistency.
              </li>
            </ul>
            <h3>
              Version Control
            </h3>
            <ul>
              <li>
                All code was version-controlled using Git and hosted on a private GitHub repository.
              </li>
              <li>
                Used feature branches, pull requests, and CI/CD workflows to maintain code quality and deployment readiness.
              </li>
              <li>
                Ensured reproducibility and transparency of development history for potential team collaboration.
              </li>
            </ul>
            <h3>
              Why It Was Built
            </h3>
            <p>
              Veetrix demonstrates my ability to:
            </p>
            <ul>
              <li>
                Identify a market need and create a solution from concept to deployment.
              </li>
              <li>
                Lead a project end-to-end: design, implementation, deployment.
              </li>
              <li>
                Build scalable, secure, user-friendly SaaS platforms.
              </li>
              <li>
                Integrate complex systems & APIs effectively.
              </li>
              <li>
                Focus on business goals (e.g., monetization through subscriptions, SEO focus).
              </li>
            </ul>
          </>
        )}

        {modalType === 'chromeVA' && (
          <>
            <h3>
              Overview
            </h3>
            <p>
              The Chrome Voice Assistant is an open-source Chrome Extension that enables hands-free web browsing through natural voice commands. It empowers users to navigate the web, click, scroll, and interact - all without touching the keyboard or mouse - improving accessibility and productivity.
            </p>
            <h3>
              Goals
            </h3>
            <ul>
              <li>
                Deliver an accessible and lightweight voice-driven browsing experience.
              </li>
              <li>
                Provide a helpful tool for users with disabilities or mobility limitations.
              </li>
              <li>
                Showcase expertise in browser extension development & web APIs.
              </li>
            </ul>
            <h3>
              My Role
            </h3>
            <ul>
              <li>
                UX/UI Design
              </li>
              <li>
                Full development: JavaScript, HTML, CSS
              </li>
              <li>
                Chrome Extension packaging and deployment
              </li>
              <li>
                Documentation & open-source release
              </li>
            </ul>
            <h3>
              Technologies
            </h3>
            <ul>
              <li>
                JavaScript (ES6+)
              </li>
              <li>
                Web Speech API
              </li>
              <li>
                Chrome Extension API (Manifest V3)
              </li>
              <li>
                Shadow DOM (for encapsulated UI)
              </li>
              <li>
                HTML & CSS
              </li>
            </ul>
            <h3>
              Challenges & Solutions
            </h3>
            <p>
              Challenge: Keep UI non-intrusive <br/>
              Solution: Used Shadow DOM to isolate a minimal overlay
            </p>
            <p>
              Challenge: Handle partial speech input<br/>
              Solution: Provided live transcript feedback
            </p>
            <p>
              Challenge: Manage permissions wisely<br/>
              Solution: Requested only essential permissions
            </p>
            <p>
              Challenge: Performance & accessibility<br/>
              Solution: Optimized event listeners, ensured ARIA compliance
            </p>
            <h3>
              Impact
            </h3>
            <ul>
              <li>
                Enhanced accessibility for users with limited mobility.
              </li>
              <li>
                Improved browsing efficiency for power users.
              </li>
              <li>
                Open-sourced for the developer community to extend & adapt.
              </li>
            </ul>
            <h3>
              GitHub Repository
            </h3>
            <p>
              https://github.com/carina-codes/chrome-voice-assistant
            </p>
            <h3>
              Key Features
            </h3>
            <ul>
              <li>
                Floating voice interface with clear feedback
              </li>
              <li>
                Recognizes commands to: 
                <ul>
                  <li>
                    Click links and buttons
                  </li>
                  <li>
                    Scroll up/down
                  </li>
                  <li>
                    Navigate back/forward
                  </li>
                  <li>
                    Focus on input fields
                  </li>
                </ul>
              </li>
              <li>
                Works seamlessly across most websites
              </li>
            </ul>
            <h3>
              Insights Gained
            </h3>
            <ul>
              <li>
                Chromes permissions model requires careful UX consideration.
              </li>
              <li>
                Web Speech API performs well, but requires clear UX for errors and interim results.
              </li>
              <li>
                Building accessibility-first features opens the door to more inclusive design.
              </li>
            </ul>
            <h3>
              Why It Matters
            </h3>
            <p>
              This project solves a real-world problem: making the web more accessible and efficient. <br/>
              It demonstrates my ability to deliver:
            </p>
            <ul>
              <li>
                Thoughtful UX/UI
              </li>
              <li>
                Efficient, maintainable code
              </li>
              <li>
                Innovative solutions to accessibility challenges
              </li>
            </ul>
          </>
        )}
      </Modal>
    </>
  );
}