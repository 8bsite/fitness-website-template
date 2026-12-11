/** recovery: a stepped heading, a lead and four services in two columns, beside a window of sky over calm water (demo: recovery suite) (animation: scene:recovery) */
export default function Recovery() {
  return (
    <section id="recovery" className="l-sec" data-8b-section="recovery" aria-labelledby="recovery-title">
      <div className="rc-slide m-slide">
        <div className="rc-text">
          <h2 className="m-text-3" id="recovery-title"><span className="rc-row">Recovery</span> <span className="rc-row">is part of</span> <span className="rc-row">the rep</span></h2>
          <p className="m-text-5">Adaptation happens after the session. The recovery suite is open to every member, and your coach books it into your week like any interval.</p>
          <ul className="rc-list" data-8b-items=":scope > li">
            <li>
              <strong className="m-text-6">Cold plunge</strong>
              <span className="m-text">Four degrees, three minutes, after the hard days.</span>
            </li>
            <li>
              <strong className="m-text-6">Sauna</strong>
              <span className="m-text">Heat blocks before races in warm weather.</span>
            </li>
            <li>
              <strong className="m-text-6">Physio</strong>
              <span className="m-text">Weekly slots, booked by your coach before a niggle becomes an injury.</span>
            </li>
            <li>
              <strong className="m-text-6">Sleep coaching</strong>
              <span className="m-text">Heart-rate variability and sleep read every morning.</span>
            </li>
          </ul>
        </div>
        <div className="rc-window">
          <div className="rc-sky" aria-hidden="true">
            <div className="rc-cool" />
            <span className="rc-sun m-orb" />
          </div>
          <div className="rc-sea">
            <img src="https://images.unsplash.com/photo-1620239863785-603b0ea879b6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FsbSUyMHdhdGVyJTIwc3VyZmFjZSUyMHJpcHBsZXMlMjBkYXJrJTIwYmx1ZXxlbnwxfDB8fHwxNzkxMjcyNDYwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="Calm blue water, pale in the distance, with slow rings spreading across it" width="900" height="600" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
