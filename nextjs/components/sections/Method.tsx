/** method: how it works: three numbered steps beside a big heading with round photos set into its lines (demo: Test, Train, Transfer) (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" className="l-sec" data-8b-section="method" aria-labelledby="method-title">
      <div className="mt-slide m-slide">
        <div className="mt-side">
          <span className="mt-orb m-orb" aria-hidden="true" />
          {" "}
          <ol className="mt-steps" data-8b-items=":scope > li" data-8b-fixed="3" data-8b-motion="rise" data-8b-enter="86%">
            <li>
              <span className="mt-num m-text-4">01</span>
              <h3 className="m-text-6">Test</h3>
              <p className="m-text">Two hours in the lab: threshold, VO₂, gait or stroke on video and your strength ratios.</p>
            </li>
            <li>
              <span className="mt-num m-text-4">02</span>
              <h3 className="m-text-6">Train</h3>
              <p className="m-text">Twelve weeks written from those numbers and adjusted every Sunday by your coach.</p>
            </li>
            <li>
              <span className="mt-num m-text-4">03</span>
              <h3 className="m-text-6">Transfer</h3>
              <p className="m-text">Race-specific blocks, then a retest, so the gain shows up where it counts: on the clock.</p>
            </li>
          </ol>
        </div>
        <div className="mt-main">
          <h2 className="mt-title m-text-3" id="method-title">
            <span className="mt-row">Tested <span className="mt-gap"><img className="mt-chip m-chip" src="https://images.unsplash.com/photo-1726195221775-e1d394a19f02?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZmVtYWxlJTIwYXRobGV0ZSUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyMjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=40&amp;h=40&amp;q=60" alt="" width="240" height="240" loading="lazy" /></span> <span className="mt-after">Monday.</span></span>
            {" "}
            <span className="mt-row">Faster <span className="mt-gap"><img className="mt-chip m-chip" src="https://images.unsplash.com/photo-1637071692126-d0ee7df18271?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dGVubmlzJTIwcGxheWVyJTIwc2VydmV8ZW58MXwxfHx8MTc5MTIzMjIyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=40&amp;h=40&amp;q=60" alt="" width="240" height="240" loading="lazy" /></span> <span className="mt-after">by</span></span>
            {" "}
            <span className="mt-row">spring <span className="mt-gap"><img className="mt-chip m-chip" src="https://images.unsplash.com/photo-1650805174807-22bc9bc0f608?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y3ljbGlzdCUyMG1vdGlvbiUyMGJsdXJ8ZW58MXwxfHx8MTc5MTIzMjE1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=40&amp;h=40&amp;q=60" alt="" width="240" height="240" loading="lazy" /></span></span>
          </h2>
          <div className="mt-foot">
            <p className="m-text-5">Every block starts with a measurement and ends with a retest. You see what changed in numbers you can check, not in a feeling after a hard week.</p>
            {" "}
            <a className="m-btn" href="#lab">
              <span className="m-btn__label">Inside the lab</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
