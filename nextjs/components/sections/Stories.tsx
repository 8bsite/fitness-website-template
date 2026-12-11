/** stories: testimonials: one large quote with a round portrait in its first line and two short quotes */
export default function Stories() {
  return (
    <section id="stories" className="l-sec" data-8b-section="stories" aria-labelledby="stories-title">
      <div className="st-slide m-slide-3">
        <h2 className="st-label m-text-6" id="stories-title">Members, retested</h2>
        <figure className="st-main">
          <blockquote data-8b-motion="streak" data-from="left">
            <p className="m-text-7"><img className="st-chip m-chip" data-8b-motion="focus" data-8b-enter="85%" src="https://images.unsplash.com/photo-1726195222148-fc8a7e7f37fa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZmVtYWxlJTIwYXRobGV0ZSUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyMjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;h=100&amp;q=60" alt="Portrait of member Lena Brandt on a running track" width="240" height="240" loading="lazy" />“I stopped adding hours and started reading my numbers. Twelve weeks later I ran my half nine minutes faster, on less mileage.”</p>
          </blockquote>
          <figcaption className="m-text-4">Lena Brandt · half marathon, 1:41 to 1:32</figcaption>
        </figure>
        <ul className="st-notes" data-8b-items=":scope > li" data-8b-motion="rise" data-8b-enter="86%">
          <li>
            <p className="m-text">“The gait video found in ten minutes what three seasons of sore shins never told me: my left foot.”</p>
            <p className="m-text-4">Samir Haddad · trail runner</p>
          </li>
          <li>
            <p className="m-text">“The strength block alone put real pace on my serve. My doubles partner noticed before I did.”</p>
            <p className="m-text-4">Julia Moretti · club tennis</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
