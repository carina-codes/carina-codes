'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // --- Overlay Animation ---
    const p = document.querySelector('.overlay-p') as HTMLElement | null;
    const leftLine = document.querySelector('.left-line') as HTMLElement | null;
    const rightLine = document.querySelector('.right-line') as HTMLElement | null;
    const top = document.querySelector('.top-half') as HTMLElement | null;
    const bottom = document.querySelector('.bottom-half') as HTMLElement | null;
    const overlay = document.getElementById('overlay') as HTMLElement | null;

    if (p && leftLine && rightLine && top && bottom && overlay) {
      setTimeout(() => p.classList.add('fade-in', 'shrink-to-normal'), 200);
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

    // --- Dark Theme for Header ---
    setTimeout(() => {
      const headerContent = document.querySelector('header .content-container');
      headerContent?.classList.add('dark');
    }, 3000);

    // --- Custom Cursor ---
    const cursor = document.querySelector('.custom-cursor') as HTMLElement | null;
    if (cursor) {
      const handleMouseMove = (e: MouseEvent) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      };

      const handleMouseOver = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest('a, button, .btn, .burger')) {
          cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        }
      };

      const handleMouseOut = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest('a, button, .btn, .burger')) {
          cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseover', handleMouseOver);
      document.addEventListener('mouseout', handleMouseOut);

      // Cleanup on unmount
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseover', handleMouseOver);
        document.removeEventListener('mouseout', handleMouseOut);
      };
    }
  }, [pathname]);

  useEffect(() => {
    // --- Set Year in Footer ---
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }
  }, []);

  return (
    <>
      <div className="custom-cursor"></div>

      <div id="overlay">
        <div className="top-half"></div>
        <div className="content">
          <p className="overlay-p">Carina Codes</p>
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
          </div>
        </div>
      </nav>

      {children}

      <img src="/assets/images/flower.png" alt="flower" className="flower" />

      <footer>
        <div className="copyright"><p>© <span id="year">2025</span> Carina Rivera. All Rights Reserved.</p></div>
      </footer>
    </>
  );
}