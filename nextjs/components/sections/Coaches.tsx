/** coaches: four coach portraits of different heights with names and roles */
export default function Coaches() {
  return (
    <section id="coaches" className="l-sec" data-8b-section="coaches" aria-labelledby="coaches-title">
      <div className="co-slide m-slide-3">
        <svg className="co-ring" data-8b-motion="orbit" viewBox="0 0 400 400" aria-hidden="true" data-8b-items=":scope > circle">
          <circle cx="200" cy="200" r="199" pathLength="1" />
          <circle cx="200" cy="200" r="140" pathLength="1" />
        </svg>
        {" "}
        <div className="co-head">
          <h2 className="m-text-3" id="coaches-title" data-8b-motion="streak">Coached by people who still race</h2>
          <p className="m-text-5">Every coach holds a sport-science degree and a current race licence. You keep the same coach from the first test to the last retest.</p>
        </div>
        <ul className="co-list" data-8b-items=":scope > li">
          <li className="co-person">
            <figure>
              <div className="co-photo">
                <img data-8b-motion="focus" data-8b-enter="85%" src="https://images.unsplash.com/photo-1764854562264-aeb31b72ac3f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YXRobGV0ZSUyMHBvcnRyYWl0JTIwc3R1ZGlvJTIwZGFya3xlbnwxfDF8fHwxNzkxMjMyMTgzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="Portrait of coach Daniel Okafor with his arms crossed" width="600" height="750" loading="lazy" />
              </div>
              <figcaption>
                <strong className="m-text-6">Daniel Okafor</strong>
                <span className="m-text-4">Head coach · running and triathlon</span>
              </figcaption>
            </figure>
          </li>
          <li className="co-person">
            <figure>
              <div className="co-photo">
                <img data-8b-motion="focus" data-8b-enter="85%" src="https://images.unsplash.com/photo-1788500657746-62783573819c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YXRobGV0ZSUyMHBvcnRyYWl0JTIwc3R1ZGlvJTIwZGFya3xlbnwxfDF8fHwxNzkxMjMyMTgzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Portrait of coach Maya Ferreira looking over her shoulder" width="600" height="900" loading="lazy" />
              </div>
              <figcaption>
                <strong className="m-text-6">Maya Ferreira</strong>
                <span className="m-text-4">Court sports and strength</span>
              </figcaption>
            </figure>
          </li>
          <li className="co-person">
            <figure>
              <div className="co-photo">
                <img data-8b-motion="focus" data-8b-enter="85%" src="https://images.unsplash.com/photo-1674736384543-9842d8ac7484?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3BvcnRzbWFuJTIwcG9ydHJhaXQlMjBibGFjayUyMGJhY2tncm91bmQlMjB0LXNoaXJ0fGVufDF8MXx8fDE3OTEyNzI1NDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Coach Tomas Lindqvist in profile, smiling, in a dark studio" width="600" height="900" loading="lazy" />
              </div>
              <figcaption>
                <strong className="m-text-6">Tomas Lindqvist</strong>
                <span className="m-text-4">Lab lead · cycling</span>
              </figcaption>
            </figure>
          </li>
          <li className="co-person">
            <figure>
              <div className="co-photo">
                <img data-8b-motion="focus" data-8b-enter="85%" src="https://images.unsplash.com/photo-1726195221849-b92352fcc89e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZmVtYWxlJTIwYXRobGV0ZSUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyMjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Coach Ines Varga stretching before a session" width="600" height="900" loading="lazy" />
              </div>
              <figcaption>
                <strong className="m-text-6">Ines Varga</strong>
                <span className="m-text-4">Swimming and mobility</span>
              </figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>
  );
}
