'use client';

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

export default function Projects({
  setModalOpen,
  setModalType,
}: {
  setModalOpen: (open: boolean) => void;
  setModalType: (type: 'veetrix' | 'chromeVA') => void;
}) {
  return (
    <>
      <div id="projects"></div>
      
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

      {/* Veetrix */}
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
              <h2>Veetrix</h2>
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
                <p><strong>Role:</strong> Designer, Full-Stack Software Engineer, Startup Founder</p>
                <p><strong>Technologies:</strong> React, Supabase, OpenAI API, Stripe, JavaScript, HTML, CSS</p>
                <p><strong>Impact:</strong> Enabled businesses to generate optimized content quickly, boosting productivity, and SEO visibility through an all-in-one SaaS platform.</p>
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

      {/* Chrome Voice Assistant */}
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
              <h2>Chrome Voice Assistant</h2>
              <h3>
                <span>Browser Extension</span>
                <span>Accessibility</span>
                <span>Open Source</span>
              </h3>
              <p className="project-description">
                A lightweight chrome browser extension to navigate Google and most websites by using your voice with commands.
              </p>
              <div className="project-details">
                <p><strong>Role:</strong> Designer & Developer</p>
                <p><strong>Technologies:</strong> JavaScript, Chrome Extension API, Web Speech API, HTML, CSS</p>
                <p><strong>Impact:</strong> Enabled hands-free navigation of Google and websites, improving accessibility and productivity.</p>
              </div>
              <div className="project-actions">
                <a href="https://github.com/carina-codes/chrome-voice-assistant" target="_blank" className="btn">View GitHub</a>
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

      {/* Arkos Health */}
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
              <h2>Arkos Health</h2>
              <h3>
                <span>WordPress PHP</span>
                <span>REST API</span>
                <span>SEO</span>
              </h3>
              <p className="project-description">
                Built this website to reflect Arkos Health&apos;s mission and brand while ensuring performance, usability, and scalability.
              </p>
              <div className="project-details">
                <p><strong>Role:</strong> Senior Web Developer</p>
                <p><strong>Technologies:</strong> WordPress, PHP, HTML5, CSS3 (Sass/SCSS), JavaScript (ES6+), Custom Post Types, Custom Fields</p>
                <p><strong>Impact:</strong> The redesigned Arkos Health website elevated brand credibility, improved SEO, and supported growth with a modern, responsive, and accessible design.</p>
              </div>
              <div className="project-actions">
                <a href="https://arkoshealth.com/" target="_blank" className="btn">View Live</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MirageVision TV */}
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
              <h2>MirageVision TV</h2>
              <h3>
                <span>Shopify</span>
                <span>Liquid Language</span>
                <span>JavaScript</span>
              </h3>
              <p className="project-description">
                Developed and refined their Shopify storefront to present premium products, technology, and ensure a smooth and engaging experience for shoppers.
              </p>
              <div className="project-details">
                <p><strong>Role:</strong> Senior Web Developer</p>
                <p><strong>Technologies:</strong> Shopify, Liquid, HTML, CSS, JavaScript</p>
                <p><strong>Impact:</strong> Built Shopify theme, custom sections, and metafields, enabling the client to update content and layouts quickly without developer intervention, significantly reducing update time by 75%.</p>
              </div>
              <div className="project-actions">
                <a href="https://miragevisiontv.com/" target="_blank" className="btn">View Live</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
