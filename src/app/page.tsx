'use client';
/* eslint-disable @next/next/no-img-element */

export default function Home() {
  return (
    <>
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
                  Welcome to my website, where I showcase some of my portfolio projects. My name is Carina, and I&apos;ve worked in tech for over 8 years — helping digital agencies, companies, and startups build high-performing, AI-integrated SaaS platforms and custom CMS solutions with a strong emphasis on user experience.
                </p>
                <a href="#projects" className="btn">View Projects</a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}