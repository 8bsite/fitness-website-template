import type { CSSProperties } from 'react';

/** footer: width-filling wordmark, a line about the club, links, socials, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-slide m-slide-2">
        <p className="ft-word m-text-2" style={{ '--len': "8" } as CSSProperties} data-8b-motion="streak" data-from="left">arcline<sup>®</sup></p>
        <div className="ft-cols">
          <p className="m-text">Measured training for run, ride, swim, court and strength. Club and lab on the harbour in Copenhagen.</p>
          <nav aria-label="Footer">
            <ul data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#method">Method</a>
              </li>
              <li>
                <a className="m-link" href="#lab">Lab</a>
              </li>
              <li>
                <a className="m-link" href="#week">Week</a>
              </li>
              <li>
                <a className="m-link" href="#membership">Membership</a>
              </li>
            </ul>
          </nav>
          <ul data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.strava.com/">Strava club</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
          <p className="ft-legal m-text-4">© 2026 Arcline Performance Club · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        </div>
      </div>
    </footer>
  );
}
