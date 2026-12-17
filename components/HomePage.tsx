import Header from "@/components/Header";
import QuoteForm from "@/components/QuoteForm";
import {
  aboutPoints,
  processSteps,
  services,
  site,
  testimonials,
} from "@/lib/site";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/iuy6VfmPBphLDPfy8";
const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps?q=Timber+to+Timeless&ll=37.9687875,-78.3528634&z=9&output=embed";

export default function HomePage() {
  return (
    <div id="top">
      <Header />

      <section className="hero">
        <div className="wrap hero-grid">
          <p className="eyebrow">
            Custom carpentry · {site.serviceArea}
          </p>
          <h1>
            From timber to <em>timeless.</em>
          </h1>
          <p className="hero-sub">
            Finish carpentry and custom built-ins — built by hand, built to fit
            your home, built to last.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={site.phoneHref}>
              Call {site.phone}
            </a>
            <a className="btn btn-ghost" href="#contact">
              Request a quote
            </a>
          </div>
          <ul className="hero-facts">
            <li className="hero-fact">{site.hoursShort}</li>
            <li className="hero-fact">Custom-fit work</li>
            <li className="hero-fact">Measured on site</li>
          </ul>
        </div>
      </section>

      <div className="saw-divider" aria-hidden />

      <section id="services" className="services band">
        <div className="wrap">
          <p className="eyebrow">What we build</p>
          <div className="section-head">
            <h2>The finish work that pulls a room together.</h2>
            <p>
              Finish carpentry and custom built-ins — measured on site, built
              to fit your home.
            </p>
          </div>
          <div className="svc-grid">
            {services.map((service) => (
              <article key={service.title} className="svc-card">
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="band">
        <div className="wrap">
          <p className="eyebrow">How it works</p>
          <div className="section-head single">
            <h2>Three steps from idea to finished piece.</h2>
          </div>
          <ol className="process-grid">
            {processSteps.map((step) => (
              <li key={step.num} className="step">
                <span className="num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="about band">
        <div className="wrap about-grid">
          <div>
            <img className="about-mark" src="/logo.png" alt="" />
            <p className="eyebrow">Our approach</p>
            <h2>Built board by board, not off a shelf.</h2>
          </div>
          <div>
            <p className="about-copy">
              Every house is different, and every project we take on is treated
              that way. No stock plans, no cut corners — just careful measuring,
              solid material, and work we are glad to put our name on.
            </p>
            <blockquote className="pull">
              “Timber to timeless” isn&apos;t just a name — it&apos;s the whole
              job. Rough lumber comes in, something you&apos;ll live with for
              years goes out.
            </blockquote>
            <ul className="about-list">
              {aboutPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials band">
        <div className="wrap">
          <p className="eyebrow">What customers say</p>
          <div className="section-head single">
            <h2>In their words.</h2>
          </div>
          <div className="quote-grid">
            {testimonials.map((item) => (
              <blockquote key={item.name} className="quote-card">
                <p>“{item.quote}”</p>
                <cite>{item.name}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="find-us" className="find-us band">
        <div className="wrap find-grid">
          <div>
            <p className="eyebrow">Find us on Google</p>
            <h2>See our reviews and work on Google.</h2>
            <p className="find-copy">
              Serving {site.serviceArea}. Read what customers say, see photos
              of finished projects, and leave a review of your own.
            </p>
            <a
              className="btn btn-primary"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View us on Google Maps
            </a>
          </div>
          <a
            className="map-card"
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Timber to Timeless on Google Maps"
          >
            <iframe
              src={GOOGLE_MAPS_EMBED}
              title="Timber to Timeless on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              tabIndex={-1}
            />
            <span className="map-card-label">Open in Google Maps &rarr;</span>
          </a>
        </div>
      </section>

      <section className="info-strip">
        <div className="wrap info-grid">
          <a className="info-card" href={site.phoneHref}>
            <h4>Call or text</h4>
            <span className="val">{site.phone}</span>
          </a>
          <a className="info-card" href={site.emailHref}>
            <h4>Email</h4>
            <span className="val">{site.email}</span>
          </a>
          <div className="info-card">
            <h4>Hours</h4>
            <span className="val">
              {site.hoursShort}
            </span>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <p className="eyebrow">Next step</p>
          <h2>Have a project in mind? Let&apos;s talk it through.</h2>
          <p>Call, text, or send a note.</p>
          <div className="cta-actions">
            <a className="btn btn-primary" href={site.phoneHref}>
              Call {site.phone}
            </a>
            <a className="btn btn-light" href="#contact">
              Send a message
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="band">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Tell us about the project.</h2>
            <p className="contact-intro">
              Call or text, or send a note below.
            </p>
            <QuoteForm />
          </div>
          <aside className="contact-side">
            <h3>Direct contact</h3>
            <p className="row">
              <a href={site.phoneHref}>{site.phone}</a>
            </p>
            <p className="row">
              <a href={site.emailHref}>{site.email}</a>
            </p>
            <table className="hours-table">
              <tbody>
                <tr>
                  <td>Monday – Saturday</td>
                  <td>8:00am – 5:00pm</td>
                </tr>
              </tbody>
            </table>
          </aside>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="foot-brand">
                <img src="/logo.png" alt="" />
                <span>Timber to Timeless</span>
              </div>
              <p>
                Custom finish carpentry and built-ins — from timber to timeless,
                one project at a time.
              </p>
            </div>
            <div className="foot-col">
              <h5>Services</h5>
              <ul>
                {services.map((service) => (
                  <li key={service.title}>{service.title}</li>
                ))}
              </ul>
            </div>
            <div className="foot-col">
              <h5>Contact</h5>
              <ul>
                <li>
                  <a href={site.phoneHref}>{site.phone}</a>
                </li>
                <li>
                  <a href={site.emailHref}>{site.email}</a>
                </li>
                <li>{site.hoursShort}</li>
              </ul>
            </div>
          </div>
          <div className="foot-bottom">
            <p>© {new Date().getFullYear()} Timber to Timeless</p>
            <p>{site.serviceArea}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
