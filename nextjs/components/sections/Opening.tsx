import type { CSSProperties } from 'react';
import PausedStage from '@/components/ui/PausedStage';

/** opening: two-screen opening: a navy cover slide with a photo and a three-line stepped headline, then a pale manifesto slide (demo: racket photo, "Only forward®") (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <PausedStage className="op-s1">
        <div className="op-ground" aria-hidden="true" />
        <div className="op-frame">
          <div className="op-slide m-slide-2">
            <div className="op-photo">
              <img src="https://images.unsplash.com/photo-1650496760462-cb983aca287d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGVubmlzJTIwcmFja2V0JTIwYmFsbHxlbnwxfDB8fHwxNzkxMjMyMTU4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A tennis racket and ball lying on a blue court" width="1600" height="1025" fetchPriority="high" />
            </div>
            <div className="op-ring" aria-hidden="true">
              <span className="op-ring__orb m-orb" />
            </div>
            <h1 className="op-title m-text-2" id="opening-title">
              <span className="op-line op-line--1" style={{ '--len': "11" } as CSSProperties}>
                <span className="op-line__in">Faster than</span>
              </span>
              {" "}
              <span className="op-line op-line--2" style={{ '--len': "8" } as CSSProperties}>
                <span className="op-line__in">your own</span>
              </span>
              {" "}
              <span className="op-line op-line--3" style={{ '--len': "6" } as CSSProperties}>
                <span className="op-line__in">shadow</span>
              </span>
            </h1>
            <div className="op-meta">
              <p className="m-text-5">A performance club with its own lab for runners, riders, swimmers, court players and lifters who want measured progress, not more hours.</p>
              <div className="op-actions">
                <a className="m-btn-2" href="#contact">
                  <span className="m-btn__label">Book a test</span>
                </a>
                {" "}
                <a className="m-link" href="#membership">See membership</a>
              </div>
            </div>
            <div className="op-dim" aria-hidden="true" />
          </div>
        </div>
      </PausedStage>
      <div className="op-s2">
        <div className="op-card m-slide-3">
          <h2 className="op-title2 m-text-2" style={{ '--len': "13" } as CSSProperties}>Only forward<sup>®</sup></h2>
          {" "}
          <span className="op-orb m-orb" aria-hidden="true" />
          {" "}
          <img className="op-chip m-chip" src="https://images.unsplash.com/photo-1726195221766-e4594ff9d025?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmVtYWxlJTIwYXRobGV0ZSUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyMjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=60" alt="" width="400" height="400" loading="lazy" />
          {" "}
          <div className="op-cols">
            <p className="m-text">Every member starts with a lab test and leaves each block with a retest. The plan in between is written from those numbers, not from a template.</p>
            <p className="m-text">One coach, one engine, five sports. Whether you chase a marathon, a tie-break or a deadlift, the work is measured the same way.</p>
            {" "}
            <a className="m-link" href="#method">How the method works</a>
          </div>
        </div>
      </div>
    </section>
  );
}
