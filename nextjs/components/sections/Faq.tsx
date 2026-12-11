/** faq: questions and answers (native <details>) beside a rail with a rolling ball (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" className="l-sec" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-slide m-slide-3">
        <div className="fq-head">
          <h2 className="m-text-3" id="faq-title">Before your first test</h2>
          <p className="m-text">Still unsure? Call the club and a coach will answer, usually the one you'll train with.</p>
        </div>
        <div className="fq-body">
          <div className="fq-rail" aria-hidden="true">
            <span className="fq-ball m-orb" />
          </div>
          <div className="fq-list" data-8b-items=":scope > details">
            <details className="fq-item">
              <summary className="m-text-6">Do I need to be fit already?</summary>
              <p className="m-text">No. The first test sets your starting point, whatever it is. Most members start from three sessions a week or fewer.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">What happens in the lab test?</summary>
              <p className="m-text">Two hours: a short interview, a ramp test on a treadmill, bike or in the flume with breath gas and lactate readings, a gait or stroke video and a strength screen. You leave with a report the same day.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">Can I train for more than one sport?</summary>
              <p className="m-text">Yes. Plans are built from one engine profile, so a runner who also plays tennis gets one week that serves both.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">How often do I retest?</summary>
              <p className="m-text">At the end of every block: twelve weeks on Base and Build, eight on Peak.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">Can I pause my membership?</summary>
              <p className="m-text">Any time, for injury, travel or a new baby. Your data and your plan wait for you.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">Is there parking and a shower?</summary>
              <p className="m-text">Bike racks, ten parking spaces and showers with towels at the club.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
