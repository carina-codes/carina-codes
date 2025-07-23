'use client';

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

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
        if ((e.target as HTMLElement).closest('a, button, .btn')) {
          cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        }
      });

      document.addEventListener('mouseout', (e) => {
        if ((e.target as HTMLElement).closest('a, button, .btn')) {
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
                  <a href="/case-studies/veetrix.pdf" target="_blank" className="btn">Case Study</a>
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
                  <a href="/case-studies/chrome-voice-assistant.pdf" target="_blank" className="btn">Case Study</a>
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
    </>
  );
}