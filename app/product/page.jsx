import Link from "next/link";

export const metadata = {
  title: "EquiKai | Preventive Equine Care",
  description:
    "Explore EquiKai's private approach to preventive equine care.",
};

export default function ProductPage() {
  return (
    <>
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">The EquiKai device</p>
            <h1>Built for the horse. Designed for everyday care.</h1>
            <p>
              A private, connected approach designed to support earlier,
              more thoughtful care.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container product-page-stage">
            <div className="product-page-image">
              <div className="product-device-frame">
                <img
                  src="/assets/equikai-device-premium.png"
                  alt="Premium EquiKai monitoring device on burgundy fabric"
                />
              </div>
            </div>

            <div>
              <p className="eyebrow brown">One device</p>

              <h2>A connected view of your horse.</h2>

              <p className="lead">
                EquiKai is designed to fit naturally into everyday horse care
                while supporting earlier decisions around prevention and care.
              </p>

              <span className="text-link" hidden>
                Explore the app <span>→</span>
              </span>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <h2>What membership helps protect.</h2>
              <p className="lead">
                EquiKai brings signals into context so members can focus on
                prevention rather than information overload.
              </p>
            </div>

            <div className="product-spec-grid">
              <article>
                <span>01</span>
                <h3>Prevent disease</h3>
                <p>
                  Support earlier attention when wellbeing may be changing.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Prevent injury</h3>
                <p>
                  Understand recovery and strain before the next session.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Protect recovery</h3>
                <p>
                  Give rest and return-to-work decisions more context.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>Protect performance</h3>
                <p>
                  Build a more considered foundation for every programme.
                </p>
              </article>

              <article>
                <span>05</span>
                <h3>See change earlier</h3>
                <p>
                  Notice the small shifts that are easy to overlook.
                </p>
              </article>

              <article>
                <span>06</span>
                <h3>Private access</h3>
                <p>
                  Keep each horse's information within a considered member
                  experience.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container">
            <p className="eyebrow">EquiKai</p>
            <h2>Begin with a private conversation.</h2>
            <Link href="/contact?reason=appointment" className="button button-light">
              Book an appointment
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
