import { Link } from "react-router";
import headerLogo from "../assets/conceptive-header-logo.png";
import logo from "../assets/conceptive-logo.png";
import { CompanySwitcher } from "./CompanySwitcher";

const EMAIL = "info@conceptivewll.com";
const PHONE = "+974 4436 2672";
const MOBILE = "+974 3000 2916";
const COMPANY_NAME = "Conceptive Trading and Contracting WLL";
const CR_NUMBER = "C.R. NO. 136240";
const WHATSAPP_URL = "https://wa.me/97430002916";
const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Conceptive+Trading+and+Contracting+Doha+Qatar";

export type BusinessPageConfig = {
  kind: "food" | "manpower";
  companyLabel: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  promise: string;
  featureImage: string;
  featureAlt: string;
  overviewTitle: string;
  overviewAccent: string;
  overview: string[];
  values: { title: string; text: string }[];
  servicesTitle: string;
  servicesIntro: string;
  services: { title: string; text: string }[];
  audiencesTitle: string;
  audiences: string[];
  gallery: { src: string; alt: string; label: string }[];
  processTitle: string;
  process: { title: string; text: string }[];
  complianceTitle: string;
  compliance: string;
  why: string[];
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.1-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.981.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64.001 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.991c-.003 5.45-4.437 9.884-9.886 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z"
      />
    </svg>
  );
}

export function BusinessPage({ config }: { config: BusinessPageConfig }) {
  return (
    <main className={`biz-page biz-${config.kind}`}>
      <CompanySwitcher />

      <div className="biz-contact-bar">
        <div className="container">
          <span>{COMPANY_NAME} · {CR_NUMBER}</span>
          <div>
            <a href="tel:+97444362672">{PHONE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      </div>

      <header className="biz-header">
        <div className="container biz-header-inner">
          <Link to="/" className="biz-brand" aria-label="Conceptive home">
            <img src={headerLogo} alt={COMPANY_NAME} />
          </Link>
          <nav aria-label={`${config.companyLabel} navigation`}>
            <a href="#overview">About</a>
            <a href="#services">Services</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="biz-button biz-button-small" href="#contact">
            Send an enquiry <ArrowIcon />
          </a>
        </div>
      </header>

      <section className="biz-hero">
        <img src={config.heroImage} alt={config.heroAlt} />
        <div className="biz-hero-shade" />
        <div className="container biz-hero-content">
          <p className="biz-kicker">{config.eyebrow}</p>
          <h1>
            {config.title}
            <br />
            <em>{config.titleAccent}</em>
          </h1>
          <p>{config.intro}</p>
          <div className="biz-hero-actions">
            <a className="biz-button" href="#services">
              Explore our services <ArrowIcon />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="biz-text-link">
              <WhatsAppIcon /> WhatsApp {MOBILE}
            </a>
          </div>
        </div>
        <div className="biz-promise">
          <span>Our promise</span>
          <strong>{config.promise}</strong>
        </div>
      </section>

      <section className="biz-snapshot" aria-label="Company highlights">
        <div className="container">
          <div>
            <strong>Qatar</strong>
            <span>Local coordination</span>
          </div>
          <div>
            <strong>Flexible</strong>
            <span>Customer-led solutions</span>
          </div>
          <div>
            <strong>Reliable</strong>
            <span>Clear communication</span>
          </div>
          <div>
            <strong>Compliant</strong>
            <span>Responsible service</span>
          </div>
        </div>
      </section>

      <section className="biz-section biz-overview" id="overview">
        <div className="container biz-overview-grid">
          <div className="biz-feature-image">
            <img src={config.featureImage} alt={config.featureAlt} loading="lazy" />
            <span>{config.companyLabel}</span>
          </div>
          <div className="biz-copy">
            <p className="biz-kicker">Company overview</p>
            <h2>
              {config.overviewTitle}
              <br />
              <em>{config.overviewAccent}</em>
            </h2>
            {config.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="biz-values">
              {config.values.map((value) => (
                <div key={value.title}>
                  <CheckIcon />
                  <span>
                    <strong>{value.title}</strong>
                    <small>{value.text}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="biz-section biz-services" id="services">
        <div className="container">
          <div className="biz-section-heading">
            <div>
              <p className="biz-kicker">What we provide</p>
              <h2>{config.servicesTitle}</h2>
            </div>
            <p>{config.servicesIntro}</p>
          </div>
          <div className="biz-service-grid">
            {config.services.map((service, index) => (
              <article key={service.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact">
                  Enquire <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="biz-audiences">
        <div className="container">
          <p className="biz-kicker">{config.audiencesTitle}</p>
          <div>
            {config.audiences.map((audience) => (
              <span key={audience}>{audience}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="biz-section biz-gallery-section" id="capabilities">
        <div className="container">
          <div className="biz-section-heading">
            <div>
              <p className="biz-kicker">Our capabilities</p>
              <h2>Service built around your requirements.</h2>
            </div>
            <p>
              From initial planning through delivery and ongoing support, we coordinate every detail
              with care.
            </p>
          </div>
          <div className="biz-gallery">
            {config.gallery.map((image, index) => (
              <figure key={image.label} className={index === 0 ? "featured" : undefined}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <figcaption>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{image.label}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="biz-section biz-process">
        <div className="container">
          <div className="biz-section-heading">
            <div>
              <p className="biz-kicker">How we work</p>
              <h2>{config.processTitle}</h2>
            </div>
          </div>
          <div className="biz-process-grid">
            {config.process.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="biz-compliance">
        <div className="container biz-compliance-grid">
          <div>
            <p className="biz-kicker">Our commitment</p>
            <h2>{config.complianceTitle}</h2>
            <p>{config.compliance}</p>
          </div>
          <div className="biz-why">
            <span>Why work with Conceptive</span>
            {config.why.map((reason) => (
              <p key={reason}>
                <CheckIcon /> {reason}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="biz-contact" id="contact">
        <div className="container">
          <div className="biz-contact-copy">
            <p className="biz-kicker">Talk to our team</p>
            <h2>Tell us what your business needs.</h2>
            <p>
              Share your requirements, quantities, schedule and location. Our Doha team will respond
              with the right way forward.
            </p>
          </div>
          <div className="biz-contact-actions">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${config.companyLabel} enquiry`)}`}>
              <small>Email</small>
              <strong>{EMAIL}</strong>
              <ArrowIcon />
            </a>
            <a href="tel:+97444362672">
              <small>Telephone</small>
              <strong>{PHONE}</strong>
              <ArrowIcon />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <small>Mobile / WhatsApp</small>
              <strong>{MOBILE}</strong>
              <WhatsAppIcon />
            </a>
            <a href={MAP_URL} target="_blank" rel="noreferrer">
              <small>Location</small>
              <strong>Doha, State of Qatar</strong>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <footer className="biz-footer">
        <div className="container biz-footer-main">
          <div>
            <img src={logo} alt={COMPANY_NAME} />
            <p>{config.companyLabel} services delivered with professional coordination across Qatar.</p>
          </div>
          <div>
            <strong>Our companies</strong>
            <Link to="/">Construction Company</Link>
            <Link to="/foodstuff">Foodstuff Company</Link>
            <Link to="/manpower">Manpower Company</Link>
          </div>
          <div>
            <strong>Get in touch</strong>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href="tel:+97444362672">{PHONE}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              {MOBILE}
            </a>
            <span className="biz-cr-number">{CR_NUMBER}</span>
          </div>
        </div>
        <div className="container biz-footer-bottom">
          <span>© {new Date().getFullYear()} {COMPANY_NAME}. {CR_NUMBER}</span>
          <span>
            Made by{" "}
            <a href="https://www.xenosysweb.com/" target="_blank" rel="noreferrer">
              @Xenosys Qatar
            </a>{" "}
            · <a href="tel:+97470643918">+974 70643918</a>
          </span>
        </div>
      </footer>

      <a
        className="biz-whatsapp"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp Conceptive on ${MOBILE}`}
      >
        <WhatsAppIcon />
        <span>WhatsApp us</span>
      </a>
    </main>
  );
}
