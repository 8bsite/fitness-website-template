import type { CSSProperties } from 'react';

/** disciplines: a three-word line over a collage of tiles, one per activity, plus a link tile (demo: strength, running, cycling, swimming, gait fitting, court sports) (animation: scene:disciplines) */
export default function Disciplines() {
  return (
    <section id="disciplines" className="l-sec" data-8b-section="disciplines" aria-labelledby="disciplines-title">
      <div className="ds-slide m-slide">
        <h2 className="ds-title m-text-3" id="disciplines-title" style={{ '--len': "22" } as CSSProperties} data-8b-motion="streak"><span>Breathe.</span> <span>Move.</span> <span>Repeat.</span></h2>
        <div className="ds-grid" data-8b-items=":scope > .ds-tile" data-8b-fixed="8">
          <figure className="ds-tile ds-tile--lift" style={{ '--disciplines-tilt': "-8deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1733517301178-312a6f694f2d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZHVtYmJlbGxzJTIwZ3ltfGVufDF8Mnx8fDE3OTEyMzIyMjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="An athlete bench-pressing a barbell in a dark gym" width="600" height="636" loading="lazy" />
            <figcaption className="m-badge">Strength</figcaption>
          </figure>
          <div className="ds-tile ds-tile--mark" aria-hidden="true" style={{ '--disciplines-tilt': "5deg" } as CSSProperties}>
            <svg viewBox="0 0 24 24">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </div>
          <figure className="ds-tile ds-tile--run" style={{ '--disciplines-tilt': "-3deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1759674861540-afed9f86f94a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cnVubmVyJTIwbW90aW9uJTIwYmx1cnxlbnwxfDF8fHwxNzkxMjMyMTU5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="Runners in a race, blurred by their speed" width="900" height="1350" loading="lazy" />
            <figcaption className="m-badge">Running</figcaption>
          </figure>
          <div className="ds-copy">
            <p className="m-text">Run, ride, swim, court, strength. The sport changes; the questions don't: where your threshold sits, what limits it and what moves it fastest.</p>
            <p className="m-text">Mixed weeks are welcome. One engine profile serves every sport you train.</p>
          </div>
          <figure className="ds-tile ds-tile--ride" style={{ '--disciplines-tilt': "9deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1715900677967-fb67cee16359?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y3ljbGlzdCUyMG1vdGlvbiUyMGJsdXJ8ZW58MXwxfHx8MTc5MTIzMjE1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="A cyclist riding fast along a blurred path" width="600" height="750" loading="lazy" />
            <figcaption className="m-badge">Cycling</figcaption>
          </figure>
          <figure className="ds-tile ds-tile--swim" style={{ '--disciplines-tilt': "-6deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1461567933755-6c82be2197da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3dpbW1lciUyMHVuZGVyd2F0ZXIlMjBibHVlfGVufDF8MHx8fDE3OTEyMzIxODN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="A swimmer gliding underwater along a pool lane" width="900" height="506" loading="lazy" />
            <figcaption className="m-badge">Swimming</figcaption>
          </figure>
          <figure className="ds-tile ds-tile--kit" style={{ '--disciplines-tilt': "3deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1591700151209-540626cf808c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d2hpdGUlMjBydW5uaW5nJTIwc2hvZSUyMG1pbmltYWx8ZW58MXwyfHx8MTc5MTIzMjE4NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="White sneakers stepping across a pale floor" width="500" height="469" loading="lazy" />
            <figcaption className="m-badge">Gait fitting</figcaption>
          </figure>
          <figure className="ds-tile ds-tile--court" style={{ '--disciplines-tilt': "-10deg" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1714841197541-aa64d90cb6a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGVubmlzJTIwcGxheWVyJTIwc2VydmV8ZW58MXwxfHx8MTc5MTIzMjIyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="A tennis player swinging on a blue and green court" width="900" height="1013" loading="lazy" />
            <figcaption className="m-badge">Court sports</figcaption>
          </figure>
          {" "}
          <a className="ds-tile ds-tile--link" href="#week" style={{ '--disciplines-tilt': "6deg" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="25" />
              <path d="M18 26h16M28 20l6 6-6 6" />
            </svg>
            <span className="m-text-4">See a training week</span>
          </a>
          {" "}
          <p className="ds-note m-text-6">Bring the sport you love. We bring the lab, the plan and a coach who has raced it.</p>
        </div>
      </div>
    </section>
  );
}
