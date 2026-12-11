import ContactForm from '@/components/ui/ContactForm';

/** contact: booking: a heading on a line across the slide, address, hours, phone, email and a short form (placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="l-sec" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-slide m-slide">
        <div className="ct-run">
          <h2 className="ct-title m-text-3" id="contact-title">Book your first test</h2>
          <div className="ct-line" aria-hidden="true" />
        </div>
        <div className="ct-grid">
          <dl className="ct-info">
            <div>
              <dt className="m-text-4">Club and lab</dt>
              <dd className="m-text-6">Harbour Street 1, 1000 Copenhagen</dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd className="m-text">Mon–Fri 06:00–21:00<br />Sat–Sun 07:00–15:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+4500000000">+45 00 00 00 00</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:lab@arcline.example">lab@arcline.example</a>
              </dd>
            </div>
          </dl>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
