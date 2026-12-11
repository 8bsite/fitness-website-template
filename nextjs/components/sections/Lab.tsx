import type { CSSProperties } from 'react';

/** lab: a feature block: text on the left, a round photo ringed by four labelled measures on the right (demo: test lab, VO₂ max, threshold) (animation: scene:lab) */
export default function Lab() {
  return (
    <section id="lab" className="l-sec" data-8b-section="lab" aria-labelledby="lab-title">
      <div className="lb-slide m-slide-2">
        <div className="lb-text">
          <h2 className="m-text-3" id="lab-title">What the lab sees</h2>
          <p className="m-text-5">Four measures decide most of your plan. We read them on the treadmill, the bike, in the flume or on court, then again at every retest.</p>
          <p className="m-text">Breath gas, blood lactate, force plates and video at 240 frames a second. The report is yours the same day, in plain words and in the raw files.</p>
          {" "}
          <a className="m-link" href="#contact">Book a lab test</a>
        </div>
        <div className="lb-stage">
          <div className="lb-lens">
            <img src="https://images.unsplash.com/photo-1638183395699-2c0db5b6afbb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dHJlYWRtaWxsJTIwcnVubmluZyUyMHRlc3QlMjBsYWJ8ZW58MXwwfHx8MTc5MTIzMjE4NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=880&amp;q=60" alt="An athlete running on a treadmill in a bright test lab" width="900" height="600" loading="lazy" />
          </div>
          {" "}
          <svg className="lb-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="49.5" pathLength="1" />
          </svg>
          {" "}
          <ul className="lb-notes" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="lb-note" style={{ '--a': "-38deg" } as CSSProperties}>
              <strong className="m-text-6">VO₂ max</strong>
              <span className="m-text-4">The ceiling of your engine</span>
            </li>
            <li className="lb-note" style={{ '--a': "38deg" } as CSSProperties}>
              <strong className="m-text-6">Threshold</strong>
              <span className="m-text-4">The pace you can hold for an hour</span>
            </li>
            <li className="lb-note" style={{ '--a': "142deg" } as CSSProperties}>
              <strong className="m-text-6">Gait and stroke</strong>
              <span className="m-text-4">Video, frame by frame</span>
            </li>
            <li className="lb-note" style={{ '--a': "218deg" } as CSSProperties}>
              <strong className="m-text-6">Strength ratios</strong>
              <span className="m-text-4">Left to right, push to pull</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
