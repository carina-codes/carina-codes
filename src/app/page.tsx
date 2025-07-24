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
                  Welcome to my website where I share some portfolio projects. My name is Carina, and I have worked in tech for over 8 years, helping digital agencies, companies, and start ups worldwide, by building high performing web applications with API integrations, and custom CMS solutions from the ground up.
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