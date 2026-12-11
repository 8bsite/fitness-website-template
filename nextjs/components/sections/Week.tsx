/** week: weekly schedule: seven day cards in a row that runs sideways as you scroll, with a progress line (animation: scene:week) */
export default function Week() {
  return (
    <section id="week" className="l-sec" data-8b-section="week" aria-labelledby="week-title">
      <div className="wk-stage">
        <div className="wk-head">
          <h2 className="m-text-3" id="week-title" data-8b-motion="streak">A week at Arcline</h2>
          <p className="m-text-5">Sessions run before work and after it, so training fits a life instead of replacing it. Most members mix three sports in one week.</p>
        </div>
        <div className="wk-view">
          <ol className="wk-track" data-8b-items=":scope > li" data-8b-fixed="7">
            <li className="wk-day m-slide">
              <h3 className="m-text-6">Monday</h3>
              <p className="m-text-5">Retest and easy spin</p>
              <p className="m-text wk-time">06:30 · Lab and bike room</p>
              <p className="m-text">A short read of last week's data with your coach, then forty easy minutes.</p>
              <div className="wk-photo">
                <img src="https://images.unsplash.com/photo-1637714409323-d5e6e9731252?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dHJlYWRtaWxsJTIwcnVubmluZyUyMHRlc3QlMjBsYWJ8ZW58MXwwfHx8MTc5MTIzMjE4NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="An athlete walking on a treadmill in a white studio" width="600" height="400" loading="lazy" />
              </div>
            </li>
            <li className="wk-day m-slide">
              <h3 className="m-text-6">Tuesday</h3>
              <p className="m-text-5">Track intervals</p>
              <p className="m-text wk-time">06:30 · Outdoor track</p>
              <p className="m-text">Threshold repeats paced from your lab numbers, in groups of four.</p>
              <div className="wk-photo">
                <img src="https://images.unsplash.com/photo-1744706908605-ac30eb45f98c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cnVubmVyJTIwbW90aW9uJTIwYmx1cnxlbnwxfDF8fHwxNzkxMjMyMTU5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A runner in motion against a blurred street" width="600" height="400" loading="lazy" />
              </div>
            </li>
            <li className="wk-day m-slide">
              <h3 className="m-text-6">Wednesday</h3>
              <p className="m-text-5">Strength and mobility</p>
              <p className="m-text wk-time">18:00 · Gym floor</p>
              <p className="m-text">Heavy, short and technical: the lifts that protect a season, coached rep by rep.</p>
              <div className="wk-photo">
                <img src="https://images.unsplash.com/photo-1706029831405-619b27e3260c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZGVhZGxpZnQlMjBiYXJiZWxsfGVufDF8MHx8fDE3OTEyNzM3NDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="An athlete setting up a deadlift, hands on the bar and feet under it" width="600" height="400" loading="lazy" />
              </div>
            </li>
            <li className="wk-day m-slide">
              <h3 className="m-text-6">Thursday</h3>
              <p className="m-text-5">Pool technique</p>
              <p className="m-text wk-time">07:00 · 25 m pool</p>
              <p className="m-text">Stroke video on the deck, drills in the water, one change at a time.</p>
              <div className="wk-photo">
                <img src="https://images.unsplash.com/photo-1710739513833-48b074290a8e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3dpbW1lciUyMGZyZWVzdHlsZSUyMHN0cm9rZSUyMHBvb2x8ZW58MXwwfHx8MTc5MTI3MjM1Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A swimmer in a white cap mid butterfly stroke in a dark pool" width="600" height="400" loading="lazy" />
              </div>
            </li>
            <li className="wk-day wk-day--rest m-slide">
              <h3 className="m-text-6">Friday</h3>
              <p className="m-text-5">Rest, sauna and cold</p>
              <p className="m-text wk-time">Any time · Recovery suite</p>
              <p className="m-text">The day the training turns into fitness. Book the plunge or just sleep in.</p>
              <div className="wk-photo">
                <img src="https://images.unsplash.com/photo-1712659606957-b7395ba9ebb2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2F1bmElMjB3b29kZW4lMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxMjczNzI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A dark wooden sauna with a window onto snow" width="600" height="400" loading="lazy" />
              </div>
            </li>
            <li className="wk-day m-slide">
              <h3 className="m-text-6">Saturday</h3>
              <p className="m-text-5">Long ride or long run</p>
              <p className="m-text wk-time">08:00 · From the club</p>
              <p className="m-text">Steady hours with a coach on the bike, coffee at the turn.</p>
              <div className="wk-photo">
                <img src="https://images.unsplash.com/photo-1744706908540-c7450689a30a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y3ljbGlzdCUyMG1vdGlvbiUyMGJsdXJ8ZW58MXwxfHx8MTc5MTIzMjE1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A rider blurred by speed in black and white" width="600" height="400" loading="lazy" />
              </div>
            </li>
            <li className="wk-day m-slide">
              <h3 className="m-text-6">Sunday</h3>
              <p className="m-text-5">Court drills and review</p>
              <p className="m-text wk-time">10:00 · Courts 1–3</p>
              <p className="m-text">Footwork and serve work, then ten minutes on the week ahead.</p>
              <div className="wk-photo">
                <img src="https://images.unsplash.com/photo-1646503429996-3b7df2706145?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGVubmlzJTIwcmFja2V0JTIwYmx1ZSUyMHNoYWRvd3xlbnwxfDB8fHwxNzkxMjMyMTgyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A tennis player standing on a bright blue court" width="600" height="400" loading="lazy" />
              </div>
            </li>
          </ol>
        </div>
        <div className="wk-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
