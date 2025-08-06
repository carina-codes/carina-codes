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
                <ul>
                  <li>
                    <span className="emoji">🎬</span> 
                    <a href="https://www.youtube.com/@carinacodes" target="_blank">My <span>YouTube</span> Channel</a>
                  </li>
                  <li>
                    <span className="emoji">💻</span> 
                    <a href="https://mglagency.com/contact/" target="_blank">Start a <span>Web Project</span></a>
                  </li>
                  <li>
                    <span className="emoji">☕</span> 
                    <a href="https://cash.app/$carinacodes" target="_blank">Buy Me a <span>Coffee</span></a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}