/** membership: pricing: three plans in ruled columns, the middle one highlighted */
export default function Membership() {
  return (
    <section id="membership" className="l-sec" data-8b-section="membership" aria-labelledby="membership-title">
      <div className="mb-slide m-slide">
        <svg className="mb-ring" data-8b-motion="orbit" viewBox="0 0 400 400" aria-hidden="true" data-8b-items=":scope > circle">
          <circle cx="200" cy="200" r="199" pathLength="1" />
          <circle cx="200" cy="200" r="150" pathLength="1" />
        </svg>
        {" "}
        <div className="mb-head">
          <h2 className="m-text-3" id="membership-title" data-8b-motion="streak">Membership</h2>
          <p className="m-text-5">Every plan includes the entry test. Billed monthly, no joining fee, pause any time for injury or travel.</p>
        </div>
        <div className="mb-plans" data-8b-items=":scope > .mb-plan" data-8b-motion="rise" data-8b-enter="86%">
          <article className="mb-plan">
            <h3 className="m-text-6">Base</h3>
            <p className="mb-price">
              <strong className="m-text-3">€89</strong>
              <span className="m-text-4">a month</span>
            </p>
            <p className="mb-for m-text">For one sport and steady progress.</p>
            <ul className="mb-inc">
              <li className="m-text">Entry lab test</li>
              <li className="m-text">Three group sessions a week</li>
              <li className="m-text">Plan reviewed every month</li>
              <li className="m-text">Data dashboard and app</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start Base</span>
            </a>
          </article>
          <article className="mb-plan mb-plan--featured">
            <h3 className="m-text-6">Build</h3>
            <p className="mb-price">
              <strong className="m-text-3">€159</strong>
              <span className="m-text-4">a month</span>
            </p>
            <p className="mb-for m-text">For a race already on the calendar.</p>
            <ul className="mb-inc">
              <li className="m-text">Everything in Base</li>
              <li className="m-text">A coach-written twelve-week block</li>
              <li className="m-text">Retest at the end of each block</li>
              <li className="m-text">Pool, track and courts without limits</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Start Build</span>
            </a>
          </article>
          <article className="mb-plan">
            <h3 className="m-text-6">Peak</h3>
            <p className="mb-price">
              <strong className="m-text-3">€249</strong>
              <span className="m-text-4">a month</span>
            </p>
            <p className="mb-for m-text">For athletes who want every detail.</p>
            <ul className="mb-inc">
              <li className="m-text">Everything in Build</li>
              <li className="m-text">Personal coach and a weekly call</li>
              <li className="m-text">Retest every eight weeks</li>
              <li className="m-text">Physio and the recovery suite</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start Peak</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
